import React from 'react'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Linkedin = () => {
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="LinkedIn" courseEmoji="💼" courseDuration="1 week" difficulty="Beginner">
                <div className='course-container'>
                    <h1>🔧 Step 1: Create Your LinkedIn Account</h1>
                    <h3>Account Setup Tutorial</h3>
                    <p>Follow this video to create your LinkedIn account and set up your professional profile.</p>
                    <a href="https://youtu.be/5KYfZQBI_NU" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Account Setup</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Watch the complete video to set up your profile properly.
                    </div>

                    <h1>🎬 Step 2: Build a Strong Profile</h1>
                    <h3>Apna College (1hr Video)</h3>
                    <p>Complete Apna College's comprehensive guide on how to build a strong LinkedIn profile that attracts recruiters.</p>
                    <a href="https://youtu.be/5plesRICYTI" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Profile Building Guide</a>
                    <div className='note-box note-success'>
                        <strong>✓ Important:</strong> Watch the complete video — a strong LinkedIn profile is crucial for placements and networking.
                    </div>

                    <h1>💡 LinkedIn Profile Tips</h1>
                    <ul className='tips-list'>
                        <li><strong>Professional Photo:</strong> Use a clear, professional headshot as your profile picture.</li>
                        <li><strong>Compelling Headline:</strong> Write a headline that showcases your skills and interests.</li>
                        <li><strong>Add Projects:</strong> Showcase your projects with descriptions and links.</li>
                        <li><strong>Get Endorsements:</strong> Ask peers and mentors to endorse your skills.</li>
                        <li><strong>Post Regularly:</strong> Share your learning journey, projects, and achievements.</li>
                        <li><strong>Network Actively:</strong> Connect with professionals, alumni, and recruiters in your field.</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Linkedin
