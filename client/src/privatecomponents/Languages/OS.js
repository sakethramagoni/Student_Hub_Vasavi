import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const OS = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Operating Systems" courseEmoji="🖥️" courseDuration="8 weeks" difficulty="Intermediate">
                <div className='course-container'>
                    <h1>🎬 Step 1: Learn OS Fundamentals</h1>
                    <h3>Video Series 1: Gate Smasher's OS Playlist</h3>
                    <p>Complete Gate Smasher's comprehensive Operating Systems playlist covering processes, threads, memory management, and file systems.</p>
                    <a href="https://youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Gate Smasher OS</a>

                    <h3>Video Series 2: Neso Academy's OS Playlist</h3>
                    <p>Reinforce your understanding with Neso Academy's detailed OS series with visualizations and examples.</p>
                    <a href="https://youtube.com/playlist?list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Neso Academy OS</a>

                    <h1>📖 Step 2: Reference & Practice</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📚 GeeksforGeeks OS</h4>
                            <p>Comprehensive OS concepts, interview questions, and practice problems.</p>
                            <a href="https://www.geeksforgeeks.org/operating-systems/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📘 OS Concepts Book</h4>
                            <p>Silberschatz's Operating System Concepts — the gold standard textbook.</p>
                            <a href="https://www.os-book.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">View Book</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: Process Management</h4><p>Processes, threads, CPU scheduling, and synchronization.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: Memory Management</h4><p>Paging, segmentation, virtual memory, and page replacement.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-6: Deadlocks & File Systems</h4><p>Deadlock handling, file systems, and disk scheduling.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 7-8: Advanced Topics</h4><p>I/O management, protection, security, and distributed systems.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Visualize Concepts:</strong> Draw diagrams for process scheduling and memory management.</li>
                        <li><strong>Solve Problems:</strong> Practice numerical problems on scheduling and page replacement.</li>
                        <li><strong>Use Linux:</strong> Practice OS concepts hands-on with Linux commands.</li>
                        <li><strong>Previous Year Questions:</strong> Solve GATE questions for deeper understanding.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering OS concepts:</p>
                    <ul className='next-steps'>
                        <li>🐧 <strong>Linux:</strong> Hands-on OS experience with Linux</li>
                        <li>🌐 <strong>Computer Networks:</strong> Understanding network protocols</li>
                        <li>🔐 <strong>Cybersecurity:</strong> OS security and ethical hacking</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default OS
