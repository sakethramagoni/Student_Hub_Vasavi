import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Nodejs = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Node.js" courseEmoji="🟢" courseDuration="4 weeks" difficulty="Intermediate">
                <div className='course-container'>
                    <h1>📝 Step 1: Setup Your Development Environment</h1>
                    <h3>Install Node.js & VS Code</h3>
                    <p>Download and install Node.js runtime and a code editor to get started.</p>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🟢 Node.js (Required)</h4>
                            <p>Download the LTS version for stability. Includes npm package manager.</p>
                            <a href="https://nodejs.org/en/download/" target="_blank" rel="noreferrer" className="btn btn-primary">Download Node.js</a>
                        </div>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Best editor for Node.js with integrated terminal and debugging support.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                    </div>

                    <h1>🎬 Step 2: Learn Node.js</h1>
                    <h3>Video Series 1: Telugu Skillhub (1hr Video)</h3>
                    <p>Get a comprehensive overview of Node.js in this 1-hour video. Perfect for getting started quickly.</p>
                    <a href="https://youtu.be/MY2Vxtfn5Tw" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Telugu Skillhub Node.js</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Get a glance idea to move ahead with complete MERN applications.
                    </div>

                    <h3>Video Series 2: Telusko (1hr Video)</h3>
                    <p>Reinforce your Node.js knowledge with Telusko's detailed video covering server-side JavaScript.</p>
                    <a href="https://youtu.be/vJEO57B05Sg" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Telusko Node.js</a>

                    <h1>💻 Step 3: Practice & Build Projects</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📚 Node.js Official Docs</h4>
                            <p>The official Node.js documentation and getting started guide.</p>
                            <a href="https://nodejs.org/en/docs/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🌐 W3Schools Node.js</h4>
                            <p>Interactive Node.js tutorials with examples.</p>
                            <a href="https://www.w3schools.com/nodejs/" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🛠️ NPM Registry</h4>
                            <p>Explore thousands of Node.js packages for your projects.</p>
                            <a href="https://www.npmjs.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Browse Packages</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1: Node.js Basics</h4><p>Modules, file system, HTTP module, and npm basics.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 2: Async Programming</h4><p>Callbacks, promises, async/await, and event loop.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3: Building Servers</h4><p>Create HTTP servers, handle routes, and serve static files.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 4: Projects</h4><p>Build a simple REST API server and move to Express.js.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Understand Event Loop:</strong> Node.js is single-threaded — understand the event loop.</li>
                        <li><strong>Learn npm:</strong> Master npm for package management and scripts.</li>
                        <li><strong>Use Nodemon:</strong> Auto-restart your server during development with nodemon.</li>
                        <li><strong>Async Patterns:</strong> Master async/await — it's the modern way to handle async code.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>Once you master Node.js, you can move to:</p>
                    <ul className='next-steps'>
                        <li>🚂 <strong>Express.js:</strong> Build REST APIs and web applications</li>
                        <li>🍃 <strong>MongoDB:</strong> Database integration with Mongoose</li>
                        <li>🚀 <strong>MERN Stack:</strong> Full-stack JavaScript development</li>
                        <li>☁️ <strong>Deployment:</strong> Deploy Node.js apps to cloud platforms</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Nodejs
