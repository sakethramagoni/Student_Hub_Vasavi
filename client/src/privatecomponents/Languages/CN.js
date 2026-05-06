import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const CN = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Computer Networks" courseEmoji="🌐" courseDuration="8 weeks" difficulty="Intermediate">
                <div className='course-container'>
                    <h1>🎬 Step 1: Foundational Knowledge</h1>
                    <h3>Video Series 1: Neso Academy's CN Playlist</h3>
                    <p>Begin with the fundamentals — OSI/TCP-IP model, switching, routing, and subnetting. Take notes and verify comprehension before advancing.</p>
                    <a href="https://youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Neso Academy CN</a>

                    <h1>📚 Step 2: Applied Learning</h1>
                    <h3>Video Series 2: Gate Smasher's CN Playlist</h3>
                    <p>Reinforce conceptual knowledge with structured practice and example problems. Follow the playlist in sequence.</p>
                    <a href="https://youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Gate Smasher CN</a>

                    <h1>📖 Step 3: Reference & Practice</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📚 GeeksforGeeks CN</h4>
                            <p>Comprehensive CN concepts, protocols, and interview questions.</p>
                            <a href="https://www.geeksforgeeks.org/computer-network-tutorials/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🌐 Cisco Networking</h4>
                            <p>Free networking courses from Cisco Networking Academy.</p>
                            <a href="https://www.netacad.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Free Courses</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: Network Models</h4><p>OSI model, TCP/IP model, and protocol layers.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: Data Link & Network Layer</h4><p>MAC addressing, switching, IP addressing, and subnetting.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-6: Transport & Application Layer</h4><p>TCP, UDP, DNS, HTTP, and socket programming.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 7-8: Advanced Topics</h4><p>Routing algorithms, network security, and wireless networks.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Master Subnetting:</strong> Practice IP subnetting — it's asked in every networking interview.</li>
                        <li><strong>Use Wireshark:</strong> Analyze network packets with Wireshark for hands-on learning.</li>
                        <li><strong>Solve Numericals:</strong> Practice numerical problems on subnetting and routing.</li>
                        <li><strong>Understand Protocols:</strong> Know how HTTP, TCP, DNS, and DHCP work in detail.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering Computer Networks:</p>
                    <ul className='next-steps'>
                        <li>🔐 <strong>Cybersecurity:</strong> Network security and ethical hacking</li>
                        <li>☁️ <strong>Cloud Computing:</strong> AWS, Azure networking services</li>
                        <li>🖥️ <strong>Operating Systems:</strong> Deeper understanding of system internals</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default CN