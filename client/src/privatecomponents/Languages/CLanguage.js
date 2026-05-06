import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const CLanguage = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="C Programming" courseEmoji="🔧" courseDuration="8 weeks" difficulty="Beginner">
                <div className='course-container'>
                    <h1>📝 Step 1: Setup Your Development Environment</h1>
                    <h3>Install C IDE & Editor</h3>
                    <p>Choose one of the following professional editors for C development:</p>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🎯 Dev-C++ (Recommended)</h4>
                            <p>Simple, lightweight IDE specifically designed for C/C++. Best experience for beginners and easy to debug.</p>
                            <a href="https://sourceforge.net/projects/orwelldevcpp/" target="_blank" rel="noreferrer" className="btn btn-primary">Download Dev-C++</a>
                        </div>
                        <div className='option'>
                            <h4>🌐 VS Code</h4>
                            <p>Lightweight and customizable. Install C/C++ extension for IntelliSense and debugging support.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                        <div className='option'>
                            <h4>💡 Code::Blocks</h4>
                            <p>Cross-platform IDE with built-in GCC compiler support.</p>
                            <a href="https://www.codeblocks.org/downloads/" target="_blank" rel="noreferrer" className="btn btn-primary">Download Code::Blocks</a>
                        </div>
                    </div>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Important:</strong> Avoid using Notepad for coding. Use Dev C++ for the best experience and easy debugging.
                    </div>

                    <h1>🎬 Step 2: Master C Fundamentals</h1>
                    <h3>Video Series 1: Apna College 10hr Video [ Mandatory ]</h3>
                    <p>Complete Apna College's comprehensive 10-hour C Language video. This is the foundation of your C programming journey.</p>
                    <a href="https://www.youtube.com/watch?v=irqbmMNs2Bo" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Apna College C Language (10hr)</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> It would be better to watch this video at least once for a strong understanding of C Language fundamentals.
                    </div>

                    <h3>Video Series 2: Neso Academy (Complete Playlist)</h3>
                    <p>Follow up with Neso Academy's complete C Language playlist for in-depth understanding of each concept.</p>
                    <a href="https://youtube.com/playlist?list=PLBlnK6fEyqRggZZgYpPMUxdY1CYkZtARR" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Neso Academy C Series</a>
                    <div className='note-box note-success'>
                        <strong>✓ Important:</strong> Make sure you complete all the videos at least once for a basic idea and strong foundation.
                    </div>

                    <h1>💻 Step 3: Practice & Build Projects</h1>
                    <h3>Practice Problems & Challenges</h3>
                    <p>Test your C programming skills with coding challenges.</p>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📚 HackerRank C</h4>
                            <p>Curated C problems covering pointers, strings, and structures.</p>
                            <a href="https://www.hackerrank.com/domains/c" target="_blank" rel="noreferrer" className="btn btn-secondary">Practice Now</a>
                        </div>
                        <div className='resource-card'>
                            <h4>⚡ LeetCode</h4>
                            <p>Master algorithms and data structures with C solutions.</p>
                            <a href="https://leetcode.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Start Coding</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 GeeksforGeeks C</h4>
                            <p>Comprehensive practice problems and interview questions.</p>
                            <a href="https://www.geeksforgeeks.org/c-programming-language/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore</a>
                        </div>
                    </div>

                    <h1>📖 Step 4: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🌐 W3Schools C</h4>
                            <p>Interactive tutorials and examples for C concepts.</p>
                            <a href="https://www.w3schools.com/c/" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📘 C Reference</h4>
                            <p>Complete C standard library reference documentation.</p>
                            <a href="https://en.cppreference.com/w/c" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 TutorialsPoint C</h4>
                            <p>Step-by-step tutorials for all C programming concepts.</p>
                            <a href="https://www.tutorialspoint.com/cprogramming/" target="_blank" rel="noreferrer" className="btn btn-secondary">Visit</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: Basics</h4><p>Variables, data types, operators, conditionals, and loops.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: Functions & Arrays</h4><p>Functions, recursion, 1D/2D arrays, and strings.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-6: Pointers & Structures</h4><p>Pointers, dynamic memory allocation, structures, and unions.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 7: File Handling</h4><p>File I/O, reading and writing files, and error handling.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 8: Projects</h4><p>Build mini projects: calculator, student management, file encryption.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Understand Memory:</strong> C gives you direct memory access — understand stack, heap, and pointers.</li>
                        <li><strong>Practice Pointers:</strong> Pointers are the heart of C — spend extra time mastering them.</li>
                        <li><strong>Code Daily:</strong> Practice at least 30 minutes everyday to build muscle memory.</li>
                        <li><strong>Type It Out:</strong> Never copy-paste. Type every line of code manually.</li>
                        <li><strong>Debug Yourself:</strong> Learn to read compiler errors and fix bugs independently.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>Once you master C fundamentals, you can move to:</p>
                    <ul className='next-steps'>
                        <li>⚡ <strong>C++ Programming:</strong> Learn object-oriented programming with C++</li>
                        <li>📊 <strong>Data Structures:</strong> Master DSA using C for strong foundations</li>
                        <li>🖥️ <strong>Operating Systems:</strong> Understand OS concepts with C</li>
                        <li>🔌 <strong>Embedded Systems:</strong> Program microcontrollers and IoT devices</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default CLanguage
