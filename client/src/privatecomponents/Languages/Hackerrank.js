import React from 'react'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Hackerrank = () => {
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="HackerRank" courseEmoji="💚" courseDuration="Ongoing" difficulty="Beginner to Advanced">
                <div className='course-container'>
                    <h1>🔧 Step 1: Create Your HackerRank Account</h1>
                    <h3>Account Setup Tutorial</h3>
                    <p>Follow this video to create your HackerRank account, complete your profile, and understand the platform.</p>
                    <a href="https://youtu.be/7-p8ec8hJmU" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Account Setup</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Watch the complete video to set up your profile properly.
                    </div>

                    <h1>🎬 Step 2: Learn Problem-Solving</h1>
                    <h3>Dev19's HackerRank Playlist</h3>
                    <p>Complete Dev19's HackerRank playlist to learn problem-solving approaches and techniques.</p>
                    <a href="https://youtube.com/playlist?list=PLBrvLDjykppdk4EtgaHrBAUzwkAN0sm3b" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch HackerRank Series</a>
                    <div className='note-box note-success'>
                        <strong>✓ Tip:</strong> Watch some videos and try to adopt the problem-solving approach rather than memorizing solutions.
                    </div>

                    <h1>📖 Practice by Domain</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>☕ Java</h4>
                            <p>Practice Java problems on HackerRank.</p>
                            <a href="https://www.hackerrank.com/domains/java" target="_blank" rel="noreferrer" className="btn btn-secondary">Practice Java</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🐍 Python</h4>
                            <p>Practice Python problems on HackerRank.</p>
                            <a href="https://www.hackerrank.com/domains/python" target="_blank" rel="noreferrer" className="btn btn-secondary">Practice Python</a>
                        </div>
                        <div className='resource-card'>
                            <h4>⚡ C++</h4>
                            <p>Practice C++ problems on HackerRank.</p>
                            <a href="https://www.hackerrank.com/domains/cpp" target="_blank" rel="noreferrer" className="btn btn-secondary">Practice C++</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🗄️ SQL</h4>
                            <p>Practice SQL problems on HackerRank.</p>
                            <a href="https://www.hackerrank.com/domains/sql" target="_blank" rel="noreferrer" className="btn btn-secondary">Practice SQL</a>
                        </div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Start Easy:</strong> Begin with easy problems and gradually increase difficulty.</li>
                        <li><strong>Earn Badges:</strong> Complete domain challenges to earn skill badges for your profile.</li>
                        <li><strong>Read Discussions:</strong> After solving, check discussions for better approaches.</li>
                        <li><strong>Get Certified:</strong> Take HackerRank skill certifications — they're valued by recruiters.</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Hackerrank
