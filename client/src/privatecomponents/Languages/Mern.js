import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Mern = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="MERN Stack" courseEmoji="🚀" courseDuration="16 weeks" difficulty="Advanced">
                <div className='course-container'>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Prerequisite:</strong> Make sure you have a solid understanding of React.js and Express.js before starting MERN Stack development.
                    </div>

                    <h1>📝 Step 1: Setup Your Environment</h1>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Install React snippets, Node.js, ESLint, and Prettier extensions for full-stack development.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                    </div>

                    <h1>🎬 Step 2: Learn MERN Stack</h1>
                    <h3>Complete Telugu Skillhub YouTube Channel (All Playlists)</h3>
                    <p>Follow all 4 playlists from beginning to end for complete MERN Stack mastery.</p>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📹 Playlist 1: Foundation</h4>
                            <p>MERN basics, project setup, and architecture fundamentals.</p>
                            <a href="https://youtube.com/playlist?list=PLWnZ0qt0PImXks6GNhcFhUfYf3DEKUtFy" target="_blank" rel="noreferrer" className="btn btn-secondary">Watch Playlist 1</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📹 Playlist 2: Backend</h4>
                            <p>Building REST APIs with Express and MongoDB.</p>
                            <a href="https://youtube.com/playlist?list=PLWnZ0qt0PImWK-UbiKxC-gXi7XCoXsRXs" target="_blank" rel="noreferrer" className="btn btn-secondary">Watch Playlist 2</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📹 Playlist 3: Frontend</h4>
                            <p>React frontend integration with backend APIs.</p>
                            <a href="https://youtu.be/sVrqQ8KKVZQ" target="_blank" rel="noreferrer" className="btn btn-secondary">Watch Playlist 3</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📹 Playlist 4: Deployment</h4>
                            <p>Deploying MERN applications to production.</p>
                            <a href="https://youtu.be/ngc9gnGgUdA" target="_blank" rel="noreferrer" className="btn btn-secondary">Watch Playlist 4</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-4: MongoDB & Express</h4><p>Database design, REST APIs, authentication, and middleware.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-8: React Frontend</h4><p>Component architecture, state management, and API integration.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 9-12: Full Integration</h4><p>Connect frontend to backend, authentication flow, and error handling.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 13-16: Projects & Deployment</h4><p>Build complete apps and deploy to cloud platforms.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Build Full Projects:</strong> Create end-to-end applications, not just isolated components.</li>
                        <li><strong>Use Environment Variables:</strong> Never hardcode API keys or database URLs.</li>
                        <li><strong>Follow MVC Pattern:</strong> Keep your backend organized with controllers, models, and routes.</li>
                        <li><strong>Learn Authentication:</strong> Implement JWT auth — it's used in every production app.</li>
                        <li><strong>Deploy Early:</strong> Learn deployment early — it's a crucial skill.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering MERN Stack:</p>
                    <ul className='next-steps'>
                        <li>⚡ <strong>Next.js:</strong> Server-side rendering and static site generation</li>
                        <li>📱 <strong>React Native:</strong> Build mobile apps with your React skills</li>
                        <li>🐳 <strong>Docker:</strong> Containerize your MERN applications</li>
                        <li>☁️ <strong>Cloud Deployment:</strong> AWS, Render, or Vercel</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Mern
