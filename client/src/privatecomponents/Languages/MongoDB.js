import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const MongoDB = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="MongoDB" courseEmoji="🍃" courseDuration="3 weeks" difficulty="Beginner to Intermediate">
                <div className='course-container'>
                    <h1>🎬 Step 1: Learn MongoDB Fundamentals</h1>
                    <h3>Video Series: Amit Think's MongoDB (2hr Video)</h3>
                    <p>Complete this comprehensive 2-hour MongoDB tutorial covering database creation, CRUD operations, and querying.</p>
                    <a href="https://youtu.be/ocTPS4QH8sM" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch MongoDB Complete Tutorial</a>

                    <h1>📖 Step 2: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🌐 W3Schools MongoDB</h4>
                            <p>Interactive MongoDB tutorials with examples.</p>
                            <a href="https://www.w3schools.in/mongodb/database-create-and-drop-in-mongodb" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn MongoDB</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🍃 MongoDB Official Docs</h4>
                            <p>The official MongoDB documentation and university courses.</p>
                            <a href="https://www.mongodb.com/docs/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 MongoDB University</h4>
                            <p>Free official MongoDB courses with certificates.</p>
                            <a href="https://university.mongodb.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Free Courses</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1: MongoDB Basics</h4><p>Documents, collections, CRUD operations, and basic queries.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 2: Advanced Queries</h4><p>Aggregation pipeline, indexing, and relationships.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3: Mongoose & Integration</h4><p>Mongoose ODM, schemas, and integration with Express.js.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Use MongoDB Compass:</strong> Visual tool for exploring and managing your databases.</li>
                        <li><strong>Learn Mongoose:</strong> Mongoose provides schema validation and easy integration with Node.js.</li>
                        <li><strong>Understand NoSQL:</strong> MongoDB is document-based — think in documents, not tables.</li>
                        <li><strong>Use Atlas:</strong> MongoDB Atlas provides free cloud hosting for your databases.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering MongoDB:</p>
                    <ul className='next-steps'>
                        <li>🚀 <strong>MERN Stack:</strong> Combine MongoDB with Express, React, and Node</li>
                        <li>🔌 <strong>Mongoose:</strong> Advanced ODM features for production apps</li>
                        <li>☁️ <strong>MongoDB Atlas:</strong> Cloud database management</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default MongoDB
