import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Databases = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Databases" courseEmoji="🗃️" courseDuration="6 weeks" difficulty="Beginner to Intermediate">
                <div className='course-container'>
                    <h1>🎯 Choose Your Database Path</h1>
                    <p>Databases are essential for every developer. Choose based on your tech stack and explore the modules below.</p>

                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🗄️ MySQL</h4>
                            <p>The most popular relational database. Essential for backend development.</p>
                            <a href="/mysql" className="btn btn-secondary">Learn MySQL →</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🍃 MongoDB</h4>
                            <p>NoSQL document database. Popular with Node.js and MERN stack.</p>
                            <a href="/mongodb" className="btn btn-secondary">Learn MongoDB →</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📊 MS SQL Server</h4>
                            <p>Microsoft's relational database. Used in enterprise applications.</p>
                            <a href="/mssql" className="btn btn-secondary">Learn MSSQL →</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🔥 Firebase</h4>
                            <p>Google's real-time database. Great for quick prototyping and mobile apps.</p>
                            <a href="/firebase" className="btn btn-secondary">Learn Firebase →</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Order</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Step 1: MySQL (Start Here)</h4><p>Learn SQL fundamentals — every developer needs SQL skills.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Step 2: MongoDB</h4><p>Learn NoSQL for modern web apps, especially if using MERN stack.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Step 3: Firebase (Optional)</h4><p>Learn Firebase for real-time apps and quick prototyping.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Step 4: MSSQL (Optional)</h4><p>Learn if targeting enterprise/corporate development roles.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Start with SQL:</strong> SQL is universal — learn it first regardless of your stack.</li>
                        <li><strong>Understand Trade-offs:</strong> Know when to use SQL vs NoSQL databases.</li>
                        <li><strong>Practice Queries:</strong> Write queries daily to build SQL fluency.</li>
                        <li><strong>Learn ORMs:</strong> Mongoose for MongoDB, Sequelize for SQL with Node.js.</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Databases
