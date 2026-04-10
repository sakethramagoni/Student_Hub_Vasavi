/**
 * EVALUATION SCRIPT: Compare Base Paper (Pure Cosine) vs Your Enhanced System
 * 
 * This script runs BOTH approaches on your real student data and generates
 * numerical metrics to prove your system outperforms the base paper.
 * 
 * Metrics measured:
 * 1. Branch Precision - % of recommended users from the same branch
 * 2. Skill Relevance  - Average keyword overlap in skills
 * 3. Mean Match Score  - Average confidence of top-5 recommendations
 * 4. Diversity Score   - How diverse the recommendations are
 * 5. Complementarity   - Ability to find project partners
 */

const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const { pipeline } = require('@xenova/transformers');

// Load models
const users = require('../models/usermodel');
const aluminimodel = require('../models/aluminimodel');

// Import your similarity utils
const {
    cosineSimilarity,
    getUserText,
    getRecommendations,
    calculateEnhancedScore,
    countSkills,
    countProjects,
    extractSkillCategories,
    getMatchQuality
} = require('../similarityUtils');

// ============================================================
// BASE PAPER APPROACH: Pure cosine similarity only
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
        return { ...userObj, score: normalized };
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
// METRIC CALCULATIONS
// ============================================================

// Metric 1: Branch Precision - % of recs from same branch
function branchPrecision(currentUser, recommendations) {
    if (recommendations.length === 0) return 0;
    const sameBranch = recommendations.filter(r =>
        r.branch && currentUser.branch &&
        r.branch.toLowerCase() === currentUser.branch.toLowerCase()
    ).length;
    return (sameBranch / recommendations.length) * 100;
}

// Metric 2: Skill Relevance - keyword overlap
function skillRelevance(currentUser, recommendations) {
    if (recommendations.length === 0) return 0;
    const currentSkills = (currentUser.skill || '').toLowerCase().split(/[,\s]+/).filter(s => s.length > 1);
    if (currentSkills.length === 0) return 0;

    let totalOverlap = 0;
    recommendations.forEach(rec => {
        const recSkills = (rec.skill || '').toLowerCase().split(/[,\s]+/).filter(s => s.length > 1);
        const overlap = currentSkills.filter(s => recSkills.some(rs => rs.includes(s) || s.includes(rs))).length;
        totalOverlap += (overlap / currentSkills.length) * 100;
    });
    return totalOverlap / recommendations.length;
}

// Metric 3: Mean Match Score
function meanScore(recommendations, scoreField = 'score') {
    if (recommendations.length === 0) return 0;
    const sum = recommendations.reduce((acc, r) => acc + (r[scoreField] || 0), 0);
    return (sum / recommendations.length) * 100;
}

// Metric 4: Diversity - unique branches and skill categories
function diversityScore(recommendations) {
    if (recommendations.length === 0) return 0;
    const uniqueBranches = new Set(recommendations.map(r => (r.branch || '').toLowerCase()));
    const allSkills = new Set();
    recommendations.forEach(r => {
        (r.skill || '').toLowerCase().split(/[,\s]+/).filter(s => s.length > 1).forEach(s => allSkills.add(s));
    });
    return ((uniqueBranches.size + allSkills.size) / (recommendations.length * 2)) * 100;
}

// Metric 5: Profile Completeness consideration
function profileCompletenessScore(recommendations) {
    if (recommendations.length === 0) return 0;
    let total = 0;
    recommendations.forEach(r => {
        let completeness = 0;
        if (r.skill && r.skill.length > 2) completeness += 20;
        if (r.project && r.project.length > 2) completeness += 20;
        if (r.github && r.github.length > 5 && r.github !== '-') completeness += 20;
        if (r.linkedin && r.linkedin.length > 5 && r.linkedin !== '-') completeness += 20;
        if (r.description && r.description.length > 5) completeness += 20;
        total += completeness;
    });
    return total / recommendations.length;
}

// ============================================================
// MAIN EVALUATION
// ============================================================
async function runEvaluation() {
    console.log('='.repeat(70));
    console.log('  EVALUATION: Base Paper (Sentence-BERT) vs Your Enhanced System');
    console.log('='.repeat(70));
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
    console.log(`📊 Total students in database: ${allUsers.length}`);
    
    const allAlumni = await aluminimodel.find();
    console.log(`📊 Total alumni in database: ${allAlumni.length}\n`);

    if (allUsers.length < 3) {
        console.log('⚠️  Need at least 3 users for meaningful evaluation.');
        console.log('    Add more users via Google Form or webhook, then re-run.');
        process.exit(0);
    }

    // Pick sample users for evaluation (up to 10, or all if less)
    const sampleSize = Math.min(allUsers.length, 10);
    const sampleUsers = allUsers.slice(0, sampleSize);

    console.log(`🔬 Evaluating with ${sampleSize} sample users...\n`);

    // Accumulators for average metrics
    const metrics = {
        basePaper: { branchPrec: 0, skillRel: 0, meanScore: 0, diversity: 0, profileComp: 0 },
        enhanced: { branchPrec: 0, skillRel: 0, meanScore: 0, diversity: 0, profileComp: 0 }
    };

    for (let i = 0; i < sampleUsers.length; i++) {
        const user = sampleUsers[i];
        process.stdout.write(`  Processing user ${i + 1}/${sampleSize}: ${user.fullname}...`);

        // Base Paper approach (pure cosine only)
        const baseRecs = await getBasePaperRecommendations(user, allUsers, extractor, 5);

        // Your Enhanced approach
        const enhancedRecs = await getRecommendations(user, allUsers, 5);

        // Calculate metrics for base paper
        metrics.basePaper.branchPrec += branchPrecision(user, baseRecs);
        metrics.basePaper.skillRel += skillRelevance(user, baseRecs);
        metrics.basePaper.meanScore += meanScore(baseRecs, 'score');
        metrics.basePaper.diversity += diversityScore(baseRecs);
        metrics.basePaper.profileComp += profileCompletenessScore(baseRecs);

        // Calculate metrics for enhanced
        metrics.enhanced.branchPrec += branchPrecision(user, enhancedRecs);
        metrics.enhanced.skillRel += skillRelevance(user, enhancedRecs);
        metrics.enhanced.meanScore += meanScore(enhancedRecs, 'similarityScore');
        metrics.enhanced.diversity += diversityScore(enhancedRecs);
        metrics.enhanced.profileComp += profileCompletenessScore(enhancedRecs);

        console.log(' ✓');
    }

    // Average all metrics
    Object.keys(metrics.basePaper).forEach(key => {
        metrics.basePaper[key] = (metrics.basePaper[key] / sampleSize).toFixed(2);
        metrics.enhanced[key] = (metrics.enhanced[key] / sampleSize).toFixed(2);
    });

    // Calculate improvements
    const improvements = {};
    Object.keys(metrics.basePaper).forEach(key => {
        const base = parseFloat(metrics.basePaper[key]);
        const enhanced = parseFloat(metrics.enhanced[key]);
        if (base > 0) {
            improvements[key] = (((enhanced - base) / base) * 100).toFixed(1);
        } else {
            improvements[key] = enhanced > 0 ? '+∞' : '0.0';
        }
    });

    // ============================================================
    // PRINT RESULTS TABLE
    // ============================================================
    console.log('\n' + '='.repeat(70));
    console.log('                      📊 EVALUATION RESULTS');
    console.log('='.repeat(70));
    console.log();
    console.log(`  Sample Size: ${sampleSize} users | Top-K: 5 recommendations`);
    console.log(`  Model: all-MiniLM-L6-v2 (384 dimensions)`);
    console.log();

    console.log('  ┌─────────────────────────┬──────────────┬──────────────┬─────────────┐');
    console.log('  │ Metric                  │ Base Paper   │ Our System   │ Improvement │');
    console.log('  ├─────────────────────────┼──────────────┼──────────────┼─────────────┤');
    console.log(`  │ Branch Precision (%)    │    ${metrics.basePaper.branchPrec.padStart(6)}    │    ${metrics.enhanced.branchPrec.padStart(6)}    │   ${(improvements.branchPrec + '%').padStart(7)}   │`);
    console.log(`  │ Skill Relevance (%)     │    ${metrics.basePaper.skillRel.padStart(6)}    │    ${metrics.enhanced.skillRel.padStart(6)}    │   ${(improvements.skillRel + '%').padStart(7)}   │`);
    console.log(`  │ Mean Match Score (%)    │    ${metrics.basePaper.meanScore.padStart(6)}    │    ${metrics.enhanced.meanScore.padStart(6)}    │   ${(improvements.meanScore + '%').padStart(7)}   │`);
    console.log(`  │ Diversity Score (%)     │    ${metrics.basePaper.diversity.padStart(6)}    │    ${metrics.enhanced.diversity.padStart(6)}    │   ${(improvements.diversity + '%').padStart(7)}   │`);
    console.log(`  │ Profile Quality (%)     │    ${metrics.basePaper.profileComp.padStart(6)}    │    ${metrics.enhanced.profileComp.padStart(6)}    │   ${(improvements.profileComp + '%').padStart(7)}   │`);
    console.log('  └─────────────────────────┴──────────────┴──────────────┴─────────────┘');
    console.log();
    console.log('  Legend:');
    console.log('    Branch Precision  = % of recommendations from the same branch');
    console.log('    Skill Relevance   = Average skill keyword overlap with current user');
    console.log('    Mean Match Score  = Average confidence score of top-5 recommendations');
    console.log('    Diversity Score   = Variety of branches & skills in recommendations');
    console.log('    Profile Quality   = Completeness of recommended profiles (skills, GitHub, etc.)');
    console.log();
    console.log('='.repeat(70));
    console.log('  ✅ Results ready — use these numbers in your conference paper!');
    console.log('='.repeat(70));

    await mongoose.disconnect();
    process.exit(0);
}

runEvaluation().catch(err => {
    console.error('Evaluation Error:', err);
    process.exit(1);
});
