import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Pandas = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Pandas" courseEmoji="🐼" courseDuration="2 weeks" difficulty="Beginner to Intermediate">
                <div className='course-container'>
                    <div className='note-box note-info'>
                        <strong>📌 Prerequisite:</strong> Make sure you have a basic understanding of Python and NumPy before learning Pandas.
                    </div>

                    <h1>🎬 Step 1: Learn Pandas Fundamentals</h1>
                    <h3>Video Series 1: Sundeep Saradhi Kanthey (Telugu — 2hr Video)</h3>
                    <p>Complete this comprehensive 2-hour Pandas tutorial covering DataFrames, Series, and data manipulation.</p>
                    <a href="https://youtu.be/brgzTJwHIKI" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Pandas Tutorial (Telugu)</a>

                    <h3>Video Series 2: Krish Naik (English — 3 Videos)</h3>
                    <p>Reinforce your Pandas knowledge with Krish Naik's detailed English tutorials.</p>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📹 Pandas Part 1</h4>
                            <p>DataFrames, Series, indexing, and basic operations.</p>
                            <a href="https://youtu.be/QUClKFFn1Vk" target="_blank" rel="noreferrer" className="btn btn-secondary">Watch Part 1</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📹 Pandas Part 2</h4>
                            <p>Data cleaning, handling missing values, and merging.</p>
                            <a href="https://youtu.be/tW1BWtQRZ2M" target="_blank" rel="noreferrer" className="btn btn-secondary">Watch Part 2</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📹 Pandas Part 3</h4>
                            <p>Groupby, aggregation, pivot tables, and advanced operations.</p>
                            <a href="https://youtu.be/BN0nnnadFl0" target="_blank" rel="noreferrer" className="btn btn-secondary">Watch Part 3</a>
                        </div>
                    </div>

                    <h1>📖 Step 2: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🐼 Official Pandas Docs</h4>
                            <p>Complete Pandas API reference and user guide.</p>
                            <a href="https://pandas.pydata.org/docs/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🌐 W3Schools Pandas</h4>
                            <p>Interactive Pandas tutorials with examples.</p>
                            <a href="https://www.w3schools.com/python/pandas/" target="_blank" rel="noreferrer" className="btn btn-secondary">Learn</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1: Pandas Basics</h4><p>Series, DataFrames, indexing, selecting, filtering, and sorting.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 2: Data Manipulation</h4><p>Groupby, merging, joining, pivot tables, and real dataset analysis.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Use Real Data:</strong> Practice with CSV files from Kaggle for realistic experience.</li>
                        <li><strong>Master Selection:</strong> Learn iloc, loc, and boolean indexing thoroughly.</li>
                        <li><strong>Handle Missing Data:</strong> Learn fillna(), dropna(), and interpolation techniques.</li>
                        <li><strong>Chain Operations:</strong> Use method chaining for clean, readable data transformations.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering Pandas, continue with:</p>
                    <ul className='next-steps'>
                        <li>📊 <strong>Matplotlib/Seaborn:</strong> Data visualization</li>
                        <li>🤖 <strong>Machine Learning:</strong> ML with scikit-learn</li>
                        <li>🗄️ <strong>SQL:</strong> Database queries with MySQL</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Pandas
