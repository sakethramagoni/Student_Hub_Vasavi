import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Javascript = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="JavaScript" courseEmoji="💛" courseDuration="8 weeks" difficulty="Beginner to Intermediate">
                <div className='course-container'>
                    <h1>📝 Step 1: Setup Your Development Environment</h1>
                    <h3>Install VS Code Editor</h3>
                    <p>VS Code is the industry standard for JavaScript development with excellent extensions.</p>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Install ESLint, Prettier, and JavaScript (ES6) code snippets for the best experience.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                    </div>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Important:</strong> Avoid using Notepad for coding. VS Code provides IntelliSense, debugging, and live preview for JavaScript.
                    </div>

                    <h1>🎬 Step 2: Master JavaScript Fundamentals</h1>
                    <h3>Video Series 1: Telusko (Navin Reddy) JavaScript</h3>
                    <p>Complete Telusko's comprehensive JavaScript series covering all core concepts from basics to advanced.</p>
                    <a href="https://www.youtube.com/watch?v=PlbupGCBV6w&list=PLsyeobzWxl7rrvgG7MLNIMSTzVCDZZcT4" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Telusko JS Series</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Complete all videos in the series before moving to the next step.
                    </div>

                    <h3>Video Series 2: Telugu Skillhub JavaScript (2hr Video)</h3>
                    <p>Follow up with Telugu Skillhub's comprehensive 2-hour video covering ES5 to ES12 features.</p>
                    <a href="https://youtu.be/sPJB_2Kedds" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Telugu Skillhub JS</a>
                    <div className='note-box note-success'>
                        <strong>✓ Important:</strong> Make sure you watch the complete video covering ES5 to ES12 versions — modern JS features are essential.
                    </div>

                    <h1>💻 Step 3: Practice & Build Projects</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📚 HackerRank JavaScript</h4>
                            <p>Curated JS problems covering arrays, strings, and ES6 features.</p>
                            <a href="https://www.hackerrank.com/domains/tutorials/10-days-of-javascript" target="_blank" rel="noreferrer" className="btn btn-secondary">Practice Now</a>
                        </div>
                        <div className='resource-card'>
                            <h4>⚡ JavaScript30</h4>
                            <p>Build 30 things in 30 days with vanilla JavaScript — no frameworks.</p>
                            <a href="https://javascript30.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Start Building</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🎯 freeCodeCamp JS</h4>
                            <p>Interactive JavaScript curriculum with certificates.</p>
                            <a href="https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn Free</a>
                        </div>
                    </div>

                    <h1>📖 Step 4: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📘 MDN JavaScript</h4>
                            <p>The definitive JavaScript reference by Mozilla.</p>
                            <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🌐 W3Schools JavaScript</h4>
                            <p>Interactive tutorials and examples for JS concepts.</p>
                            <a href="https://www.w3schools.com/js/" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 JavaScript.info</h4>
                            <p>Modern JavaScript tutorial with in-depth explanations.</p>
                            <a href="https://javascript.info/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: JS Basics</h4><p>Variables, data types, operators, conditionals, loops, and functions.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: DOM & Events</h4><p>DOM manipulation, event handling, and dynamic web pages.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-6: ES6+ Features</h4><p>Arrow functions, destructuring, promises, async/await, and modules.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 7-8: Projects</h4><p>Build a to-do app, quiz game, weather app, and API integration projects.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Use Console:</strong> Browser console is your best debugging tool — use it constantly.</li>
                        <li><strong>Learn ES6+:</strong> Modern JavaScript features make code cleaner and more powerful.</li>
                        <li><strong>Understand Async:</strong> Master promises and async/await — they're everywhere in modern JS.</li>
                        <li><strong>Practice DOM:</strong> Learn to manipulate the DOM — it's the bridge between JS and the browser.</li>
                        <li><strong>Build Projects:</strong> Nothing beats hands-on project building for learning JavaScript.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>Once you master JavaScript, you can move to:</p>
                    <ul className='next-steps'>
                        <li>⚛️ <strong>React.js:</strong> Build modern frontend applications</li>
                        <li>🟢 <strong>Node.js:</strong> Server-side JavaScript development</li>
                        <li>📱 <strong>React Native:</strong> Build mobile apps with JavaScript</li>
                        <li>🚀 <strong>MERN Stack:</strong> Full-stack JavaScript development</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Javascript
