import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Numpy = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="NumPy" courseEmoji="🔢" courseDuration="2 weeks" difficulty="Beginner to Intermediate">
                <div className='course-container'>
                    <div className='note-box note-info'>
                        <strong>📌 Prerequisite:</strong> Make sure you have a basic understanding of Python before learning NumPy.
                    </div>

                    <h1>🎬 Step 1: Learn NumPy Fundamentals</h1>
                    <h3>Video Series 1: Sundeep Saradhi Kanthey (Telugu — 2hr Video)</h3>
                    <p>Complete this comprehensive 2-hour NumPy tutorial covering arrays, operations, and mathematical functions.</p>
                    <a href="https://youtu.be/p2k_9I4VGYs" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch NumPy Tutorial (Telugu)</a>

                    <h3>Video Series 2: Krish Naik (English — 2 Videos)</h3>
                    <p>Reinforce your NumPy knowledge with Krish Naik's detailed English tutorials.</p>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📹 NumPy Part 1</h4>
                            <p>Arrays, indexing, slicing, and basic operations.</p>
                            <a href="https://youtu.be/vh525RjO6C0" target="_blank" rel="noreferrer" className="btn btn-secondary">Watch Part 1</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📹 NumPy Part 2</h4>
                            <p>Advanced operations, broadcasting, and mathematical functions.</p>
                            <a href="https://youtu.be/OISfc1it7lc" target="_blank" rel="noreferrer" className="btn btn-secondary">Watch Part 2</a>
                        </div>
                    </div>

                    <h1>📖 Step 2: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🔢 Official NumPy Docs</h4>
                            <p>Complete NumPy API reference and user guide.</p>
                            <a href="https://numpy.org/doc/stable/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🌐 W3Schools NumPy</h4>
                            <p>Interactive NumPy tutorials with examples.</p>
                            <a href="https://www.w3schools.com/python/numpy/" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1: NumPy Basics</h4><p>Arrays, indexing, slicing, reshaping, and basic math operations.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 2: Advanced NumPy</h4><p>Broadcasting, linear algebra, random numbers, and statistical functions.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Think Vectorized:</strong> Avoid loops — use NumPy vectorized operations for speed.</li>
                        <li><strong>Master Broadcasting:</strong> Understand broadcasting rules for efficient array operations.</li>
                        <li><strong>Practice with Data:</strong> Use NumPy to manipulate real datasets from Kaggle.</li>
                        <li><strong>Learn Linear Algebra:</strong> NumPy is the foundation for ML math operations.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering NumPy, continue with:</p>
                    <ul className='next-steps'>
                        <li>🐼 <strong>Pandas:</strong> Data manipulation and analysis</li>
                        <li>📊 <strong>Matplotlib:</strong> Data visualization</li>
                        <li>🤖 <strong>Machine Learning:</strong> ML with scikit-learn</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Numpy
