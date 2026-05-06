import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Mysql = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="MySQL" courseEmoji="🗄️" courseDuration="3 weeks" difficulty="Beginner">
                <div className='course-container'>
                    <h1>🎬 Step 1: Learn MySQL Fundamentals</h1>
                    <h3>Video Series: Amit Think's MySQL (3hr Video)</h3>
                    <p>Complete this comprehensive 3-hour MySQL tutorial covering database creation, queries, joins, and advanced SQL concepts.</p>
                    <a href="https://youtu.be/fFgdnS1laA0" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch MySQL Complete Tutorial</a>
                    <div className='note-box note-success'>
                        <strong>✓ Must Watch:</strong> Everyone must watch this video — SQL is a fundamental skill for all developers.
                    </div>

                    <h1>📖 Step 2: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🌐 W3Schools MySQL</h4>
                            <p>Interactive MySQL tutorials with examples and try-it-yourself editor.</p>
                            <a href="https://www.w3schools.com/mysql/mysql_sql.asp" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn MySQL</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📘 MySQL Official Docs</h4>
                            <p>The official MySQL reference manual.</p>
                            <a href="https://dev.mysql.com/doc/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 SQLZoo</h4>
                            <p>Interactive SQL tutorials and exercises for practice.</p>
                            <a href="https://sqlzoo.net/" target="_blank" rel="noreferrer" className="btn btn-secondary">Practice SQL</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1: SQL Basics</h4><p>CREATE, INSERT, SELECT, UPDATE, DELETE, and WHERE clauses.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 2: Advanced Queries</h4><p>JOINs, GROUP BY, HAVING, subqueries, and aggregate functions.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3: Database Design</h4><p>Normalization, indexes, views, stored procedures, and triggers.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Practice Queries:</strong> Write SQL queries daily — practice is the only way to learn SQL.</li>
                        <li><strong>Master JOINs:</strong> Understanding different types of JOINs is crucial.</li>
                        <li><strong>Learn Normalization:</strong> Proper database design prevents data redundancy.</li>
                        <li><strong>Use MySQL Workbench:</strong> Visual tool for database design and management.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering MySQL, you can explore:</p>
                    <ul className='next-steps'>
                        <li>🍃 <strong>MongoDB:</strong> Learn NoSQL database for modern applications</li>
                        <li>📊 <strong>Data Analysis:</strong> Use SQL with Python for data science</li>
                        <li>⚙️ <strong>Backend Integration:</strong> Connect databases with Node.js/Django</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Mysql
