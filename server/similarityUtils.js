// similarityUtils.js
const { pipeline } = require('@xenova/transformers');

class PipelineSingleton {
    static task = 'feature-extraction';
    static model = 'Xenova/all-MiniLM-L6-v2';
    static instance = null;

    static async getInstance() {
        if (this.instance === null) {
            this.instance = pipeline(this.task, this.model);
        }
        return this.instance;
    }
}

// Function to calculate cosine similarity between two dense vectors
const cosineSimilarity = (vecA, vecB) => {
    let dotProduct = 0;
    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
    }
    return dotProduct;
};

// ============== BIG GAP: DOMAIN-SPECIFIC SKILL EXPANSION (Critical Base Paper Gap) ==============
// Sentence-BERT was trained on general English text (Wikipedia, NLI datasets).
// It does NOT understand technical/domain-specific terminology:
//   - "React" → SBERT thinks "to react/respond" (verb), NOT "React.js framework"
//   - "ML" → SBERT sees an unknown abbreviation, NOT "Machine Learning"
//   - "MERN" → No semantic meaning in general English
//
// OUR CONTRIBUTION: We pre-process skill text by expanding domain-specific terms
// into their full descriptions BEFORE embedding. This gives SBERT the context it
// needs to compute meaningful similarity scores for technical profiles.
//
// This is a form of "Domain Adaptation without Fine-Tuning" — we adapt the INPUT
// rather than retraining the model, making it deployable without GPU resources.
const SKILL_EXPANSION_MAP = {
    // Frontend Frameworks & Libraries
    'react': 'React.js frontend JavaScript UI framework component-based',
    'angular': 'Angular TypeScript frontend web framework Google SPA',
    'vue': 'Vue.js progressive frontend JavaScript framework reactive',
    'next': 'Next.js React server-side rendering full-stack framework',
    'nextjs': 'Next.js React server-side rendering full-stack framework',
    'nuxt': 'Nuxt.js Vue server-side rendering framework',
    'svelte': 'Svelte compiled frontend JavaScript framework',
    'jquery': 'jQuery JavaScript DOM manipulation library',

    // Backend Frameworks
    'node': 'Node.js server-side JavaScript runtime backend',
    'nodejs': 'Node.js server-side JavaScript runtime backend',
    'express': 'Express.js Node.js web application backend framework REST API',
    'django': 'Django Python full-stack web framework backend MVC',
    'flask': 'Flask Python lightweight web backend microframework',
    'spring': 'Spring Java enterprise backend framework microservices',
    'springboot': 'Spring Boot Java backend framework microservices REST',
    'fastapi': 'FastAPI Python async backend API framework',
    'laravel': 'Laravel PHP web application backend framework',
    'rails': 'Ruby on Rails full-stack web application framework MVC',

    // Programming Languages
    'js': 'JavaScript programming language web development',
    'ts': 'TypeScript typed JavaScript programming language',
    'py': 'Python programming language scripting data science',
    'python': 'Python programming language data science machine learning scripting',
    'java': 'Java object-oriented programming language enterprise backend',
    'cpp': 'C++ systems programming language performance computing',
    'c++': 'C++ systems programming language performance computing',
    'golang': 'Go programming language concurrent systems backend',
    'rust': 'Rust systems programming language memory safety performance',
    'kotlin': 'Kotlin JVM programming language Android development',
    'swift': 'Swift Apple iOS macOS programming language',
    'r': 'R programming language statistical computing data analysis',

    // Databases
    'mongodb': 'MongoDB NoSQL document database cloud Atlas',
    'mysql': 'MySQL relational SQL database server',
    'postgres': 'PostgreSQL advanced relational SQL database',
    'postgresql': 'PostgreSQL advanced relational SQL database',
    'redis': 'Redis in-memory cache database key-value store',
    'firebase': 'Firebase Google cloud database real-time backend BaaS',
    'sql': 'SQL structured query language relational database',
    'nosql': 'NoSQL non-relational database document store',

    // AI/ML
    'ml': 'Machine Learning artificial intelligence predictive modeling',
    'ai': 'Artificial Intelligence machine learning neural networks',
    'dl': 'Deep Learning neural networks artificial intelligence',
    'nlp': 'Natural Language Processing text analysis machine learning',
    'cv': 'Computer Vision image processing deep learning',
    'tensorflow': 'TensorFlow Google deep learning machine learning framework',
    'pytorch': 'PyTorch Facebook deep learning machine learning framework',
    'sklearn': 'Scikit-learn Python machine learning library classification regression',
    'keras': 'Keras deep learning neural network high-level API',
    'bert': 'BERT transformer NLP language model Google',
    'gpt': 'GPT generative pre-trained transformer language model OpenAI',
    'llm': 'Large Language Model generative AI transformer NLP',

    // DevOps & Cloud
    'docker': 'Docker container virtualization deployment DevOps',
    'kubernetes': 'Kubernetes container orchestration cloud deployment K8s',
    'k8s': 'Kubernetes container orchestration cloud deployment',
    'aws': 'Amazon Web Services cloud computing infrastructure',
    'gcp': 'Google Cloud Platform cloud computing infrastructure',
    'azure': 'Microsoft Azure cloud computing infrastructure',
    'ci/cd': 'Continuous Integration Continuous Deployment automation pipeline',
    'jenkins': 'Jenkins CI/CD automation pipeline DevOps',
    'terraform': 'Terraform infrastructure as code cloud provisioning',
    'git': 'Git version control source code management',
    'github': 'GitHub Git hosting collaboration open source',

    // Mobile
    'flutter': 'Flutter Dart cross-platform mobile app development Google',
    'reactnative': 'React Native cross-platform mobile JavaScript framework',
    'android': 'Android mobile application development Google Java Kotlin',
    'ios': 'iOS Apple mobile application development Swift',

    // Full-Stack Acronyms
    'mern': 'MongoDB Express React Node full-stack JavaScript web development',
    'mean': 'MongoDB Express Angular Node full-stack web development',
    'mevn': 'MongoDB Express Vue Node full-stack web development',
    'lamp': 'Linux Apache MySQL PHP full-stack web development',

    // Web Technologies
    'html': 'HTML HyperText Markup Language web structure',
    'css': 'CSS Cascading Style Sheets web design styling',
    'sass': 'Sass CSS preprocessor styling web design',
    'tailwind': 'Tailwind CSS utility-first styling framework',
    'bootstrap': 'Bootstrap CSS frontend responsive design framework',
    'rest': 'REST API web service HTTP architecture',
    'graphql': 'GraphQL API query language flexible data fetching',
    'websocket': 'WebSocket real-time bidirectional communication protocol',

    // Data Science
    'pandas': 'Pandas Python data analysis manipulation library',
    'numpy': 'NumPy Python numerical computing arrays mathematics',
    'matplotlib': 'Matplotlib Python data visualization plotting library',
    'tableau': 'Tableau data visualization business intelligence analytics',
    'powerbi': 'Power BI Microsoft business intelligence data visualization',
    'hadoop': 'Hadoop big data distributed computing framework Apache',
    'spark': 'Apache Spark big data processing distributed computing',

    // Cybersecurity
    'cybersecurity': 'Cybersecurity information security network protection ethical hacking',
    'pentesting': 'Penetration testing security vulnerability assessment ethical hacking',
    'encryption': 'Encryption cryptography data security protection',

    // IoT & Embedded
    'iot': 'Internet of Things connected devices embedded systems sensors',
    'arduino': 'Arduino microcontroller embedded systems IoT hardware programming',
    'raspberry': 'Raspberry Pi single-board computer IoT embedded Linux'
};

// Expand domain-specific terms in text before embedding
const expandDomainTerms = (text) => {
    if (!text) return '';

    const words = text.toLowerCase().split(/[,\s]+/).filter(w => w.length > 0);
    const expandedWords = words.map(word => {
        const cleaned = word.trim().replace(/[^a-z0-9+#/.]/g, '');
        return SKILL_EXPANSION_MAP[cleaned] || word;
    });

    return expandedWords.join(' ');
};

// Function to convert user objects into comprehensive text for comparison
// Uses domain-specific expansion to fix SBERT's general-text bias
const getUserText = (user) => {
    const skillList = user.skill || '';
    const projectList = user.project || '';

    // DOMAIN ADAPTATION: Expand technical terms before creating embedding text
    const expandedSkills = expandDomainTerms(skillList);
    const expandedProjects = expandDomainTerms(projectList);
    const expandedBranch = user.branch || '';

    // Duplicate expanded skills and projects to give them higher weight
    const rawText = `${expandedSkills} ${expandedSkills} ${expandedProjects} ${expandedProjects} ${expandedBranch} ${user.description || ''} ${user.bio || ''}`;
    return rawText;
};

// ============== ENHANCED SCORING FUNCTION ==============
// Function to count skills (split by comma or space)
const countSkills = (skillString) => {
    if (!skillString) return 0;
    return skillString.split(/[,\s]+/).filter(s => s.trim().length > 0).length;
};

// Function to count projects (split by comma or space)
const countProjects = (projectString) => {
    if (!projectString) return 0;
    return projectString.split(/[,\s]+/).filter(p => p.trim().length > 0).length;
};

// Function to calculate enhanced similarity score with multiple criteria
const calculateEnhancedScore = (currentUser, otherUser, textSimilarity) => {
    let finalScore = textSimilarity * 0.6; // 60% weight for text similarity

    // 1. Branch Exact Match (15% weight) - Higher priority
    if (currentUser.branch && otherUser.branch &&
        currentUser.branch.toLowerCase() === otherUser.branch.toLowerCase()) {
        finalScore += 0.15; // Bonus for same branch
    }

    // 2. Skill Count Match (10% weight)
    const currentSkillCount = countSkills(currentUser.skill);
    const otherSkillCount = countSkills(otherUser.skill);
    if (currentSkillCount > 0 && otherSkillCount > 0) {
        // Penalty: users with similar skill count are more compatible
        const skillCountDiff = Math.abs(currentSkillCount - otherSkillCount);
        const skillCountScore = Math.max(0, 1 - (skillCountDiff / Math.max(currentSkillCount, otherSkillCount)));
        finalScore += skillCountScore * 0.1;
    }

    // 3. Project Count Match (8% weight)
    const currentProjectCount = countProjects(currentUser.project);
    const otherProjectCount = countProjects(otherUser.project);
    if (currentProjectCount > 0 || otherProjectCount > 0) {
        const projectCountDiff = Math.abs(currentProjectCount - otherProjectCount);
        const projectCountScore = Math.max(0, 1 - (projectCountDiff / (Math.max(currentProjectCount, otherProjectCount) || 1)));
        finalScore += projectCountScore * 0.08;
    }

    // 4. LinkedIn/GitHub Presence (5% weight)
    let linkedInBonusScore = 0;
    if ((currentUser.linkedin || '').trim().length > 8 && (otherUser.linkedin || '').trim().length > 8) {
        linkedInBonusScore += 0.025; // Both have LinkedIn
    }
    if ((currentUser.github || '').trim().length > 8 && (otherUser.github || '').trim().length > 8) {
        linkedInBonusScore += 0.025; // Both have GitHub
    }
    finalScore += linkedInBonusScore;

    // 5. Bio/Description Match (2% weight)
    if ((currentUser.bio || '').length > 20 && (otherUser.bio || '').length > 20) {
        finalScore += 0.02; // Both have detailed bios
    }

    // Cap final score at 1.0 (100%)
    return Math.min(finalScore, 1.0);
};

// ============== GAP 1: EXPLAINABILITY (Base Paper Gap) ==============
// SBERT outputs a score but never explains WHY. This function generates
// human-readable reasons for each recommendation match.
const generateMatchReasons = (currentUser, otherUser) => {
    const reasons = [];

    // 1. Find shared skills
    const currentSkills = (currentUser.skill || '').toLowerCase().split(/[,\s]+/).filter(s => s.length > 1);
    const otherSkills = (otherUser.skill || '').toLowerCase().split(/[,\s]+/).filter(s => s.length > 1);
    const sharedSkills = currentSkills.filter(s => otherSkills.some(os => os.includes(s) || s.includes(os)));

    if (sharedSkills.length > 0) {
        const displaySkills = sharedSkills.slice(0, 5).map(s => s.charAt(0).toUpperCase() + s.slice(1));
        reasons.push({
            icon: '🎯',
            type: 'shared_skills',
            text: `${sharedSkills.length} shared skill${sharedSkills.length > 1 ? 's' : ''}: ${displaySkills.join(', ')}${sharedSkills.length > 5 ? '...' : ''}`
        });
    }

    // 2. Branch match
    if (currentUser.branch && otherUser.branch &&
        currentUser.branch.toLowerCase() === otherUser.branch.toLowerCase()) {
        reasons.push({
            icon: '🏛️',
            type: 'same_branch',
            text: `Same branch: ${otherUser.branch}`
        });
    }

    // 3. Similar experience level
    const currentCount = countSkills(currentUser.skill);
    const otherCount = countSkills(otherUser.skill);
    if (currentCount > 0 && otherCount > 0) {
        const diff = Math.abs(currentCount - otherCount);
        if (diff <= 2) {
            reasons.push({
                icon: '📊',
                type: 'similar_experience',
                text: `Similar experience level (${currentCount} vs ${otherCount} skills)`
            });
        }
    }

    // 4. Both have professional presence
    const bothGithub = (currentUser.github || '').length > 8 && (otherUser.github || '').length > 8;
    const bothLinkedin = (currentUser.linkedin || '').length > 8 && (otherUser.linkedin || '').length > 8;
    if (bothGithub && bothLinkedin) {
        reasons.push({ icon: '🔗', type: 'professional', text: 'Both have GitHub & LinkedIn profiles' });
    } else if (bothGithub) {
        reasons.push({ icon: '🔗', type: 'professional', text: 'Both active on GitHub' });
    } else if (bothLinkedin) {
        reasons.push({ icon: '🔗', type: 'professional', text: 'Both on LinkedIn' });
    }

    // 5. Project overlap
    const currentProjects = (currentUser.project || '').toLowerCase().split(/[,]+/).filter(p => p.trim().length > 2);
    const otherProjects = (otherUser.project || '').toLowerCase().split(/[,]+/).filter(p => p.trim().length > 2);
    if (currentProjects.length > 0 && otherProjects.length > 0) {
        const sharedProjectKeywords = currentProjects.filter(p =>
            otherProjects.some(op => op.includes(p.trim()) || p.trim().includes(op.trim()))
        );
        if (sharedProjectKeywords.length > 0) {
            reasons.push({ icon: '💼', type: 'project_overlap', text: 'Similar project interests' });
        }
    }

    // Fallback reason
    if (reasons.length === 0) {
        reasons.push({ icon: '🤖', type: 'semantic', text: 'Semantically similar profile based on ML analysis' });
    }

    return reasons;
};

// ============== GAP 2: COLD-START DETECTION (Base Paper Gap) ==============
// SBERT produces poor/random embeddings when input text is too short.
// This detects sparse profiles and flags them for fallback handling.
const isColdStartUser = (user) => {
    const text = getUserText(user).trim();
    // If total meaningful text is less than 10 chars, it's a cold-start user
    return text.replace(/\s+/g, '').length < 10;
};

// Branch-based fallback recommendations for cold-start users
const getColdStartRecommendations = (currentUser, allUsersList, limit = 5) => {
    return allUsersList
        .filter(u => {
            const uid = u._id ? u._id.toString() : '';
            const cid = currentUser._id ? currentUser._id.toString() : '';
            return uid !== cid && u.email !== currentUser.email;
        })
        .filter(u => {
            // Prioritize same branch
            if (currentUser.branch && u.branch) {
                return u.branch.toLowerCase() === currentUser.branch.toLowerCase();
            }
            return true;
        })
        .sort((a, b) => countSkills(b.skill) - countSkills(a.skill)) // Most skilled first
        .slice(0, limit)
        .map(u => {
            const userObj = u.toObject ? u.toObject() : u;
            return {
                ...userObj,
                similarityScore: 0.5,
                matchPercentage: 50,
                skillCount: countSkills(u.skill),
                projectCount: countProjects(u.project),
                matchQuality: '🏛️ Branch Match',
                isFallback: true,
                matchReasons: [{
                    icon: '🏛️',
                    type: 'branch_fallback',
                    text: `Same branch: ${u.branch || 'N/A'}`
                }, {
                    icon: '💡',
                    type: 'profile_tip',
                    text: 'Add more skills for better ML-based matches!'
                }]
            };
        });
};

// ============== GAP 3: FEEDBACK-BASED SCORE ADJUSTMENT (Base Paper Gap) ==============
// SBERT is static — it can't learn from user interactions.
// This adjusts scores based on past thumbs-up/down feedback.
const adjustScoreWithFeedback = (score, recommendedUserId, feedbackMap) => {
    if (!feedbackMap || feedbackMap.size === 0) return score;

    const idStr = recommendedUserId.toString();
    const feedback = feedbackMap.get(idStr);

    if (feedback === 'positive') {
        return Math.min(score * 1.15, 1.0); // 15% boost for liked profiles
    } else if (feedback === 'negative') {
        return score * 0.7; // 30% penalty for disliked profiles
    }

    return score;
};

// Function to get recommendations with explainability, cold-start handling, and feedback loop
const getRecommendations = async (currentUser, allUsersList, limit = 5, feedbackMap = null) => {
    if (!currentUser || !allUsersList || allUsersList.length === 0) return [];

    // === GAP 2: COLD-START DETECTION ===
    // If user has a sparse profile, skip ML and use branch-based fallback
    if (isColdStartUser(currentUser)) {
        console.log(`[Cold-Start] User ${currentUser.fullname} has sparse profile, using branch fallback`);
        return getColdStartRecommendations(currentUser, allUsersList, limit);
    }

    const extractor = await PipelineSingleton.getInstance();

    const currentUserText = getUserText(currentUser);
    const currentUserOutput = await extractor(currentUserText, { pooling: 'mean', normalize: true });
    const currentEmbedding = currentUserOutput.data;

    const scoredUsers = await Promise.all(allUsersList.map(async (user) => {
        // Prepare comparison user text
        const userText = getUserText(user);

        // Generate semantic embedding vector
        const userOutput = await extractor(userText, { pooling: 'mean', normalize: true });
        const userEmbedding = userOutput.data;

        // Calculate base text similarity using the vectors
        let textSimilarity = cosineSimilarity(currentEmbedding, userEmbedding);
        textSimilarity = Math.max(-1, Math.min(1, textSimilarity));
        const normalizedTextSimilarity = (textSimilarity + 1) / 2;

        // Calculate enhanced score with multiple factors
        let enhancedScore = calculateEnhancedScore(currentUser, user, normalizedTextSimilarity);

        // === GAP 3: FEEDBACK-BASED SCORE ADJUSTMENT ===
        if (feedbackMap && user._id) {
            enhancedScore = adjustScoreWithFeedback(enhancedScore, user._id, feedbackMap);
        }

        // === GAP 1: GENERATE EXPLAINABLE MATCH REASONS ===
        const matchReasons = generateMatchReasons(currentUser, user);

        const userObj = user.toObject ? user.toObject() : user;

        return {
            ...userObj,
            similarityScore: parseFloat(enhancedScore.toFixed(3)),
            matchPercentage: Math.round(enhancedScore * 100),
            skillCount: countSkills(user.skill),
            projectCount: countProjects(user.project),
            matchQuality: getMatchQuality(enhancedScore),
            matchReasons: matchReasons,  // NEW: Explainable reasons
            isFallback: false
        };
    }));

    // Sort by score descending and filter out the current user
    const filteredUsers = scoredUsers.filter(u => {
        const userIdStr = u._id ? u._id.toString() : u._id;
        const currentUserIdStr = currentUser._id ? currentUser._id.toString() : currentUser._id;
        return userIdStr !== currentUserIdStr && u.email !== currentUser.email;
    });

    // Sort and get top N matches
    return filteredUsers.sort((a, b) => b.similarityScore - a.similarityScore).slice(0, limit);
};

// Function to get match quality badge
const getMatchQuality = (score) => {
    if (score >= 0.9) return "⭐⭐⭐⭐⭐ Excellent";
    if (score >= 0.75) return "⭐⭐⭐⭐ Great";
    if (score >= 0.6) return "⭐⭐⭐ Good";
    if (score >= 0.4) return "⭐⭐ Fair";
    return "⭐ Poor";
};

// ============== PROJECT COLLABORATION RECOMMENDATIONS ==============

/**
 * Extract skill categories from skill string
 * Categorizes skills into: Frontend, Backend, Mobile, Database, DevOps, etc.
 */
const extractSkillCategories = (skillString) => {
    if (!skillString) return { frontend: 0, backend: 0, mobile: 0, database: 0, devops: 0, other: 0 };

    const skills = skillString.toLowerCase();
    const categories = {
        frontend: 0,
        backend: 0,
        mobile: 0,
        database: 0,
        devops: 0,
        other: 0
    };

    // Frontend keywords
    if (/react|vue|angular|html|css|typescript|javascript|next|nuxt|svelte|jquery|bootstrap|tailwind/.test(skills)) {
        categories.frontend++;
    }

    // Backend keywords
    if (/node|express|python|django|flask|java|spring|golang|go|ruby|rails|php|laravel|asp\.net|c#|fastapi|fastify/.test(skills)) {
        categories.backend++;
    }

    // Mobile keywords
    if (/react native|flutter|swift|kotlin|ios|android|xamarin|expo/.test(skills)) {
        categories.mobile++;
    }

    // Database keywords
    if (/mongodb|mysql|postgres|sql|firebase|redis|cassandra|elasticsearch|postgresql|oracle/.test(skills)) {
        categories.database++;
    }

    // DevOps keywords
    if (/docker|kubernetes|jenkins|aws|gcp|azure|ci\/cd|terraform|ansible|github actions|devops/.test(skills)) {
        categories.devops++;
    }

    // Count total skill categories
    const totalSkills = countSkills(skillString);
    if (totalSkills > 0) {
        categories.other = totalSkills - (categories.frontend + categories.backend + categories.mobile + categories.database + categories.devops);
    }

    return categories;
};

/**
 * Calculate skill complementarity score
 * Higher score when skills are different (complementary)
 * Example: Frontend dev + Backend dev = high complementarity
 */
const calculateComplementarityScore = (user1Skills, user2Skills) => {
    let score = 0;

    // If user1 is frontend-heavy and user2 is backend-heavy = good
    if (user1Skills.frontend > 0 && user2Skills.backend > 0) {
        score += Math.min(user1Skills.frontend, user2Skills.backend) * 0.2;
    }

    // If user1 is backend-heavy and user2 is frontend-heavy = good
    if (user1Skills.backend > 0 && user2Skills.frontend > 0) {
        score += Math.min(user1Skills.backend, user2Skills.frontend) * 0.2;
    }

    // Mobile + Backend complementarity
    if (user1Skills.mobile > 0 && user2Skills.backend > 0) {
        score += Math.min(user1Skills.mobile, user2Skills.backend) * 0.15;
    }

    // Backend + Database complementarity
    if (user1Skills.backend > 0 && user2Skills.database > 0) {
        score += Math.min(user1Skills.backend, user2Skills.database) * 0.15;
    }

    // Full-stack detection (both have mixed skills)
    const user1IsFullStack = (user1Skills.frontend > 0 && user1Skills.backend > 0);
    const user2IsFullStack = (user2Skills.frontend > 0 && user2Skills.backend > 0);

    if (user1IsFullStack && user2IsFullStack) {
        score += 0.15; // Two full-stack devs can pair well
    }

    // Cap at 1.0
    return Math.min(score, 1.0);
};

/**
 * Get project collaboration recommendations
 * Finds people with complementary skills for collaborative projects
 */
const getProjectRecommendations = async (currentUser, allUsersList, limit = 5) => {
    if (!currentUser || !allUsersList || allUsersList.length === 0) {
        return [];
    }

    try {
        const extractor = await PipelineSingleton.getInstance();
        const currentUserText = getUserText(currentUser);
        const currentSkillCategories = extractSkillCategories(currentUser.skill);

        // Embed current user
        const currentUserOutput = await extractor(currentUserText, {
            pooling: 'mean',
            normalize: true
        });
        const currentEmbedding = currentUserOutput.data;

        // Score all candidates based on project collaboration fit
        const scoredUsers = await Promise.all(
            allUsersList.map(async (user) => {
                // Skip current user
                const userIdStr = user._id ? user._id.toString() : user._id;
                const currentUserIdStr = currentUser._id ? currentUser._id.toString() : currentUser._id;
                if (userIdStr === currentUserIdStr || user.email === currentUser.email) {
                    return null;
                }

                try {
                    // Get user's skill categories
                    const userSkillCategories = extractSkillCategories(user.skill);

                    // ==== FACTOR 1: SKILL COMPLEMENTARITY (40% Weight) ====
                    const complementarityScore = calculateComplementarityScore(currentUserSkillCategories, userSkillCategories);

                    // ==== FACTOR 2: PROJECT EXPERIENCE MATCH (25% Weight) ====
                    // If both have worked on similar types of projects
                    const userText = getUserText(user);
                    const userOutput = await extractor(userText, {
                        pooling: 'mean',
                        normalize: true
                    });
                    const userEmbedding = userOutput.data;

                    let projectSimilarity = cosineSimilarity(currentEmbedding, userEmbedding);
                    projectSimilarity = Math.max(-1, Math.min(1, projectSimilarity));
                    const normalizedProjectSimilarity = (projectSimilarity + 1) / 2;

                    // ==== FACTOR 3: EXPERIENCE LEVEL MATCH (15% Weight) ====
                    const currentSkillCount = countSkills(currentUser.skill);
                    const userSkillCount = countSkills(user.skill);
                    const experienceDiff = Math.abs(currentSkillCount - userSkillCount);
                    const experienceScore = Math.max(0, 1 - (experienceDiff / Math.max(currentSkillCount, userSkillCount, 1)));

                    // ==== FACTOR 4: PROJECT HISTORY (10% Weight) ====
                    const currentProjectCount = countProjects(currentUser.project);
                    const userProjectCount = countProjects(user.project);
                    const projectDiff = Math.abs(currentProjectCount - userProjectCount);
                    const projectHistoryScore = Math.max(0, 1 - (projectDiff / (Math.max(currentProjectCount, userProjectCount, 1))));

                    // ==== FACTOR 5: BRANCH MATCH (5% Weight) ====
                    let branchBonus = 0;
                    if (currentUser.branch && user.branch &&
                        currentUser.branch.toLowerCase() === user.branch.toLowerCase()) {
                        branchBonus = 0.05;
                    }

                    // ==== FACTOR 6: PROFESSIONAL PRESENCE (5% Weight) ====
                    let professionalBonus = 0;
                    if ((currentUser.github || '').length > 8 && (user.github || '').length > 8) {
                        professionalBonus += 0.025;
                    }
                    if ((currentUser.linkedin || '').length > 8 && (user.linkedin || '').length > 8) {
                        professionalBonus += 0.025;
                    }

                    // Calculate final collaboration score
                    const collaborationScore =
                        (complementarityScore * 0.40) +
                        (normalizedProjectSimilarity * 0.25) +
                        (experienceScore * 0.15) +
                        (projectHistoryScore * 0.10) +
                        branchBonus +
                        professionalBonus;

                    const userObj = user.toObject ? user.toObject() : user;

                    return {
                        ...userObj,
                        collaborationScore: parseFloat(collaborationScore.toFixed(3)),
                        collaborationPercentage: Math.round(collaborationScore * 100),
                        matchQuality: getMatchQuality(collaborationScore),
                        skillCount: userSkillCount,
                        projectCount: userProjectCount,
                        skillCategories: userSkillCategories,
                        complementarityReason: generateComplementarityReason(currentUserSkillCategories, userSkillCategories)
                    };
                } catch (err) {
                    console.log('Error scoring user for project collaboration:', err);
                    return null;
                }
            })
        );

        // Filter nulls and sort
        const filteredUsers = scoredUsers.filter(u => u !== null);
        return filteredUsers
            .sort((a, b) => b.collaborationScore - a.collaborationScore)
            .slice(0, limit);

    } catch (error) {
        console.error('Error in getProjectRecommendations:', error);
        return [];
    }
};

/**
 * Generate human-readable reason for collaboration match
 */
const generateComplementarityReason = (skills1, skills2) => {
    const reasons = [];

    if (skills1.frontend > 0 && skills2.backend > 0) {
        reasons.push("Frontend + Backend expertise");
    } else if (skills1.backend > 0 && skills2.frontend > 0) {
        reasons.push("Backend + Frontend expertise");
    }

    if (skills1.mobile > 0 && skills2.backend > 0) {
        reasons.push("Mobile + Backend partnership");
    } else if (skills1.backend > 0 && skills2.mobile > 0) {
        reasons.push("Backend + Mobile partnership");
    }

    if (skills1.database > 0 || skills2.database > 0) {
        reasons.push("Database expertise available");
    }

    if (skills1.devops > 0 || skills2.devops > 0) {
        reasons.push("DevOps & deployment skills");
    }

    if ((skills1.frontend > 0 && skills1.backend > 0) && (skills2.frontend > 0 && skills2.backend > 0)) {
        reasons.push("Both full-stack developers");
    }

    return reasons.length > 0 ? reasons.join(" • ") : "Complementary skill set";
};

module.exports = {
    cosineSimilarity,
    getUserText,
    getRecommendations,
    getProjectRecommendations,
    countSkills,
    countProjects,
    calculateEnhancedScore,
    calculateComplementarityScore,
    extractSkillCategories,
    getMatchQuality,
    generateMatchReasons,
    isColdStartUser,
    getColdStartRecommendations,
    adjustScoreWithFeedback,
    expandDomainTerms,
    SKILL_EXPANSION_MAP
};
