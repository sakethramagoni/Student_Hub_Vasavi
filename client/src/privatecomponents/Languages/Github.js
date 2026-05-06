import React from 'react'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Github = () => {
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Git & GitHub" courseEmoji="🐙" courseDuration="2 weeks" difficulty="Beginner">
                <div className='course-container'>
                    <h1>🎬 Step 1: Introduction to Git & GitHub</h1>
                    <h3>Students Hub Channel (30min Video)</h3>
                    <p>Start with this beginner-friendly 30-minute introduction to Git and GitHub fundamentals.</p>
                    <a href="https://youtu.be/zqdTNigm0sY" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Git & GitHub Intro</a>
                    <div className='note-box note-info'>
                        <strong>📌 Must Watch:</strong> Complete this video if you are a beginner to Git and GitHub.
                    </div>

                    <h1>🔧 Step 2: Create Your GitHub Account</h1>
                    <h3>Setup Tutorial</h3>
                    <p>Follow this video to create your GitHub account and configure your profile.</p>
                    <a href="https://youtu.be/QUtk-Uuq9nE" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Account Setup</a>

                    <h1>📚 Step 3: Deep Dive into Git</h1>
                    <h3>Video Series 1: Telusko (1hr Video)</h3>
                    <p>Complete Telusko's comprehensive Git and GitHub tutorial for deeper understanding.</p>
                    <a href="https://youtu.be/WbwIoQYP6no" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Telusko Git</a>

                    <h3>Video Series 2: Kunal Kushwaha (1hr Video — Optional)</h3>
                    <p>Additional optional resource for advanced Git concepts and workflows.</p>
                    <a href="https://youtu.be/apGV9Kg7ics" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Kunal Git (Optional)</a>

                    <h1>📖 Step 4: Reference & Practice</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📘 Git Official Docs</h4>
                            <p>The official Git documentation and reference.</p>
                            <a href="https://git-scm.com/doc" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🐙 GitHub Docs</h4>
                            <p>Official GitHub documentation and guides.</p>
                            <a href="https://docs.github.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🎮 Learn Git Branching</h4>
                            <p>Interactive visual game for learning Git branching.</p>
                            <a href="https://learngitbranching.js.org/" target="_blank" rel="noreferrer" className="btn btn-secondary">Play & Learn</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1: Git Basics</h4><p>Init, add, commit, push, pull, clone, and basic branching.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 2: Advanced Git</h4><p>Merge, rebase, pull requests, conflicts, and collaboration workflows.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Commit Often:</strong> Make small, frequent commits with meaningful messages.</li>
                        <li><strong>Use Branches:</strong> Never work directly on main — create feature branches.</li>
                        <li><strong>Write Good READMEs:</strong> Every project needs a clear README.md file.</li>
                        <li><strong>Contribute to Open Source:</strong> Start contributing to open source projects on GitHub.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering Git & GitHub:</p>
                    <ul className='next-steps'>
                        <li>🔄 <strong>CI/CD:</strong> GitHub Actions for automated workflows</li>
                        <li>🐧 <strong>Linux:</strong> Command line and server management</li>
                        <li>☁️ <strong>Cloud Deployment:</strong> Deploy projects from GitHub to cloud</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Github
