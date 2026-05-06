import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Html = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="HTML & CSS" courseEmoji="🌐" courseDuration="6 weeks" difficulty="Beginner">
                <div className='course-container'>
                    <h1>📝 Step 1: Setup Your Development Environment</h1>
                    <h3>Install VS Code Editor</h3>
                    <p>VS Code is the best editor for HTML & CSS development with Live Server extension for instant preview.</p>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Install Live Server, Prettier, and HTML CSS Support extensions for the best development experience.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                        <div className='option'>
                            <h4>🎯 Sublime Text</h4>
                            <p>Fast, lightweight editor with great syntax highlighting and multi-cursor support.</p>
                            <a href="https://www.sublimetext.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download Sublime</a>
                        </div>
                    </div>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Important:</strong> Avoid using Notepad for coding. VS Code with Live Server gives you instant browser preview as you code.
                    </div>

                    <h1>🎬 Step 2: Learn HTML</h1>
                    <h3>Video Series 1: EJ Media Tutorial of HTML</h3>
                    <p>Complete EJ Media's HTML tutorial series covering all fundamental HTML tags and concepts.</p>
                    <a href="https://youtube.com/playlist?list=PLr6-GrHUlVf_ZNmuQSXdS197Oyr1L9sPB" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch EJ Media HTML Series</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Make sure you complete all videos in this series before starting HTML5.
                    </div>

                    <h3>Video Series 2: Apna College HTML5 (2hr Video)</h3>
                    <p>Follow up with Apna College's 2-hour HTML5 video for modern HTML features and semantic elements.</p>
                    <a href="https://youtu.be/HcOc7P5BMi4" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Apna College HTML5</a>

                    <h1>🎨 Step 3: Learn CSS</h1>
                    <h3>Video Series: EJ Media Tutorial of CSS</h3>
                    <p>Complete EJ Media's CSS tutorial series for styling, layouts, flexbox, and responsive design.</p>
                    <a href="https://youtube.com/playlist?list=PLr6-GrHUlVf8JIgLcu3sHigvQjTw_aC9C" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch EJ Media CSS Series</a>
                    <div className='note-box note-success'>
                        <strong>✓ Important:</strong> Complete all videos in the series for comprehensive CSS knowledge.
                    </div>

                    <h1>📖 Step 4: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🌐 W3Schools HTML</h4>
                            <p>Interactive tutorials and examples for all HTML elements.</p>
                            <a href="https://www.w3schools.com/html/html_basic.asp" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn HTML</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🎨 W3Schools CSS</h4>
                            <p>CSS reference from basics to advanced (study up to CSS Image Gallery).</p>
                            <a href="https://www.w3schools.com/css/css_howto.asp" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn CSS</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 MDN Web Docs</h4>
                            <p>The definitive reference for HTML, CSS, and web standards.</p>
                            <a href="https://developer.mozilla.org/en-US/docs/Web" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore MDN</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🎯 CSS-Tricks</h4>
                            <p>Tips, tricks, and techniques for modern CSS layouts and animations.</p>
                            <a href="https://css-tricks.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Visit</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: HTML Basics</h4><p>Tags, elements, forms, tables, semantic HTML, and HTML5 features.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: CSS Fundamentals</h4><p>Selectors, box model, colors, typography, flexbox, and grid.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5: Responsive Design</h4><p>Media queries, responsive layouts, and mobile-first design.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 6: Projects</h4><p>Build a portfolio website, landing page, and responsive blog layout.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Use Semantic HTML:</strong> Always use semantic elements like header, nav, main, article.</li>
                        <li><strong>Master Flexbox:</strong> Flexbox solves 90% of layout problems — learn it well.</li>
                        <li><strong>Learn CSS Grid:</strong> For complex layouts, CSS Grid is incredibly powerful.</li>
                        <li><strong>Practice Responsive:</strong> Always test your designs on different screen sizes.</li>
                        <li><strong>Use Browser DevTools:</strong> Inspect elements, test CSS changes live in the browser.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>Once you master HTML & CSS, you can move to:</p>
                    <ul className='next-steps'>
                        <li>💛 <strong>JavaScript:</strong> Add interactivity and dynamic behavior to your websites</li>
                        <li>⚛️ <strong>React.js:</strong> Build modern single-page applications</li>
                        <li>🎨 <strong>CSS Frameworks:</strong> Learn Bootstrap or Tailwind CSS</li>
                        <li>📱 <strong>Responsive Design:</strong> Master advanced responsive techniques</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Html
