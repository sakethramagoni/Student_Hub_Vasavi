import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const DS = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Data Structures" courseEmoji="📊" courseDuration="12 weeks" difficulty="Intermediate">
                <div className='course-container'>
                    <h1>📝 Step 1: Setup Your Development Environment</h1>
                    <h3>Choose Your IDE & Language</h3>
                    <p>Pick an IDE based on your preferred programming language for Data Structures:</p>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (All Languages)</h4>
                            <p>Works with C, C++, Java, and Python. Install relevant extensions for your language.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                        <div className='option'>
                            <h4>🎯 Dev-C++ (For C/C++)</h4>
                            <p>Lightweight IDE for C and C++ with built-in compiler support.</p>
                            <a href="https://sourceforge.net/projects/orwelldevcpp/" target="_blank" rel="noreferrer" className="btn btn-primary">Download Dev-C++</a>
                        </div>
                        <div className='option'>
                            <h4>💡 IntelliJ IDEA (For Java)</h4>
                            <p>Powerful IDE for Java with intelligent code completion.</p>
                            <a href="https://www.jetbrains.com/idea/download/" target="_blank" rel="noreferrer" className="btn btn-primary">Download IntelliJ</a>
                        </div>
                    </div>

                    <h1>🎬 Step 2: Learn Data Structures</h1>
                    <h3>Video Series 1: Neso Academy — C Language Data Structures</h3>
                    <p>Complete Neso Academy's Data Structures playlist using C. This provides the strongest foundation for understanding how DS works at a low level.</p>
                    <a href="https://youtube.com/playlist?list=PLBlnK6fEyqRj9lld8sWIUNwlKfdUoPd1Y" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Neso Academy C DS</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Make sure you complete all videos in the series for a thorough understanding.
                    </div>

                    <h3>Video Series 2: Amulya Academy — Python Data Structures</h3>
                    <p>Learn Data Structures implementation in Python with Amulya Academy's comprehensive playlist.</p>
                    <a href="https://youtube.com/playlist?list=PLzgPDYo_3xukPJdH6hVQ6Iic7KiJuoA-l" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Python DS Series</a>

                    <h3>Video Series 3: Apna College — Java Data Structures</h3>
                    <p>Master Data Structures in Java with Apna College's complete playlist.</p>
                    <a href="https://youtube.com/playlist?list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Java DS Series</a>
                    <div className='note-box note-success'>
                        <strong>✓ Tip:</strong> Choose one language and complete its entire series first before exploring others.
                    </div>

                    <h1>💻 Step 3: Practice & Build Projects</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📚 HackerRank Data Structures</h4>
                            <p>Curated problems on arrays, linked lists, trees, and graphs.</p>
                            <a href="https://www.hackerrank.com/domains/data-structures" target="_blank" rel="noreferrer" className="btn btn-secondary">Practice Now</a>
                        </div>
                        <div className='resource-card'>
                            <h4>⚡ LeetCode</h4>
                            <p>Master DSA with categorized problems by difficulty.</p>
                            <a href="https://leetcode.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Start Coding</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🎯 GeeksforGeeks DSA</h4>
                            <p>Comprehensive DSA practice with detailed explanations.</p>
                            <a href="https://www.geeksforgeeks.org/data-structures/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: Arrays & Strings</h4><p>Arrays, strings, searching, and sorting algorithms.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: Linked Lists</h4><p>Singly, doubly, and circular linked lists with operations.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-6: Stacks & Queues</h4><p>Stack and queue implementations, applications, and problems.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 7-8: Trees</h4><p>Binary trees, BST, AVL trees, and tree traversals.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 9-10: Graphs</h4><p>Graph representations, BFS, DFS, and shortest path algorithms.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 11-12: Advanced Topics</h4><p>Heaps, hashing, dynamic programming, and greedy algorithms.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Visualize:</strong> Draw data structures on paper before coding them.</li>
                        <li><strong>Implement from Scratch:</strong> Don't use built-in libraries — build everything yourself first.</li>
                        <li><strong>Analyze Complexity:</strong> Always calculate time and space complexity for your solutions.</li>
                        <li><strong>Practice Daily:</strong> Solve at least 2-3 problems every day on LeetCode or HackerRank.</li>
                        <li><strong>Understand Patterns:</strong> Learn to recognize common problem patterns like sliding window, two pointers.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>Once you master Data Structures, you can move to:</p>
                    <ul className='next-steps'>
                        <li>🧠 <strong>Algorithms:</strong> Master advanced algorithms like DP, greedy, and backtracking</li>
                        <li>🏆 <strong>Competitive Programming:</strong> Participate in contests on Codeforces, CodeChef</li>
                        <li>🎯 <strong>Interview Prep:</strong> Prepare for FAANG-level coding interviews</li>
                        <li>📊 <strong>System Design:</strong> Learn to design large-scale systems</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default DS
