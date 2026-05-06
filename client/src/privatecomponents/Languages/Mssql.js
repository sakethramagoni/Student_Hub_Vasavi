import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Mssql = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="MS SQL Server" courseEmoji="📊" courseDuration="3 weeks" difficulty="Beginner">
                <div className='course-container'>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> MSSQL looks 90% similar to MySQL. If you already know MySQL, this will be very easy to pick up.
                    </div>

                    <h1>🎬 Step 1: Learn MSSQL Fundamentals</h1>
                    <h3>Video Series: Amit Think's MSSQL / SQL Server (2hr Video)</h3>
                    <p>Complete this comprehensive 2-hour tutorial covering SQL Server setup, T-SQL, queries, and database management.</p>
                    <a href="https://youtu.be/zt3cg1PgtII" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch MSSQL Complete Tutorial</a>
                    <div className='note-box note-success'>
                        <strong>✓ Must Watch:</strong> Everyone must watch this video for a solid SQL Server foundation.
                    </div>

                    <h1>📖 Step 2: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🌐 W3Schools SQL</h4>
                            <p>Interactive SQL tutorials applicable to MSSQL.</p>
                            <a href="https://www.w3schools.com/sql/" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn SQL</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📘 Microsoft SQL Docs</h4>
                            <p>Official Microsoft SQL Server documentation.</p>
                            <a href="https://docs.microsoft.com/en-us/sql/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1: T-SQL Basics</h4><p>SELECT, INSERT, UPDATE, DELETE, WHERE, and JOIN queries.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 2: Advanced Queries</h4><p>Stored procedures, views, indexes, and triggers.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3: Administration</h4><p>Backup, restore, security, and performance tuning.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Use SSMS:</strong> SQL Server Management Studio is the best tool for MSSQL.</li>
                        <li><strong>Learn T-SQL:</strong> T-SQL extends standard SQL with powerful features.</li>
                        <li><strong>Practice Queries:</strong> Write SQL queries daily for fluency.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering MSSQL:</p>
                    <ul className='next-steps'>
                        <li>⚙️ <strong>.NET Integration:</strong> Use MSSQL with ASP.NET applications</li>
                        <li>📊 <strong>Data Analytics:</strong> SQL Server for business intelligence</li>
                        <li>☁️ <strong>Azure SQL:</strong> Cloud-based SQL Server on Azure</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Mssql
