import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Express = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Express.js" courseEmoji="🚂" courseDuration="4 weeks" difficulty="Intermediate">
                <div className='course-container'>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Prerequisite:</strong> Make sure you start Express.js only after completing Node.js fundamentals.
                    </div>

                    <h1>📝 Step 1: Setup Your Development Environment</h1>
                    <h3>Install VS Code & Node.js</h3>
                    <p>VS Code with Node.js installed is all you need for Express.js development.</p>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Install REST Client, Thunder Client, or use Postman for API testing.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                        <div className='option'>
                            <h4>🧪 Postman</h4>
                            <p>Essential tool for testing REST APIs — test your Express routes easily.</p>
                            <a href="https://www.postman.com/downloads/" target="_blank" rel="noreferrer" className="btn btn-primary">Download Postman</a>
                        </div>
                    </div>

                    <h1>🎬 Step 2: Learn Express.js</h1>
                    <h3>Video Series 1: Telugu Skillhub (1hr Video)</h3>
                    <p>Complete Telugu Skillhub's Express.js video for a solid foundation in building backend APIs.</p>
                    <a href="https://youtu.be/_jgN80P6YII" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Express.js Tutorial</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Get a solid understanding to move ahead with complete MERN applications.
                    </div>

                    <h3>Understanding REST APIs</h3>
                    <p>Watch this video for a better understanding of APIs and how Express handles them.</p>
                    <a href="https://youtu.be/cOY_4JrtT20" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch API Concepts</a>

                    <h1>💻 Step 3: Practice & Build Projects</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📚 Express.js Official Guide</h4>
                            <p>Build your first Express app following the official guide.</p>
                            <a href="https://expressjs.com/en/starter/hello-world.html" target="_blank" rel="noreferrer" className="btn btn-secondary">Get Started</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🛠️ Build REST APIs</h4>
                            <p>Practice building CRUD APIs with Express and MongoDB.</p>
                            <a href="https://www.freecodecamp.org/news/build-a-restful-api-using-node-express-and-mongodb/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Tutorial</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1: Express Basics</h4><p>Routing, middleware, request/response objects, and static files.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 2: REST APIs</h4><p>Build CRUD APIs, handle JSON data, and implement error handling.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3: Database Integration</h4><p>Connect Express with MongoDB using Mongoose ODM.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 4: Authentication</h4><p>Implement JWT authentication, bcrypt, and protected routes.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Use Middleware:</strong> Middleware is the backbone of Express — understand it deeply.</li>
                        <li><strong>Error Handling:</strong> Always implement proper error handling middleware.</li>
                        <li><strong>Use Postman:</strong> Test every API endpoint with Postman before frontend integration.</li>
                        <li><strong>Structure Code:</strong> Follow MVC pattern for clean, maintainable code.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>Once you master Express.js, you can move to:</p>
                    <ul className='next-steps'>
                        <li>🍃 <strong>MongoDB:</strong> Learn database integration with Mongoose</li>
                        <li>🚀 <strong>MERN Stack:</strong> Combine with React for full-stack apps</li>
                        <li>🔐 <strong>Authentication:</strong> JWT, OAuth, and session management</li>
                        <li>☁️ <strong>Deployment:</strong> Deploy to Render, Vercel, or AWS</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Express
