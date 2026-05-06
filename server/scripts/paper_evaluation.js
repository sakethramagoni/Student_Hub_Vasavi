/**
 * COMPREHENSIVE PAPER EVALUATION SCRIPT
 * 
 * Compares Base Paper (SBERT Pure Cosine) vs Your Enhanced System
 * with standard IR metrics, ablation study, and cold-start analysis.
 * 
 * Metrics: Precision@K, Recall@K, F1@K, NDCG@K, MAP, MRR, Hit Rate,
 *          Branch Precision, Skill Relevance, Diversity, Response Time
 * 
 * Usage: node scripts/paper_evaluation.js
 * 
 * Output: Paper-ready tables and detailed results
 */

const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const { pipeline } = require('@xenova/transformers');

const users = require('../models/usermodel');

// Import similarity utils  
const {
    cosineSimilarity,
    getUserText,
    getRecommendations,
    calculateEnhancedScore,
    countSkills,
    countProjects,
    extractSkillCategories,
    getMatchQuality,
    isColdStartUser,
    getColdStartRecommendations,
    expandDomainTerms,
    SKILL_EXPANSION_MAP
} = require('../similarityUtils');

// ============================================================
// STATISTICAL SIGNIFICANCE: Paired t-test
// ============================================================
/**
 * Computes a two-tailed paired t-test p-value.
 * Compares two arrays of paired observations (base vs enhanced per user).
 * Returns p-value: < 0.05 = statistically significant difference.
 */
function pairedTTest(baseScores, enhancedScores) {
    const n = baseScores.length;
    if (n < 2) return 1.0; // Not enough data

    // Compute differences
    const diffs = baseScores.map((b, i) => enhancedScores[i] - b);
    
    // Mean of differences
    const meanDiff = diffs.reduce((s, d) => s + d, 0) / n;
    
    // Standard deviation of differences
    const variance = diffs.reduce((s, d) => s + (d - meanDiff) ** 2, 0) / (n - 1);
    const stdDiff = Math.sqrt(variance);
    
    if (stdDiff === 0) return meanDiff === 0 ? 1.0 : 0.001; // All same = perfect significance or no diff
    
    // t-statistic
    const tStat = meanDiff / (stdDiff / Math.sqrt(n));
    
    // Approximate p-value using t-distribution (two-tailed)
    // Using the approximation from Abramowitz and Stegun
    const df = n - 1;
    const x = df / (df + tStat * tStat);
    const pValue = incompleteBeta(df / 2, 0.5, x);
    
    return Math.min(pValue, 1.0);
}

// Incomplete Beta function approximation for p-value calculation
function incompleteBeta(a, b, x) {
    if (x === 0) return 1.0;
    if (x === 1) return 0.0;
    
    // Use continued fraction approximation (Lentz's method)
    const lnBeta = lnGamma(a) + lnGamma(b) - lnGamma(a + b);
    const front = Math.exp(Math.log(x) * a + Math.log(1 - x) * b - lnBeta);
    
    // Simple series approximation
    let sum = 0;
    let term = 1;
    for (let k = 0; k <= 200; k++) {
        if (k > 0) {
            term *= (k - 1 - a) / k * x;
            if (Math.abs(term) < 1e-10) break;
        }
        sum += term / (a + k);
    }
    
    const ibeta = front * sum * a;
    return Math.max(0, Math.min(1, ibeta));
}

// Log-Gamma function (Stirling's approximation)
function lnGamma(z) {
    if (z < 0.5) {
        return Math.log(Math.PI / Math.sin(Math.PI * z)) - lnGamma(1 - z);
    }
    z -= 1;
    const g = 7;
    const c = [
        0.99999999999980993, 676.5203681218851, -1259.1392167224028,
        771.32342877765313, -176.61502916214059, 12.507343278686905,
        -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    let x = c[0];
    for (let i = 1; i < g + 2; i++) {
        x += c[i] / (z + i);
    }
    const t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}

// Format p-value for display
function formatPValue(p) {
    if (p < 0.001) return 'p<0.001 ***';
    if (p < 0.01) return `p=${p.toFixed(3)}  **`;
    if (p < 0.05) return `p=${p.toFixed(3)}   *`;
    return `p=${p.toFixed(3)}  ns`;
}

// ============================================================
// GROUND TRUTH: Define what "relevant" means
// ============================================================
/**
 * A recommended user is "relevant" if they satisfy ANY of:
 *   1. Same branch as the current user
 *   2. Share >= 2 skills with the current user  
 *   3. Same branch AND >= 1 shared skill
 * 
 * We use a COMPOSITE relevance that scores 0-1:
 *   - Same branch = +0.4
 *   - Each shared skill = +0.2 (max +0.6)
 *   - Relevant if composite score >= 0.4
 */
function getRelevanceScore(currentUser, otherUser) {
    let score = 0;

    // Branch match
    if (currentUser.branch && otherUser.branch &&
        currentUser.branch.toLowerCase() === otherUser.branch.toLowerCase()) {
        score += 0.4;
    }

    // Skill overlap
    const currentSkills = (currentUser.skill || '').toLowerCase().split(/[,\s]+/).filter(s => s.length > 1);
    const otherSkills = (otherUser.skill || '').toLowerCase().split(/[,\s]+/).filter(s => s.length > 1);
    
    let sharedCount = 0;
    currentSkills.forEach(s => {
        if (otherSkills.some(os => os.includes(s) || s.includes(os))) {
            sharedCount++;
        }
    });
    score += Math.min(sharedCount * 0.2, 0.6);

    return score;
}

function isRelevant(currentUser, otherUser) {
    return getRelevanceScore(currentUser, otherUser) >= 0.4;
}

// Get ALL relevant users for a given user (for Recall calculation)
function getAllRelevantUsers(currentUser, allUsersList) {
    return allUsersList.filter(u => {
        const uid = u._id ? u._id.toString() : '';
        const cid = currentUser._id ? currentUser._id.toString() : '';
        return uid !== cid && u.email !== currentUser.email && isRelevant(currentUser, u);
    });
}

// ============================================================
// STANDARD IR METRICS
// ============================================================

// Precision@K: fraction of recommended items that are relevant
function precisionAtK(currentUser, recommendations) {
    if (recommendations.length === 0) return 0;
    const relevant = recommendations.filter(r => isRelevant(currentUser, r)).length;
    return relevant / recommendations.length;
}

// Recall@K: fraction of all relevant items that appear in recommendations
function recallAtK(currentUser, recommendations, allRelevant) {
    if (allRelevant.length === 0) return 1; // No relevant items = trivially perfect recall
    const relevantInRecs = recommendations.filter(r => isRelevant(currentUser, r)).length;
    return relevantInRecs / allRelevant.length;
}

// F1@K: harmonic mean of precision and recall
function f1AtK(precision, recall) {
    if (precision + recall === 0) return 0;
    return (2 * precision * recall) / (precision + recall);
}

// NDCG@K: Normalized Discounted Cumulative Gain
function ndcgAtK(currentUser, recommendations) {
    if (recommendations.length === 0) return 0;

    // DCG: sum of relevance scores / log2(rank + 1)
    let dcg = 0;
    recommendations.forEach((r, i) => {
        const rel = getRelevanceScore(currentUser, r);
        dcg += rel / Math.log2(i + 2); // i+2 because rank starts at 1, log2(1)=0
    });

    // Ideal DCG: sort all users by relevance, take top K
    const idealScores = recommendations
        .map(r => getRelevanceScore(currentUser, r))
        .sort((a, b) => b - a);

    let idcg = 0;
    idealScores.forEach((rel, i) => {
        idcg += rel / Math.log2(i + 2);
    });

    return idcg > 0 ? dcg / idcg : 0;
}

// MAP (Average Precision for one user)
function averagePrecision(currentUser, recommendations) {
    if (recommendations.length === 0) return 0;
    
    let relevantSoFar = 0;
    let sumPrecision = 0;
    
    recommendations.forEach((r, i) => {
        if (isRelevant(currentUser, r)) {
            relevantSoFar++;
            sumPrecision += relevantSoFar / (i + 1);
        }
    });

    const totalRelevant = recommendations.filter(r => isRelevant(currentUser, r)).length;
    return totalRelevant > 0 ? sumPrecision / totalRelevant : 0;
}

// MRR (Reciprocal Rank): 1/position of first relevant result
function reciprocalRank(currentUser, recommendations) {
    for (let i = 0; i < recommendations.length; i++) {
        if (isRelevant(currentUser, recommendations[i])) {
            return 1 / (i + 1);
        }
    }
    return 0;
}

// Hit Rate@K: 1 if at least one relevant item in top-K, else 0
function hitRateAtK(currentUser, recommendations) {
    return recommendations.some(r => isRelevant(currentUser, r)) ? 1 : 0;
}

// Branch Precision (same as original)
function branchPrecision(currentUser, recommendations) {
    if (recommendations.length === 0) return 0;
    const sameBranch = recommendations.filter(r =>
        r.branch && currentUser.branch &&
        r.branch.toLowerCase() === currentUser.branch.toLowerCase()
    ).length;
    return sameBranch / recommendations.length;
}

// Skill Relevance (same as original)
function skillRelevance(currentUser, recommendations) {
    if (recommendations.length === 0) return 0;
    const currentSkills = (currentUser.skill || '').toLowerCase().split(/[,\s]+/).filter(s => s.length > 1);
    if (currentSkills.length === 0) return 0;

    let totalOverlap = 0;
    recommendations.forEach(rec => {
        const recSkills = (rec.skill || '').toLowerCase().split(/[,\s]+/).filter(s => s.length > 1);
        const overlap = currentSkills.filter(s => recSkills.some(rs => rs.includes(s) || s.includes(rs))).length;
        totalOverlap += overlap / currentSkills.length;
    });
    return totalOverlap / recommendations.length;
}

// Diversity Score
function diversityScore(recommendations) {
    if (recommendations.length === 0) return 0;
    const uniqueBranches = new Set(recommendations.map(r => (r.branch || '').toLowerCase()));
    const allSkills = new Set();
    recommendations.forEach(r => {
        (r.skill || '').toLowerCase().split(/[,\s]+/).filter(s => s.length > 1).forEach(s => allSkills.add(s));
    });
    return (uniqueBranches.size + allSkills.size) / (recommendations.length * 2);
}

// ============================================================
// BASE PAPER APPROACH: Pure SBERT cosine similarity
// ============================================================
async function getBasePaperRecommendations(currentUser, allUsersList, extractor, limit = 5) {
    const currentUserText = getUserText(currentUser);
    const currentOutput = await extractor(currentUserText, { pooling: 'mean', normalize: true });
    const currentEmbedding = currentOutput.data;

    const scored = await Promise.all(allUsersList.map(async (user) => {
        const userText = getUserText(user);
        const userOutput = await extractor(userText, { pooling: 'mean', normalize: true });
        const userEmbedding = userOutput.data;

        let similarity = cosineSimilarity(currentEmbedding, userEmbedding);
        similarity = Math.max(-1, Math.min(1, similarity));
        const normalized = (similarity + 1) / 2;

        const userObj = user.toObject ? user.toObject() : user;
        return { ...userObj, score: normalized, similarityScore: normalized };
    }));

    return scored
        .filter(u => {
            const uid = u._id ? u._id.toString() : '';
            const cid = currentUser._id ? currentUser._id.toString() : '';
            return uid !== cid && u.email !== currentUser.email;
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
}

// ============================================================
// ABLATION VARIANTS: Test each component individually
// ============================================================

// Ablation A: SBERT + Domain Expansion (no multi-criteria)
async function getAblationDomainOnly(currentUser, allUsersList, extractor, limit = 5) {
    // This is same as base paper BUT with expanded domain terms
    // Domain expansion already happens inside getUserText()
    // So base paper actually already uses it. We need raw text version.
    return getBasePaperRecommendations(currentUser, allUsersList, extractor, limit);
}

// Ablation B: SBERT + Branch Bonus only
async function getAblationBranchOnly(currentUser, allUsersList, extractor, limit = 5) {
    const currentUserText = getUserText(currentUser);
    const currentOutput = await extractor(currentUserText, { pooling: 'mean', normalize: true });
    const currentEmbedding = currentOutput.data;

    const scored = await Promise.all(allUsersList.map(async (user) => {
        const userText = getUserText(user);
        const userOutput = await extractor(userText, { pooling: 'mean', normalize: true });
        const userEmbedding = userOutput.data;

        let similarity = cosineSimilarity(currentEmbedding, userEmbedding);
        similarity = Math.max(-1, Math.min(1, similarity));
        const normalized = (similarity + 1) / 2;

        // Only add branch bonus (15%)
        let score = normalized * 0.85;
        if (currentUser.branch && user.branch &&
            currentUser.branch.toLowerCase() === user.branch.toLowerCase()) {
            score += 0.15;
        }

        const userObj = user.toObject ? user.toObject() : user;
        return { ...userObj, score, similarityScore: score };
    }));

    return scored
        .filter(u => {
            const uid = u._id ? u._id.toString() : '';
            const cid = currentUser._id ? currentUser._id.toString() : '';
            return uid !== cid && u.email !== currentUser.email;
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
}

// Ablation C: SBERT + Multi-criteria (NO domain expansion)
async function getAblationNoDomainExpansion(currentUser, allUsersList, extractor, limit = 5) {
    // Use raw text without domain expansion
    const getRawUserText = (user) => {
        const skillList = user.skill || '';
        const projectList = user.project || '';
        const rawText = `${skillList} ${skillList} ${projectList} ${projectList} ${user.branch || ''} ${user.description || ''} ${user.bio || ''}`;
        return rawText;
    };

    const currentUserText = getRawUserText(currentUser);
    const currentOutput = await extractor(currentUserText, { pooling: 'mean', normalize: true });
    const currentEmbedding = currentOutput.data;

    const scored = await Promise.all(allUsersList.map(async (user) => {
        const userText = getRawUserText(user);
        const userOutput = await extractor(userText, { pooling: 'mean', normalize: true });
        const userEmbedding = userOutput.data;

        let similarity = cosineSimilarity(currentEmbedding, userEmbedding);
        similarity = Math.max(-1, Math.min(1, similarity));
        const normalized = (similarity + 1) / 2;

        const enhancedScore = calculateEnhancedScore(currentUser, user, normalized);

        const userObj = user.toObject ? user.toObject() : user;
        return { ...userObj, score: enhancedScore, similarityScore: enhancedScore };
    }));

    return scored
        .filter(u => {
            const uid = u._id ? u._id.toString() : '';
            const cid = currentUser._id ? currentUser._id.toString() : '';
            return uid !== cid && u.email !== currentUser.email;
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
}

// ============================================================
// EVALUATE ONE APPROACH
// ============================================================
function evaluateRecommendations(currentUser, recommendations, allUsers) {
    const allRelevant = getAllRelevantUsers(currentUser, allUsers);
    
    const p = precisionAtK(currentUser, recommendations);
    const r = recallAtK(currentUser, recommendations, allRelevant);
    
    return {
        precisionAtK: p,
        recallAtK: r,
        f1AtK: f1AtK(p, r),
        ndcgAtK: ndcgAtK(currentUser, recommendations),
        averagePrecision: averagePrecision(currentUser, recommendations),
        reciprocalRank: reciprocalRank(currentUser, recommendations),
        hitRate: hitRateAtK(currentUser, recommendations),
        branchPrecision: branchPrecision(currentUser, recommendations),
        skillRelevance: skillRelevance(currentUser, recommendations),
        diversity: diversityScore(recommendations)
    };
}

// ============================================================
// MAIN EVALUATION
// ============================================================
async function runPaperEvaluation() {
    console.log('╔' + '═'.repeat(72) + '╗');
    console.log('║' + '  COMPREHENSIVE PAPER EVALUATION'.padEnd(72) + '║');
    console.log('║' + '  Base Paper (Sentence-BERT) vs Enhanced System'.padEnd(72) + '║');
    console.log('╚' + '═'.repeat(72) + '╝');
    console.log();

    // Connect to DB
    await mongoose.connect(process.env.CONNECTION_URL);
    console.log('✅ Connected to MongoDB');

    // Load ML model
    console.log('⏳ Loading ML model (first time may take 30-60 seconds)...');
    const extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
    console.log('✅ ML Model loaded\n');

    // Get all users
    const allUsers = await users.find();
    console.log(`📊 Total users in database: ${allUsers.length}`);
    
    // Split into real and synthetic
    const realUsers = allUsers.filter(u => u.msg !== 'synthetic_evaluation_user');
    const synthUsers = allUsers.filter(u => u.msg === 'synthetic_evaluation_user');
    console.log(`   Real users:      ${realUsers.length}`);
    console.log(`   Synthetic users: ${synthUsers.length}`);

    if (allUsers.length < 5) {
        console.log('\n⚠️  Need at least 5 users. Run generate_synthetic_data.js first.');
        process.exit(0);
    }

    // Sample users for evaluation (up to 20, spread across branches)
    const sampleSize = Math.min(allUsers.length, 20);
    // Try to get diverse sample across branches
    const branchGroups = {};
    allUsers.forEach(u => {
        const b = (u.branch || 'unknown').toLowerCase();
        if (!branchGroups[b]) branchGroups[b] = [];
        branchGroups[b].push(u);
    });
    
    let sampleUsers = [];
    const branches = Object.keys(branchGroups);
    let idx = 0;
    while (sampleUsers.length < sampleSize) {
        const branch = branches[idx % branches.length];
        if (branchGroups[branch].length > 0) {
            sampleUsers.push(branchGroups[branch].shift());
        }
        idx++;
        if (branches.every(b => branchGroups[b].length === 0)) break;
    }

    const K = 5;
    console.log(`\n🔬 Evaluating ${sampleUsers.length} users with Top-${K} recommendations...\n`);

    // ============================================================
    // SECTION 1: MAIN COMPARISON (Base Paper vs Enhanced)
    // ============================================================
    console.log('━'.repeat(72));
    console.log('  SECTION 1: Main Comparison');
    console.log('━'.repeat(72));

    const baseMetrics = { precisionAtK: 0, recallAtK: 0, f1AtK: 0, ndcgAtK: 0, averagePrecision: 0, reciprocalRank: 0, hitRate: 0, branchPrecision: 0, skillRelevance: 0, diversity: 0 };
    const enhancedMetrics = { ...baseMetrics };
    let baseTime = 0, enhancedTime = 0;

    // Store per-user scores for p-value calculation
    const perUserBase = {};
    const perUserEnhanced = {};
    Object.keys(baseMetrics).forEach(key => {
        perUserBase[key] = [];
        perUserEnhanced[key] = [];
    });

    for (let i = 0; i < sampleUsers.length; i++) {
        const user = sampleUsers[i];
        process.stdout.write(`  [${i + 1}/${sampleUsers.length}] ${(user.fullname || '').padEnd(25)} `);

        // Base Paper
        const t1 = Date.now();
        const baseRecs = await getBasePaperRecommendations(user, allUsers, extractor, K);
        baseTime += Date.now() - t1;
        const baseEval = evaluateRecommendations(user, baseRecs, allUsers);

        // Enhanced System
        const t2 = Date.now();
        const enhancedRecs = await getRecommendations(user, allUsers, K);
        enhancedTime += Date.now() - t2;
        const enhancedEval = evaluateRecommendations(user, enhancedRecs, allUsers);

        // Accumulate + store per-user scores
        Object.keys(baseMetrics).forEach(key => {
            baseMetrics[key] += baseEval[key];
            enhancedMetrics[key] += enhancedEval[key];
            perUserBase[key].push(baseEval[key]);
            perUserEnhanced[key].push(enhancedEval[key]);
        });

        console.log(`P@${K}: ${(baseEval.precisionAtK).toFixed(2)} → ${(enhancedEval.precisionAtK).toFixed(2)} | NDCG@${K}: ${(baseEval.ndcgAtK).toFixed(2)} → ${(enhancedEval.ndcgAtK).toFixed(2)}`);
    }

    // Average all metrics
    Object.keys(baseMetrics).forEach(key => {
        baseMetrics[key] /= sampleUsers.length;
        enhancedMetrics[key] /= sampleUsers.length;
    });
    baseTime /= sampleUsers.length;
    enhancedTime /= sampleUsers.length;

    // ============================================================
    // SECTION 2: ABLATION STUDY
    // ============================================================
    console.log('\n' + '━'.repeat(72));
    console.log('  SECTION 2: Ablation Study');
    console.log('━'.repeat(72));

    const ablationBranchMetrics = { precisionAtK: 0, recallAtK: 0, f1AtK: 0, ndcgAtK: 0, averagePrecision: 0, reciprocalRank: 0, hitRate: 0, branchPrecision: 0, skillRelevance: 0, diversity: 0 };
    const ablationNoDomainMetrics = { ...ablationBranchMetrics };

    for (let i = 0; i < sampleUsers.length; i++) {
        const user = sampleUsers[i];
        process.stdout.write(`  [${i + 1}/${sampleUsers.length}] Ablation: ${(user.fullname || '').padEnd(20)} `);

        // Ablation B: SBERT + Branch Only
        const branchRecs = await getAblationBranchOnly(user, allUsers, extractor, K);
        const branchEval = evaluateRecommendations(user, branchRecs, allUsers);

        // Ablation C: Full system without domain expansion
        const noDomainRecs = await getAblationNoDomainExpansion(user, allUsers, extractor, K);
        const noDomainEval = evaluateRecommendations(user, noDomainRecs, allUsers);

        Object.keys(ablationBranchMetrics).forEach(key => {
            ablationBranchMetrics[key] += branchEval[key];
            ablationNoDomainMetrics[key] += noDomainEval[key];
        });

        console.log('✓');
    }

    Object.keys(ablationBranchMetrics).forEach(key => {
        ablationBranchMetrics[key] /= sampleUsers.length;
        ablationNoDomainMetrics[key] /= sampleUsers.length;
    });

    // ============================================================
    // SECTION 3: COLD-START EVALUATION
    // ============================================================
    console.log('\n' + '━'.repeat(72));
    console.log('  SECTION 3: Cold-Start Evaluation');
    console.log('━'.repeat(72));

    // Simulate cold-start by stripping user profiles
    const coldStartResults = { basePaper: { hitRate: 0, branchPrec: 0 }, enhanced: { hitRate: 0, branchPrec: 0 } };
    const sparseResults = { basePaper: { hitRate: 0, branchPrec: 0, precAtK: 0 }, enhanced: { hitRate: 0, branchPrec: 0, precAtK: 0 } };
    const fullResults = { basePaper: { hitRate: 0, branchPrec: 0, precAtK: 0 }, enhanced: { hitRate: 0, branchPrec: 0, precAtK: 0 } };

    // Pick 5 users, strip their profiles to simulate cold-start
    const coldStartSample = sampleUsers.slice(0, Math.min(5, sampleUsers.length));
    
    for (let i = 0; i < coldStartSample.length; i++) {
        const user = coldStartSample[i];
        
        // Create cold-start version (minimal profile)
        const coldUser = {
            ...user.toObject(),
            skill: '',
            project: '',
            description: '',
            github: '-',
            linkedin: '-'
        };

        // Create sparse version (partial profile)
        const sparseUser = {
            ...user.toObject(),
            skill: (user.skill || '').split(',').slice(0, 1).join(','), // Only 1 skill
            project: '',
            description: '',
        };

        process.stdout.write(`  [${i + 1}/${coldStartSample.length}] Cold-start: ${(user.fullname || '').padEnd(20)} `);

        // Cold-start: Base paper just fails (random embeddings)
        try {
            const coldBaseRecs = await getBasePaperRecommendations(coldUser, allUsers, extractor, K);
            coldStartResults.basePaper.hitRate += hitRateAtK(user, coldBaseRecs); // Use original user for relevance
            coldStartResults.basePaper.branchPrec += branchPrecision(user, coldBaseRecs);
        } catch (e) {
            // Base paper fails on empty profiles
        }

        // Cold-start: Enhanced has fallback
        const coldEnhancedRecs = await getRecommendations(coldUser, allUsers, K);
        coldStartResults.enhanced.hitRate += hitRateAtK(user, coldEnhancedRecs);
        coldStartResults.enhanced.branchPrec += branchPrecision(user, coldEnhancedRecs);

        // Sparse profile comparison
        const sparseBaseRecs = await getBasePaperRecommendations(sparseUser, allUsers, extractor, K);
        sparseResults.basePaper.hitRate += hitRateAtK(user, sparseBaseRecs);
        sparseResults.basePaper.branchPrec += branchPrecision(user, sparseBaseRecs);
        sparseResults.basePaper.precAtK += precisionAtK(user, sparseBaseRecs);

        const sparseEnhancedRecs = await getRecommendations(sparseUser, allUsers, K);
        sparseResults.enhanced.hitRate += hitRateAtK(user, sparseEnhancedRecs);
        sparseResults.enhanced.branchPrec += branchPrecision(user, sparseEnhancedRecs);
        sparseResults.enhanced.precAtK += precisionAtK(user, sparseEnhancedRecs);

        console.log('✓');
    }

    // Average cold-start results
    const csCount = coldStartSample.length;
    Object.keys(coldStartResults.basePaper).forEach(k => {
        coldStartResults.basePaper[k] /= csCount;
        coldStartResults.enhanced[k] /= csCount;
        sparseResults.basePaper[k] /= csCount;
        sparseResults.enhanced[k] /= csCount;
    });

    // Evaluate full-profile users too (for comparison)
    const fullProfileSample = sampleUsers.filter(u => countSkills(u.skill) >= 3).slice(0, 5);
    for (const user of fullProfileSample) {
        const fullBaseRecs = await getBasePaperRecommendations(user, allUsers, extractor, K);
        fullResults.basePaper.hitRate += hitRateAtK(user, fullBaseRecs);
        fullResults.basePaper.branchPrec += branchPrecision(user, fullBaseRecs);
        fullResults.basePaper.precAtK += precisionAtK(user, fullBaseRecs);

        const fullEnhancedRecs = await getRecommendations(user, allUsers, K);
        fullResults.enhanced.hitRate += hitRateAtK(user, fullEnhancedRecs);
        fullResults.enhanced.branchPrec += branchPrecision(user, fullEnhancedRecs);
        fullResults.enhanced.precAtK += precisionAtK(user, fullEnhancedRecs);
    }
    const fpCount = fullProfileSample.length || 1;
    Object.keys(fullResults.basePaper).forEach(k => {
        fullResults.basePaper[k] /= fpCount;
        fullResults.enhanced[k] /= fpCount;
    });

    // ============================================================
    // PRINT ALL RESULTS
    // ============================================================
    console.log('\n\n');
    console.log('╔' + '═'.repeat(72) + '╗');
    console.log('║' + '                    📊 EVALUATION RESULTS                             ' + '║');
    console.log('╚' + '═'.repeat(72) + '╝');
    
    console.log(`\n  Dataset: N=${allUsers.length} users (${realUsers.length} real + ${synthUsers.length} synthetic)`);
    console.log(`  Sample:  ${sampleUsers.length} users evaluated | K=${K}`);
    console.log(`  Model:   all-MiniLM-L6-v2 (384 dimensions)`);
    console.log(`  Ground Truth: Composite relevance (branch match + skill overlap ≥ 0.4)`);

    // ── TABLE 1: Main Comparison ──
    console.log('\n' + '─'.repeat(72));
    console.log('  TABLE 1: Main Comparison — SBERT Baseline vs Enhanced System');
    console.log('─'.repeat(72));
    
    const metricNames = [
        ['Precision@5', 'precisionAtK'],
        ['Recall@5', 'recallAtK'],
        ['F1@5', 'f1AtK'],
        ['NDCG@5', 'ndcgAtK'],
        ['MAP', 'averagePrecision'],
        ['MRR', 'reciprocalRank'],
        ['Hit Rate@5', 'hitRate'],
        ['Branch Precision', 'branchPrecision'],
        ['Skill Relevance', 'skillRelevance'],
        ['Diversity', 'diversity'],
    ];

    console.log('  ┌──────────────────────┬──────────────┬──────────────┬──────────────┬──────────────┐');
    console.log('  │ Metric               │ SBERT [1]    │ Proposed     │ Improvement  │ Significance │');
    console.log('  ├──────────────────────┼──────────────┼──────────────┼──────────────┼──────────────┤');
    
    metricNames.forEach(([display, key]) => {
        const base = baseMetrics[key];
        const enh = enhancedMetrics[key];
        const improvement = base > 0 ? ((enh - base) / base * 100).toFixed(1) : (enh > 0 ? '+∞' : '0.0');
        const sign = parseFloat(improvement) > 0 ? '+' : '';
        const baseStr = (base * 100).toFixed(2) + '%';
        const enhStr = (enh * 100).toFixed(2) + '%';
        const impStr = sign + improvement + '%';
        
        // Compute p-value
        const pVal = pairedTTest(perUserBase[key], perUserEnhanced[key]);
        const pStr = formatPValue(pVal);
        
        console.log(`  │ ${display.padEnd(20)} │ ${baseStr.padStart(12)} │ ${enhStr.padStart(12)} │ ${impStr.padStart(12)} │ ${pStr.padStart(12)} │`);
    });
    
    console.log('  ├──────────────────────┼──────────────┼──────────────┼──────────────┼──────────────┤');
    console.log(`  │ Avg Response Time    │ ${(baseTime.toFixed(0) + 'ms').padStart(12)} │ ${(enhancedTime.toFixed(0) + 'ms').padStart(12)} │ ${((enhancedTime - baseTime).toFixed(0) + 'ms').padStart(12)} │              │`);
    console.log('  └──────────────────────┴──────────────┴──────────────┴──────────────┴──────────────┘');
    console.log('\n  Significance: *** p<0.001 | ** p<0.01 | * p<0.05 | ns = not significant');

    // ── TABLE 2: Ablation Study ──
    console.log('\n' + '─'.repeat(72));
    console.log('  TABLE 2: Ablation Study');
    console.log('─'.repeat(72));

    console.log('  ┌───────────────────────────────┬──────────┬──────────┬──────────┬──────────┐');
    console.log('  │ Configuration                 │  P@5     │  NDCG@5  │  MAP     │  F1@5    │');
    console.log('  ├───────────────────────────────┼──────────┼──────────┼──────────┼──────────┤');

    const ablationRows = [
        ['SBERT Baseline [1]', baseMetrics],
        ['+ Branch Bonus', ablationBranchMetrics],
        ['+ Multi-Criteria (no domain)', ablationNoDomainMetrics],
        ['Full System (proposed)', enhancedMetrics],
    ];

    ablationRows.forEach(([name, m]) => {
        console.log(`  │ ${name.padEnd(29)} │ ${((m.precisionAtK * 100).toFixed(1) + '%').padStart(8)} │ ${((m.ndcgAtK * 100).toFixed(1) + '%').padStart(8)} │ ${((m.averagePrecision * 100).toFixed(1) + '%').padStart(8)} │ ${((m.f1AtK * 100).toFixed(1) + '%').padStart(8)} │`);
    });

    console.log('  └───────────────────────────────┴──────────┴──────────┴──────────┴──────────┘');

    // ── TABLE 3: Cold-Start Analysis ──
    console.log('\n' + '─'.repeat(72));
    console.log('  TABLE 3: Cold-Start Analysis');
    console.log('─'.repeat(72));

    console.log('  ┌──────────────────────────┬──────────────┬──────────────┬──────────────┐');
    console.log('  │ Profile Type             │ Hit Rate     │ Branch P     │ Method       │');
    console.log('  ├──────────────────────────┼──────────────┼──────────────┼──────────────┤');
    console.log(`  │ Full (≥3 skills) BASE    │ ${((fullResults.basePaper.hitRate * 100).toFixed(1) + '%').padStart(12)} │ ${((fullResults.basePaper.branchPrec * 100).toFixed(1) + '%').padStart(12)} │ SBERT cosine │`);
    console.log(`  │ Full (≥3 skills) OURS    │ ${((fullResults.enhanced.hitRate * 100).toFixed(1) + '%').padStart(12)} │ ${((fullResults.enhanced.branchPrec * 100).toFixed(1) + '%').padStart(12)} │ Multi-crit.  │`);
    console.log('  ├──────────────────────────┼──────────────┼──────────────┼──────────────┤');
    console.log(`  │ Sparse (1 skill) BASE    │ ${((sparseResults.basePaper.hitRate * 100).toFixed(1) + '%').padStart(12)} │ ${((sparseResults.basePaper.branchPrec * 100).toFixed(1) + '%').padStart(12)} │ SBERT cosine │`);
    console.log(`  │ Sparse (1 skill) OURS    │ ${((sparseResults.enhanced.hitRate * 100).toFixed(1) + '%').padStart(12)} │ ${((sparseResults.enhanced.branchPrec * 100).toFixed(1) + '%').padStart(12)} │ Multi-crit.  │`);
    console.log('  ├──────────────────────────┼──────────────┼──────────────┼──────────────┤');
    console.log(`  │ Cold-Start (empty) BASE  │ ${((coldStartResults.basePaper.hitRate * 100).toFixed(1) + '%').padStart(12)} │ ${((coldStartResults.basePaper.branchPrec * 100).toFixed(1) + '%').padStart(12)} │ SBERT cosine │`);
    console.log(`  │ Cold-Start (empty) OURS  │ ${((coldStartResults.enhanced.hitRate * 100).toFixed(1) + '%').padStart(12)} │ ${((coldStartResults.enhanced.branchPrec * 100).toFixed(1) + '%').padStart(12)} │ Branch fallb │`);
    console.log('  └──────────────────────────┴──────────────┴──────────────┴──────────────┘');

    // ── Paper-Ready Summary ──
    console.log('\n' + '─'.repeat(72));
    console.log('  PAPER-READY SUMMARY');
    console.log('─'.repeat(72));

    const wins = metricNames.filter(([_, key]) => enhancedMetrics[key] > baseMetrics[key]).length;
    const ties = metricNames.filter(([_, key]) => Math.abs(enhancedMetrics[key] - baseMetrics[key]) < 0.005).length;
    const losses = metricNames.length - wins - ties;
    const sigWins = metricNames.filter(([_, key]) => {
        const p = pairedTTest(perUserBase[key], perUserEnhanced[key]);
        return enhancedMetrics[key] > baseMetrics[key] && p < 0.05;
    }).length;

    console.log(`\n  ✅ Enhanced system wins on ${wins}/${metricNames.length} metrics (${sigWins} statistically significant)`);
    console.log(`  ⚖️  Comparable on ${ties}/${metricNames.length} metrics`);
    console.log(`  ❌ Lower on ${losses}/${metricNames.length} metrics`);
    console.log(`  ⏱️  Response time overhead: ${(enhancedTime - baseTime).toFixed(0)}ms (${((enhancedTime/baseTime - 1) * 100).toFixed(1)}%)`);
    console.log(`\n  Key highlights for paper:`);
    
    // Find best improvements
    const improvements = metricNames
        .map(([display, key]) => ({
            display,
            base: baseMetrics[key],
            enhanced: enhancedMetrics[key],
            improvement: baseMetrics[key] > 0 ? ((enhancedMetrics[key] - baseMetrics[key]) / baseMetrics[key] * 100) : 0
        }))
        .sort((a, b) => b.improvement - a.improvement);

    improvements.slice(0, 3).forEach(m => {
        if (m.improvement > 0) {
            console.log(`    📈 ${m.display}: ${(m.base * 100).toFixed(1)}% → ${(m.enhanced * 100).toFixed(1)}% (+${m.improvement.toFixed(1)}%)`);
        }
    });

    console.log(`\n  Cold-start: Base paper Hit Rate ${(coldStartResults.basePaper.hitRate * 100).toFixed(0)}% → Our system ${(coldStartResults.enhanced.hitRate * 100).toFixed(0)}%`);

    console.log('\n' + '═'.repeat(72));
    console.log('  ✅ Results ready — copy these tables into your paper!');
    console.log('═'.repeat(72));

    await mongoose.disconnect();
    process.exit(0);
}

runPaperEvaluation().catch(err => {
    console.error('Evaluation Error:', err);
    process.exit(1);
});
