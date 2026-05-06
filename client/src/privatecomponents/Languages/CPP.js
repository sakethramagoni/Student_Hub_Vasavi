import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const CPP = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="C++ Programming" courseEmoji="⚡" courseDuration="10 weeks" difficulty="Beginner to Intermediate">
                <div className='course-container'>
                    <h1>📝 Step 1: Setup Your Development Environment</h1>
                    <h3>Install C++ IDE & Editor</h3>
                    <p>Choose one of the following professional editors for C++ development:</p>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Lightweight, fast, and highly customizable. Install C/C++ extension for IntelliSense and debugging.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                        <div className='option'>
                            <h4>🎯 Dev-C++</h4>
                            <p>Simple, lightweight IDE specifically designed for C/C++ development. Great for beginners.</p>
                            <a href="https://sourceforge.net/projects/orwelldevcpp/" target="_blank" rel="noreferrer" className="btn btn-primary">Download Dev-C++</a>
                        </div>
                        <div className='option'>
                            <h4>💡 Code::Blocks</h4>
                            <p>Cross-platform IDE with built-in compiler support and project management.</p>
                            <a href="https://www.codeblocks.org/downloads/" target="_blank" rel="noreferrer" className="btn btn-primary">Download Code::Blocks</a>
                        </div>
                    </div>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Important:</strong> Avoid using Notepad for coding. Professional IDEs help you debug faster with breakpoints and syntax highlighting.
                    </div>

                    <h1>🎬 Step 2: Master C++ Fundamentals</h1>
                    <h3>Video Series: Apna College (Complete Playlist)</h3>
                    <p>Complete Apna College's comprehensive C++ Language and C++ Data Structures playlist. This covers everything from basics to advanced DSA.</p>
                    <a href="https://youtube.com/playlist?list=PLfqMhTWNBTe0b2nM6JHVCnAkhQRGiZMSJ" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Apna College C++ Series</a>
                    <div className='note-box note-success'>
                        <strong>✓ Important:</strong> Make sure you complete the first 110 videos in the series covering C++ fundamentals and Data Structures.
                    </div>

                    <h1>💻 Step 3: Practice & Build Projects</h1>
                    <h3>Practice Problems & Competitions</h3>
                    <p>Test your C++ skills with competitive programming and coding challenges.</p>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📚 HackerRank C++</h4>
                            <p>Curated C++ problems covering STL, strings, classes, and inheritance.</p>
                            <a href="https://www.hackerrank.com/domains/cpp" target="_blank" rel="noreferrer" className="btn btn-secondary">Practice Now</a>
                        </div>
                        <div className='resource-card'>
                            <h4>⚡ LeetCode</h4>
                            <p>Master data structures and algorithms with C++ solutions.</p>
                            <a href="https://leetcode.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Start Coding</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🏆 Codeforces</h4>
                            <p>Competitive programming platform with regular contests.</p>
                            <a href="https://codeforces.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Join Contests</a>
                        </div>
                    </div>

                    <h1>📖 Step 4: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📘 CPP Reference</h4>
                            <p>Complete C++ standard library reference.</p>
                            <a href="https://en.cppreference.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🌐 W3Schools C++</h4>
                            <p>Interactive tutorials and examples for C++ concepts.</p>
                            <a href="https://www.w3schools.com/cpp/" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 GeeksforGeeks C++</h4>
                            <p>Comprehensive guides, STL tutorials, and interview prep.</p>
                            <a href="https://www.geeksforgeeks.org/c-plus-plus/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: C++ Basics</h4><p>Variables, data types, operators, conditionals, loops, and basic I/O.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: Functions & Arrays</h4><p>Functions, recursion, arrays, strings, and pointers.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-6: OOP in C++</h4><p>Classes, objects, inheritance, polymorphism, encapsulation.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 7-8: STL & Data Structures</h4><p>Vectors, maps, sets, stacks, queues, and STL algorithms.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 9-10: Projects & Practice</h4><p>Build mini projects and solve competitive programming problems.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Master Pointers:</strong> Understanding pointers is crucial for C++.</li>
                        <li><strong>Learn STL:</strong> The Standard Template Library is your best friend.</li>
                        <li><strong>Practice DSA:</strong> C++ is the most popular language for competitive programming.</li>
                        <li><strong>Code Daily:</strong> Practice at least 30 minutes everyday.</li>
                        <li><strong>Debug Yourself:</strong> Use breakpoints and debugger instead of print statements.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>Once you master C++ fundamentals, you can move to:</p>
                    <ul className='next-steps'>
                        <li>📊 <strong>Data Structures & Algorithms:</strong> Master advanced DSA for interviews</li>
                        <li>🏆 <strong>Competitive Programming:</strong> Participate in Codeforces and CodeChef contests</li>
                        <li>🎮 <strong>Game Development:</strong> Build games with Unreal Engine</li>
                        <li>⚙️ <strong>System Programming:</strong> Build OS-level programs</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default CPP
