# Students Hub 🎓

> A Deep Learning-Based Content-Aware Peer Recommendation System Using Sentence Transformer Embeddings

**Students Hub** is a full-stack student networking platform for Vasavi College of Engineering. It connects peers based on skills, projects, and academic interests using an AI-powered recommendation engine.

## ✨ Features

- **AI-Powered Recommendations** — ML-based peer matching using Sentence-BERT embeddings
- **Google Form Registration** — Automated student onboarding via Google Forms + Apps Script webhook
- **Smart Search** — Search students by skill, branch, college ID, or email
- **Secure Authentication** — JWT tokens with bcrypt password hashing
- **Alumni Network** — Browse and connect with college alumni
- **Skill Analytics** — View skill counts, project diversity, and match quality badges
- **Responsive Design** — Modern UI that works on desktop, tablet, and mobile

## 🏗️ Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│ Google Form  │────>│ Google Apps   │────>│ Render.com      │
│ (Register)   │     │ Script       │     │ (Node.js API)   │
└─────────────┘     └──────────────┘     └────────┬────────┘
                                                   │
┌─────────────┐                           ┌────────▼────────┐
│ React.js    │──────────────────────────>│ MongoDB Atlas    │
│ (Frontend)  │                           │ (Cloud Database) │
└─────────────┘                           └─────────────────┘
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, CSS3, Bootstrap 5 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose ODM) |
| ML Model | all-MiniLM-L6-v2 (Sentence Transformer, 384-dim) |
| Auth | JWT + bcrypt |
| Deployment | Render.com |
| Integration | Google Forms + Apps Script |

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm

### Run the Frontend (Client Only — connects to Render server)
```bash
cd client
npm install
npm start
```
Open http://localhost:3000

### Run with Local Server (Development)
**Terminal 1 — Server:**
```bash
cd server
npm install
cp .env.example .env  # Add your MongoDB connection string
node server.js
```

**Terminal 2 — Client:**
```bash
cd client
REACT_APP_API_URL=http://localhost:5000 npm start
```

## 📁 Project Structure

```
students_hub_major_project/
├── README.md
├── docs/                    # Documentation & guides
│   ├── google_apps_script.js
│   ├── google_form_template.md
│   └── ML_*.md              # ML system documentation
├── server/                  # Backend API
│   ├── server.js            # Entry point
│   ├── similarityUtils.js   # ML recommendation engine
│   ├── models/              # MongoDB schemas
│   ├── routes/              # API endpoints
│   ├── controllers/         # Business logic
│   └── scripts/             # Utility scripts
└── client/                  # React frontend
    ├── src/
    │   ├── components/      # Public pages (Home, Login)
    │   ├── privatecomponents/ # Auth pages (Dashboard, Profile)
    │   ├── headers/         # Navigation components
    │   └── config.js        # API URL configuration
    └── public/
```

## 🤖 ML Recommendation System

The recommendation engine uses **Content-Based Filtering** with two engines:

1. **Similarity Engine** — Finds peers with similar skills using sentence embeddings + cosine similarity + multi-criteria scoring (6 weighted factors)
2. **Collaboration Engine** — Finds complementary project partners by categorizing skills into domains (Frontend, Backend, Mobile, Database, DevOps)

### Base Paper
> "Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks" — Reimers & Gurevych, EMNLP 2019

## 🔗 Live URLs

- **Backend API**: https://students-hub-server.onrender.com
- **Webhook Test**: https://students-hub-server.onrender.com/api/webhook/test

## 📄 License

This project was developed for academic purposes at Vasavi College of Engineering.
