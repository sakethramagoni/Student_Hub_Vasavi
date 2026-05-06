import React from 'react'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Codechef2 = () => {
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="CodeChef" courseEmoji="👨‍🍳" courseDuration="Ongoing" difficulty="Beginner to Advanced">
                <div className='course-container'>
                    <h1>🔧 Step 1: Account Setup</h1>
                    <h3>Create a CodeChef Account</h3>
                    <p>Register on CodeChef, complete your profile, and connect your GitHub/LinkedIn for recruiter visibility.</p>
                    <a href="https://youtu.be/j_pettI1ZG4" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Setup Tutorial</a>

                    <h1>🎬 Step 2: Starter Problems</h1>
                    <h3>Solve Introductory C Problems</h3>
                    <p>Implement basic problems to gain confidence with the CodeChef environment and common challenge patterns. Practice active problem-solving.</p>
                    <a href="https://youtu.be/ko9mlnrjYXQ" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Problem-Solving Tutorial</a>

                    <h1>📚 Step 3: Guided Practice</h1>
                    <h3>CodeDrifter's CodeChef Playlist</h3>
                    <p>Follow the full playlist to learn heuristics, optimization, and debugging workflow. Then attempt harder problems with timer discipline.</p>
                    <a href="https://youtube.com/playlist?list=PL1CQD1oJKp3MheGCTOvSxGsYDLSDsfqDD" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch CodeDrifter Playlist</a>

                    <h1>📖 Step 4: Practice Platforms</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>👨‍🍳 CodeChef</h4>
                            <p>Compete in monthly long challenges and cook-offs.</p>
                            <a href="https://www.codechef.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Visit CodeChef</a>
                        </div>
                        <div className='resource-card'>
                            <h4>⚡ LeetCode</h4>
                            <p>Practice DSA problems for interview preparation.</p>
                            <a href="https://leetcode.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Visit LeetCode</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🏆 Codeforces</h4>
                            <p>Participate in rated competitive programming contests.</p>
                            <a href="https://codeforces.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Visit Codeforces</a>
                        </div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Consistency:</strong> Solve at least 1-2 problems daily on CodeChef.</li>
                        <li><strong>Time Yourself:</strong> Practice with time constraints to simulate contest conditions.</li>
                        <li><strong>Read Editorials:</strong> After contests, read editorials to learn optimal solutions.</li>
                        <li><strong>Learn from Others:</strong> Study top-rated coders' solutions and techniques.</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Codechef2