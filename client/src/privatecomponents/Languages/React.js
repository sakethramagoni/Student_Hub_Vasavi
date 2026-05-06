import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Reactpage = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="React.js" courseEmoji="⚛️" courseDuration="10 weeks" difficulty="Intermediate">
                <div className='course-container'>
                    <h1>📝 Step 1: Setup Your Development Environment</h1>
                    <h3>Install VS Code Editor</h3>
                    <p>VS Code is the best editor for React development. Install essential extensions for productivity.</p>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Install ES7+ React snippets, Prettier, and React Developer Tools browser extension.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                    </div>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Prerequisite:</strong> Make sure you have a solid understanding of HTML, CSS, and JavaScript (especially ES6+) before starting React.
                    </div>

                    <h1>🎬 Step 2: Learn React.js</h1>
                    <h3>Roadmap to React.js</h3>
                    <p>Start by understanding the React.js roadmap and what you need to learn.</p>
                    <a href="https://youtu.be/wsTWSVWi8AM" target="_blank" rel="noreferrer" className="btn btn-primary">🗺️ View React Roadmap</a>

                    <h3>Video Series 1: Telugu Skillhub React.js (Primary)</h3>
                    <p>Complete Telugu Skillhub's comprehensive React.js series — this is the recommended primary learning resource.</p>
                    <a href="https://youtube.com/playlist?list=PLWnZ0qt0PImVaDkDbF96dnRGO0_lXVLKf" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Telugu Skillhub React</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Watch complete videos and note minor v5→v6 changes: Switch → Routes, useHistory → useNavigate, Redirect → Navigate.
                    </div>

                    <h3>React Router v5 to v6 Migration Guide</h3>
                    <p>Reference this documentation when encountering version-related bugs during the video series.</p>
                    <a href="https://reactrouter.com/docs/en/v6/upgrading/v5" target="_blank" rel="noreferrer" className="btn btn-secondary">📄 View Migration Guide</a>

                    <h3>Video Series 2: Codevolution React.js (English — Optional)</h3>
                    <p>Alternative English-language series for React.js if you prefer English content.</p>
                    <a href="https://youtube.com/playlist?list=PLC3y8-rFHvwgg3vaYJgHGnModB54rxOk3" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Codevolution React</a>

                    <h3>Video Series 3: Venkatesh Mogili React.js (Class Components — Optional)</h3>
                    <p>Optional series for learning class-based components. Skip if you only want functional components.</p>
                    <a href="https://youtube.com/playlist?list=PLyR4MnfgcsQFta_h6w9SylC2ev_DfRVJd" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Class Components</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> You cannot use Hooks in class-based components. This series is optional and for additional understanding.
                    </div>

                    <h1>💻 Step 3: Build React Projects</h1>
                    <h3>Hands-on Practice Projects</h3>
                    <p>Build real projects to solidify your React knowledge.</p>
                    <a href="https://youtube.com/playlist?list=PLWnZ0qt0PImVah3_dz1ZXjaONqbwWTgDT" target="_blank" rel="noreferrer" className="btn btn-primary">🛠️ Watch React Projects Playlist</a>
                    <div className='note-box note-success'>
                        <strong>✓ Must Do:</strong> Everyone must practice these basic projects for better understanding of React.js.
                    </div>

                    <h1>📖 Step 4: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>⚛️ Official React Docs</h4>
                            <p>The official React documentation with interactive examples.</p>
                            <a href="https://react.dev/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🌐 W3Schools React</h4>
                            <p>Interactive tutorials for React concepts and hooks.</p>
                            <a href="https://www.w3schools.com/react/" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 React Router Docs</h4>
                            <p>Official React Router documentation for navigation.</p>
                            <a href="https://reactrouter.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: React Basics</h4><p>JSX, components, props, state, and event handling.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: Hooks & State Management</h4><p>useState, useEffect, useContext, and custom hooks.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-6: Routing & API Integration</h4><p>React Router, fetching APIs, and form handling.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 7-8: Advanced Patterns</h4><p>Context API, Redux basics, and performance optimization.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 9-10: Projects</h4><p>Build e-commerce app, social media clone, and portfolio website.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Think in Components:</strong> Break every UI into reusable components.</li>
                        <li><strong>Master Hooks:</strong> useState, useEffect, and useContext solve most problems.</li>
                        <li><strong>Learn State Management:</strong> Understand when to use local state vs Context vs Redux.</li>
                        <li><strong>Use DevTools:</strong> React Developer Tools browser extension is essential for debugging.</li>
                        <li><strong>Build Projects:</strong> The best way to learn React is by building real applications.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>Once you master React.js, you can move to:</p>
                    <ul className='next-steps'>
                        <li>🚀 <strong>Next.js:</strong> Server-side rendering and static site generation</li>
                        <li>📱 <strong>React Native:</strong> Build mobile apps with React</li>
                        <li>🔄 <strong>Redux:</strong> Advanced state management</li>
                        <li>🧪 <strong>Testing:</strong> Learn Jest and React Testing Library</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Reactpage
