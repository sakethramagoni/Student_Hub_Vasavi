import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Python = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }

    return (
        <div>
            <Header />
            <CourseLayout 
                courseTitle="Python Programming"
                courseEmoji="🐍"
                courseDuration="8 weeks"
                difficulty="Beginner"
            >
                <div className='course-container'>
                    {/* Step 1 */}
                    <h1>📝 Step 1: Setup Your Development Environment</h1>
                    <h3>Install Python IDE & Editor</h3>
                    <p>Choose one of the following professional editors for Python development:</p>
                    
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Lightweight, fast, and highly customizable with excellent Python extensions. Perfect for beginners and professionals alike.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                        
                        <div className='option'>
                            <h4>🎯 PyCharm (Community)</h4>
                            <p>Full-featured Python IDE with intelligent code completion, debugging tools, and project management.</p>
                            <a href="https://www.jetbrains.com/pycharm/download/" target="_blank" rel="noreferrer" className="btn btn-primary">Download PyCharm</a>
                        </div>

                        <div className='option'>
                            <h4>📓 Jupyter Notebook</h4>
                            <p>Interactive notebooks for data science and quick experiments. Great for learning and prototyping.</p>
                            <a href="https://jupyter.org/install" target="_blank" rel="noreferrer" className="btn btn-primary">Install Jupyter</a>
                        </div>
                    </div>

                    <div className='note-box note-warning'>
                        <strong>⚠️ Important:</strong> Avoid using Notepad for coding. Professional IDEs help you debug faster and write better code with syntax highlighting and auto-completion.
                    </div>

                    {/* Step 2 */}
                    <h1>🎬 Step 2: Master Python Fundamentals</h1>
                    <h3>Video Series: Telusko Channel (Navin Reddy)</h3>
                    <p>Complete the comprehensive Python tutorial by Telusko. This is the foundation of your Python journey covering variables, data types, loops, functions, and OOP.</p>
                    <a href="https://youtube.com/playlist?list=PLsyeobzWxl7poL9JTVyndKe62ieoN-MZ3" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Telusko Python Course</a>
                    
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Watch only the first 71 videos of this series. These cover all the essential Python concepts you need to build a strong foundation.
                    </div>

                    {/* Step 3 */}
                    <h1>💻 Step 3: Practice & Build Projects</h1>
                    <h3>Practice Problems & Debugging</h3>
                    <p>Test your knowledge with real-world coding challenges and problems.</p>

                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🧩 Logic Problems (50 Questions)</h4>
                            <p>Build your problem-solving skills with 50 logical programming questions in Python.</p>
                            <a href="https://github.com/vjitsuc/python-logical" target="_blank" rel="noreferrer" className="btn btn-secondary">View Problems</a>
                        </div>

                        <div className='resource-card'>
                            <h4>🐛 Debugging Challenges (50 Questions)</h4>
                            <p>Learn to find and fix bugs — a critical skill in Python development.</p>
                            <a href="https://github.com/vjitsuc/python-debugging" target="_blank" rel="noreferrer" className="btn btn-secondary">View Challenges</a>
                        </div>

                        <div className='resource-card'>
                            <h4>📚 HackerRank Python</h4>
                            <p>Online platform with curated Python problems and contests to sharpen your skills.</p>
                            <a href="https://www.hackerrank.com/domains/python" target="_blank" rel="noreferrer" className="btn btn-secondary">Practice Now</a>
                        </div>

                        <div className='resource-card'>
                            <h4>⚡ LeetCode Python</h4>
                            <p>Master data structures and algorithms with LeetCode's Python challenges.</p>
                            <a href="https://leetcode.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Start Coding</a>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <h1>📖 Step 4: Reference Documentation</h1>
                    <h3>Official Resources & Documentation</h3>
                    
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🐍 Official Python Documentation</h4>
                            <p>The official reference for Python libraries and APIs.</p>
                            <a href="https://docs.python.org/3/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>

                        <div className='resource-card'>
                            <h4>🌐 W3Schools Python</h4>
                            <p>Interactive tutorials and examples for Python concepts.</p>
                            <a href="https://www.w3schools.com/python/" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn</a>
                        </div>

                        <div className='resource-card'>
                            <h4>📚 GeeksforGeeks Python</h4>
                            <p>Comprehensive guides, interview questions, and best practices.</p>
                            <a href="https://www.geeksforgeeks.org/python-programming-language/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore</a>
                        </div>

                        <div className='resource-card'>
                            <h4>🎓 Real Python</h4>
                            <p>In-depth tutorials and articles for all Python levels.</p>
                            <a href="https://realpython.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Visit</a>
                        </div>
                    </div>

                    {/* Learning Path Timeline */}
                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'>
                            <div className='timeline-dot'></div>
                            <div className='timeline-content'>
                                <h4>Week 1-2: Fundamentals</h4>
                                <p>Complete Telusko videos 1-25. Cover variables, data types, loops, conditionals, and strings.</p>
                            </div>
                        </div>

                        <div className='timeline-item'>
                            <div className='timeline-dot'></div>
                            <div className='timeline-content'>
                                <h4>Week 3-4: Functions & OOP</h4>
                                <p>Continue with Telusko videos 26-50. Learn functions, modules, classes, objects, and inheritance.</p>
                            </div>
                        </div>

                        <div className='timeline-item'>
                            <div className='timeline-dot'></div>
                            <div className='timeline-content'>
                                <h4>Week 5-6: Advanced Topics</h4>
                                <p>Complete videos 51-71. Cover file handling, exception handling, and advanced OOP concepts.</p>
                            </div>
                        </div>

                        <div className='timeline-item'>
                            <div className='timeline-dot'></div>
                            <div className='timeline-content'>
                                <h4>Week 7: Practice Problems</h4>
                                <p>Solve 50 logic problems and 50 debugging challenges on GitHub.</p>
                            </div>
                        </div>

                        <div className='timeline-item'>
                            <div className='timeline-dot'></div>
                            <div className='timeline-content'>
                                <h4>Week 8: Build Projects</h4>
                                <p>Create mini projects: calculator, to-do app, number guessing game, web scraper.</p>
                            </div>
                        </div>
                    </div>

                    {/* Tips & Tricks */}
                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Code Daily:</strong> Practice at least 30 minutes everyday to build muscle memory.</li>
                        <li><strong>Type It Out:</strong> Never copy-paste. Type every single line of code manually.</li>
                        <li><strong>Use Virtual Environments:</strong> Always create a virtual env for your projects using venv or conda.</li>
                        <li><strong>Read Error Messages:</strong> Python error messages are very descriptive — learn to read them carefully.</li>
                        <li><strong>Explore Libraries:</strong> Python's strength is its ecosystem — explore requests, pandas, flask, etc.</li>
                        <li><strong>Write Pythonic Code:</strong> Follow PEP 8 style guidelines for clean, readable code.</li>
                        <li><strong>Build Projects:</strong> Apply what you learn by building real projects — it's the fastest way to learn.</li>
                    </ul>

                    {/* Next Steps */}
                    <h1>🚀 What's Next?</h1>
                    <p>Once you master Python fundamentals, you can move to:</p>
                    <ul className='next-steps'>
                        <li>📊 <strong>Data Science:</strong> Learn NumPy, Pandas, and Matplotlib for data analysis</li>
                        <li>🤖 <strong>Machine Learning:</strong> Explore scikit-learn and TensorFlow</li>
                        <li>🌐 <strong>Web Development:</strong> Build web apps with Django or Flask</li>
                        <li>🔧 <strong>Automation:</strong> Automate repetitive tasks with Python scripts</li>
                        <li>🎯 <strong>Python Interview Prep:</strong> Prepare for technical interviews with Python</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Python
