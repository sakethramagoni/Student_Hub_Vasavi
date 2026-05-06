import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Django = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Django" courseEmoji="🎯" courseDuration="8 weeks" difficulty="Intermediate">
                <div className='course-container'>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Stack Orientation:</strong> If you're focusing on full-stack JavaScript, prioritize React, Express, Node, MongoDB, and Next.js. If you choose Django, continue with the curriculum below.
                    </div>

                    <h1>📝 Step 1: Setup Your Environment</h1>
                    <h3>Install VS Code & Python/Django Tooling</h3>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Install Python extension, Django snippets, and configure virtual environment for best productivity.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                    </div>

                    <h1>🎬 Step 2: Learn Django</h1>
                    <h3>Video Series 1: Code With Harry's Django Playlist (Primary)</h3>
                    <p>Watch the entire playlist sequentially. Implement code along with the instructor and create small projects for each major feature.</p>
                    <a href="https://youtube.com/playlist?list=PLu0W_9lII9ah7DDtYtflgwMwpT3xmjXY9" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Code With Harry Django</a>

                    <h3>Video Series 2: Telusko's Django Playlist (Supplement)</h3>
                    <p>Complete the Telusko series to reinforce fundamentals and compare alternate implementation techniques.</p>
                    <a href="https://youtube.com/playlist?list=PLsyeobzWxl7r2ukVgTqIQcl-1T0C2mzau" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Telusko Django</a>

                    <h1>💻 Step 3: Build a Production Project</h1>
                    <p>Create a real app with authentication, CRUD operations, REST API endpoints, and deploy to a cloud service.</p>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📚 Django Official Docs</h4>
                            <p>The official Django documentation with the famous Django tutorial.</p>
                            <a href="https://docs.djangoproject.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🚀 Django REST Framework</h4>
                            <p>Build powerful APIs with Django REST Framework.</p>
                            <a href="https://www.django-rest-framework.org/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore DRF</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: Django Basics</h4><p>Models, views, templates, URL routing, and admin panel.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: Forms & Auth</h4><p>Django forms, user authentication, and session management.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-6: REST APIs</h4><p>Django REST Framework, serializers, and API views.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 7-8: Deployment</h4><p>Deploy to Render/Heroku, environment variables, and production settings.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Use Virtual Env:</strong> Always create a virtual environment for Django projects.</li>
                        <li><strong>Follow MVT:</strong> Django follows Model-View-Template pattern — understand it well.</li>
                        <li><strong>Learn ORM:</strong> Django ORM is powerful — avoid raw SQL when possible.</li>
                        <li><strong>Document Your Code:</strong> Store your project on GitHub with a proper README.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering Django:</p>
                    <ul className='next-steps'>
                        <li>🔌 <strong>Django REST Framework:</strong> Build production-grade APIs</li>
                        <li>🗄️ <strong>PostgreSQL:</strong> Production database for Django</li>
                        <li>☁️ <strong>Cloud Deployment:</strong> Deploy on AWS, Render, or Heroku</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Django