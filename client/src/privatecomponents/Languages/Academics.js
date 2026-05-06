import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Academics = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Academic Resources" courseEmoji="🎓" courseDuration="All Semesters" difficulty="All Levels">
                <div className='course-container'>
                    <h1>📚 Step 1: Access Academic Materials</h1>
                    <h3>Complete PDFs for Every Year & Subject</h3>
                    <p>Access comprehensive academic materials including textbooks, question banks, and study notes for every subject across all years.</p>
                    <a href="https://drive.google.com/drive/folders/1yM715W3-Zs6l60Sp-_f0E30TlpupQaJm?usp=sharing" target="_blank" rel="noreferrer" className="btn btn-primary">📁 Access Academic PDFs</a>
                    
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> This drive contains textbooks and question banks for every subject organized by year and semester.
                    </div>

                    <div className='note-box note-success'>
                        <strong>❤️ Special Thanks:</strong> Heartfelt thanks to the <strong>2017-2021 Batch</strong> for compiling and sharing these valuable resources! ♥
                    </div>

                    <h1>📖 How to Use These Resources</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📕 Textbooks</h4>
                            <p>Reference textbooks for each subject — great for deep understanding of concepts.</p>
                        </div>
                        <div className='resource-card'>
                            <h4>📝 Question Banks</h4>
                            <p>Previous year questions and practice sets for exam preparation.</p>
                        </div>
                        <div className='resource-card'>
                            <h4>📋 Study Notes</h4>
                            <p>Summarized notes for quick revision before exams.</p>
                        </div>
                    </div>

                    <h1>💡 Study Tips</h1>
                    <ul className='tips-list'>
                        <li><strong>Start Early:</strong> Don't wait until the last week — start preparing at least 2 weeks before exams.</li>
                        <li><strong>Practice Questions:</strong> Solve previous year questions to understand exam patterns.</li>
                        <li><strong>Make Notes:</strong> Create your own concise notes for quick revision.</li>
                        <li><strong>Group Study:</strong> Discuss tough topics with classmates for better understanding.</li>
                        <li><strong>Stay Consistent:</strong> Regular study beats last-minute cramming every time.</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Academics
