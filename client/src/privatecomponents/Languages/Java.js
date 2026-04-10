import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Java = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }

    return (
        <div>
            <Header />
            <CourseLayout 
                courseTitle="Java Programming"
                courseEmoji="☕"
                courseDuration="10 weeks"
                difficulty="Beginner to Intermediate"
            >
                <div className='course-container'>
                    {/* Step 1 */}
                    <h1>📝 Step 1: Setup Your Development Environment</h1>
                    <h3>Install Java IDE & Editor</h3>
                    <p>Choose one of the following professional editors for Java development:</p>
                    
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Lightweight, fast, and highly customizable. Perfect for beginners and professionals.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                        
                        <div className='option'>
                            <h4>🎯 Eclipse IDE</h4>
                            <p>Full-featured Java IDE with excellent debugging tools and project management.</p>
                            <a href="https://www.eclipse.org/downloads/" target="_blank" rel="noreferrer" className="btn btn-primary">Download Eclipse</a>
                        </div>

                        <div className='option'>
                            <h4>💡 IntelliJ IDEA (Community)</h4>
                            <p>Powerful IDE with intelligent code completion and refactoring support.</p>
                            <a href="https://www.jetbrains.com/idea/download/" target="_blank" rel="noreferrer" className="btn btn-primary">Download IntelliJ</a>
                        </div>
                    </div>

                    <div className='note-box note-warning'>
                        <strong>⚠️ Important:</strong> Avoid using Notepad for coding. Professional IDEs help you debug faster and write better code.
                    </div>

                    {/* Step 2 */}
                    <h1>🎬 Step 2: Master Java Fundamentals</h1>
                    <h3>Video Series 1: Telusko Channel (7 hours)</h3>
                    <p>Complete the comprehensive Java tutorial by Telusko (Navin Reddy). This is the foundation of your Java journey.</p>
                    <a href="https://www.youtube.com/watch?v=8cm1x4bC610" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Telusko Java Course</a>
                    
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> This 7-hour video covers core Java concepts including variables, loops, arrays, and OOP basics. Avoid watching other Telusko series on Java - stick to this one.
                    </div>

                    <h3>Video Series 2: Apna College (Complete Playlist)</h3>
                    <p>Follow up with Apna College's comprehensive Java and Data Structures series.</p>
                    <a href="https://youtube.com/playlist?list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Apna College Series</a>
                    
                    <div className='note-box note-success'>
                        <strong>✓ Important:</strong> Complete at least the first 17 videos covering Java fundamentals and basic Data Structures.
                    </div>

                    {/* Step 3 */}
                    <h1>💻 Step 3: Practice & Build Projects</h1>
                    <h3>Practice Problems & Debugging</h3>
                    <p>Test your knowledge with real-world coding challenges and problems.</p>

                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🧩 Logic Problems (50 Questions)</h4>
                            <p>Build your problem-solving skills with 50 logical programming questions.</p>
                            <a href="https://github.com/vjitsuc/java-logical" target="_blank" rel="noreferrer" className="btn btn-secondary">View Problems</a>
                        </div>

                        <div className='resource-card'>
                            <h4>🐛 Debugging Challenges (50 Questions)</h4>
                            <p>Learn to find and fix bugs - a critical skill in development.</p>
                            <a href="https://github.com/vjitsuc/java-debugging" target="_blank" rel="noreferrer" className="btn btn-secondary">View Challenges</a>
                        </div>

                        <div className='resource-card'>
                            <h4>📚 HackerRank Java</h4>
                            <p>Online platform with curated Java problems and contests.</p>
                            <a href="https://www.hackerrank.com/domains/java" target="_blank" rel="noreferrer" className="btn btn-secondary">Practice Now</a>
                        </div>

                        <div className='resource-card'>
                            <h4>⚡ LeetCode Java</h4>
                            <p>Master data structures and algorithms with LeetCode.</p>
                            <a href="https://leetcode.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Start Coding</a>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <h1>📖 Step 4: Reference Documentation</h1>
                    <h3>Official Resources & Official Documentation</h3>
                    
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>☕ Official Java Documentation</h4>
                            <p>The official reference for Java libraries and APIs.</p>
                            <a href="https://docs.oracle.com/javase/17/docs/api/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>

                        <div className='resource-card'>
                            <h4>🌐 W3Schools Java Tutorial</h4>
                            <p>Interactive tutorials and examples for Java concepts.</p>
                            <a href="https://www.w3schools.com/java/" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn</a>
                        </div>

                        <div className='resource-card'>
                            <h4>📚 GeeksforGeeks Java</h4>
                            <p>Comprehensive guides, interview questions, and best practices.</p>
                            <a href="https://www.geeksforgeeks.org/java/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore</a>
                        </div>

                        <div className='resource-card'>
                            <h4>🎓 Java Best Practices</h4>
                            <p>Learn industry standards and coding conventions.</p>
                            <a href="https://www.geeksforgeeks.org/java-coding-conventions/" target="_blank" rel="noreferrer" className="btn btn-secondary">View Guide</a>
                        </div>
                    </div>

                    {/* Learning Path Timeline */}
                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'>
                            <div className='timeline-dot'></div>
                            <div className='timeline-content'>
                                <h4>Week 1-2: Fundamentals</h4>
                                <p>Complete Telusko's 7-hour video. Cover variables, loops, conditionals.</p>
                            </div>
                        </div>

                        <div className='timeline-item'>
                            <div className='timeline-dot'></div>
                            <div className='timeline-content'>
                                <h4>Week 3-4: OOP Concepts</h4>
                                <p>Continue with Apna College. Learn classes, objects, inheritance, polymorphism.</p>
                            </div>
                        </div>

                        <div className='timeline-item'>
                            <div className='timeline-dot'></div>
                            <div className='timeline-content'>
                                <h4>Week 5-6: Data Structures</h4>
                                <p>Arrays, ArrayList, HashMap. Complete Apna College videos 1-17.</p>
                            </div>
                        </div>

                        <div className='timeline-item'>
                            <div className='timeline-dot'></div>
                            <div className='timeline-content'>
                                <h4>Week 7-8: Practice Problems</h4>
                                <p>Solve 50 logic problems and 50 debugging challenges on GitHub.</p>
                            </div>
                        </div>

                        <div className='timeline-item'>
                            <div className='timeline-dot'></div>
                            <div className='timeline-content'>
                                <h4>Week 9-10: Build Projects</h4>
                                <p>Create mini projects: calculator, to-do app, student management system.</p>
                            </div>
                        </div>
                    </div>

                    {/* Tips & Tricks */}
                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Code Daily:</strong> Practice at least 30 minutes everyday to build muscle memory.</li>
                        <li><strong>Type It Out:</strong> Never copy-paste. Type every single line of code.</li>
                        <li><strong>Debug Yourself:</strong> Don't search for answers immediately. Try to debug first.</li>
                        <li><strong>Understand, Don't Memorize:</strong> Focus on understanding concepts, not memorizing syntax.</li>
                        <li><strong>Build Projects:</strong> Apply what you learn by building real projects.</li>
                        <li><strong>Read Others' Code:</strong> Study how experienced developers write Java code.</li>
                        <li><strong>Join Communities:</strong> Participate in Java forums and developer communities.</li>
                    </ul>

                    {/* Next Steps */}
                    <h1>🚀 What's Next?</h1>
                    <p>Once you master Java fundamentals, you can move to:</p>
                    <ul className='next-steps'>
                        <li>📊 <strong>Data Structures & Algorithms:</strong> Master advanced DSA for interviews</li>
                        <li>🌐 <strong>Spring Framework:</strong> Build enterprise Java applications</li>
                        <li>⚡ <strong>Multithreading:</strong> Create concurrent and parallel programs</li>
                        <li>🗄️ <strong>Database Integration:</strong> Connect Java with SQL databases</li>
                        <li>🎯 <strong>Java Interview Prep:</strong> Prepare for technical interviews</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Java

