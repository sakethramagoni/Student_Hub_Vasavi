import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Flask = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Flask" courseEmoji="🧪" courseDuration="4 weeks" difficulty="Beginner to Intermediate">
                <div className='course-container'>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Note:</strong> For web development, prefer React.js, Express.js, MongoDB, Node.js, and Next.js. Flask is great for lightweight APIs and microservices.
                    </div>

                    <h1>📝 Step 1: Setup Your Environment</h1>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Install Python extension and configure a virtual environment for Flask development.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                    </div>
                    <div className='note-box note-info'>
                        <strong>📌 Prerequisite:</strong> Make sure you have a basic understanding of Python before starting Flask.
                    </div>

                    <h1>🎬 Step 2: Learn Flask</h1>
                    <h3>Video Series 1: Python Life's Flask Tutorial</h3>
                    <p>Start with this comprehensive Flask tutorial for beginners.</p>
                    <a href="https://youtu.be/oQWkuJhSMCQ" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Flask Tutorial</a>

                    <h3>Video Series 2: Code With Harry's Flask Playlist</h3>
                    <p>Complete Code With Harry's detailed Flask playlist for in-depth understanding.</p>
                    <a href="https://youtube.com/playlist?list=PLu0W_9lII9agAiWp6Y41ueUKx1VcTRxmf" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Code With Harry Flask</a>

                    <h3>Video Series 3: Edureka's Flask Tutorial (Optional)</h3>
                    <p>Additional optional resource for more Flask concepts.</p>
                    <a href="https://youtu.be/lj4I_CvBnt0" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Edureka Flask</a>

                    <h1>📖 Step 3: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🧪 Flask Official Docs</h4>
                            <p>The official Flask documentation with quickstart guide.</p>
                            <a href="https://flask.palletsprojects.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 Flask Mega-Tutorial</h4>
                            <p>Miguel Grinberg's famous Flask tutorial series.</p>
                            <a href="https://blog.miguelgrinberg.com/post/the-flask-mega-tutorial-part-i-hello-world" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Tutorial</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1: Flask Basics</h4><p>Routes, templates (Jinja2), static files, and forms.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 2: Database Integration</h4><p>SQLAlchemy ORM, database models, and CRUD operations.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3: REST APIs</h4><p>Build RESTful APIs with Flask-RESTful.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 4: Deployment</h4><p>Deploy Flask apps to cloud platforms.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Start Small:</strong> Flask is micro — start with simple apps and scale up.</li>
                        <li><strong>Use Blueprints:</strong> Organize large apps with Flask Blueprints.</li>
                        <li><strong>Learn Jinja2:</strong> Master Jinja2 templating for dynamic HTML.</li>
                        <li><strong>Use Virtual Env:</strong> Always use virtual environments for Flask projects.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering Flask:</p>
                    <ul className='next-steps'>
                        <li>🎯 <strong>Django:</strong> Full-featured Python web framework</li>
                        <li>🔌 <strong>Flask-RESTful:</strong> Build production APIs</li>
                        <li>🤖 <strong>ML Integration:</strong> Deploy ML models with Flask APIs</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Flask
