import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Firebase = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Firebase" courseEmoji="🔥" courseDuration="3 weeks" difficulty="Beginner to Intermediate">
                <div className='course-container'>
                    <h1>🎬 Step 1: Learn Firebase Fundamentals</h1>
                    <h3>Video Series: freeCodeCamp Firebase (4hr Video)</h3>
                    <p>Complete this comprehensive 4-hour Firebase tutorial covering Firestore, Auth, and Cloud Functions.</p>
                    <a href="https://youtu.be/fgdpvwEWJ9M" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Firebase Tutorial</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> You can skip the portions about Firebase with Vanilla JavaScript and Angular 13 inside the video.
                    </div>

                    <h1>🛠️ Step 2: Build a CRUD Project</h1>
                    <h3>Basic CRUD Operations with Firebase</h3>
                    <p>Follow this project tutorial to build a complete CRUD application using Firebase.</p>
                    <a href="https://youtu.be/zEdI9L1MZU8" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch CRUD Project</a>

                    <h1>📖 Step 3: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🔥 Firebase Official Docs</h4>
                            <p>The official Firebase documentation and guides.</p>
                            <a href="https://firebase.google.com/docs" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 TutorialsPoint Firebase</h4>
                            <p>Step-by-step Firebase tutorials for beginners.</p>
                            <a href="https://www.tutorialspoint.com/firebase/firebase_data.htm" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1: Firebase Basics</h4><p>Setup, Firestore, real-time database, and basic CRUD operations.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 2: Authentication</h4><p>Firebase Auth with email/password, Google, and GitHub sign-in.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3: Advanced Features</h4><p>Cloud Storage, Cloud Functions, hosting, and deployment.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Use Firestore:</strong> Prefer Cloud Firestore over Realtime Database for new projects.</li>
                        <li><strong>Security Rules:</strong> Always configure proper security rules for production.</li>
                        <li><strong>Free Tier:</strong> Firebase has a generous free tier — great for learning and small projects.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering Firebase:</p>
                    <ul className='next-steps'>
                        <li>⚛️ <strong>React + Firebase:</strong> Build full-stack apps with React and Firebase</li>
                        <li>📱 <strong>React Native + Firebase:</strong> Mobile app development</li>
                        <li>☁️ <strong>Cloud Functions:</strong> Serverless backend logic</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Firebase
