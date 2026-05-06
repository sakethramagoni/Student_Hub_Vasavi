import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Linux = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Linux" courseEmoji="🐧" courseDuration="4 weeks" difficulty="Beginner to Intermediate">
                <div className='course-container'>
                    <h1>🎬 Step 1: Learn Linux Fundamentals</h1>
                    <h3>Video Series: Sundeep Saradhi Kanthey's Linux Playlist</h3>
                    <p>Complete this comprehensive Linux playlist covering command line, file system, permissions, and system administration.</p>
                    <a href="https://youtube.com/playlist?list=PLLOxZwkBK52DRvS1wKjAHvbOwLmLDl1Io" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Linux Series</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Having a mentor and team to guide you makes learning Linux much easier and more effective.
                    </div>

                    <h1>📖 Step 2: Reference & Practice</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>🐧 Linux Journey</h4>
                            <p>Interactive Linux tutorials from beginner to advanced.</p>
                            <a href="https://linuxjourney.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Start Learning</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 Linux Command Reference</h4>
                            <p>Comprehensive Linux command cheat sheet.</p>
                            <a href="https://www.geeksforgeeks.org/linux-commands/" target="_blank" rel="noreferrer" className="btn btn-secondary">View Commands</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🎮 OverTheWire</h4>
                            <p>Learn Linux through fun wargames and challenges.</p>
                            <a href="https://overthewire.org/wargames/bandit/" target="_blank" rel="noreferrer" className="btn btn-secondary">Play & Learn</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1: Command Line Basics</h4><p>Navigation, file operations, permissions, and basic commands.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 2: Text Processing</h4><p>grep, sed, awk, pipes, and redirection.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3: System Administration</h4><p>Users, groups, processes, services, and package management.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 4: Shell Scripting</h4><p>Bash scripting, automation, and cron jobs.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Use Terminal Daily:</strong> The more you use the terminal, the faster you become.</li>
                        <li><strong>Learn man Pages:</strong> Use `man command` to read documentation for any command.</li>
                        <li><strong>Try a VM:</strong> Install Linux on VirtualBox for safe practice.</li>
                        <li><strong>Automate Tasks:</strong> Write bash scripts to automate repetitive tasks.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering Linux:</p>
                    <ul className='next-steps'>
                        <li>🐳 <strong>Docker:</strong> Containerization for application deployment</li>
                        <li>☁️ <strong>Cloud Computing:</strong> AWS, Azure, or GCP</li>
                        <li>🔄 <strong>DevOps:</strong> CI/CD pipelines and infrastructure management</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Linux
