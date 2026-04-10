import React, { useState, useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Header from '../headers/Header';
import { API_URL } from '../config'
import './Indprofile.css'

const Indprofile = () => {
    const { id } = useParams()
    const [message, setMessage] = useState("");
    const [messageSender, setMessageSender] = useState("");
    const [iprofile, setIprofile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [messageSent, setMessageSent] = useState(false)


    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                const token = localStorage.getItem('token')
                
                const [profileRes, userRes] = await Promise.all([
                    axios.get(`${API_URL}/indprofilee/${id}`, { headers: { 'x-token': token } }),
                    axios.get(`${API_URL}/myprofile`, { headers: { 'x-token': token } })
                ])
                
                setIprofile(profileRes.data)
                setMessageSender(userRes.data.email)
                setLoading(false)
            } catch (err) {
                setError("Failed to load profile")
                setLoading(false)
            }
        }
        fetchData()
    }, [id])

    const submitHandler = async (e) => {
        e.preventDefault()
        
        if (!message.trim()) {
            setError("Please enter a message")
            return
        }

        try {
            const review = {
                messageSender,
                messageReceiver: id,
                message,
            }
            const res = await axios.post(`${API_URL}/addreview`, review, {
                headers: { 'x-token': localStorage.getItem('token') }
            })
            setMessageSent(true)
            setMessage("")
            setTimeout(() => setMessageSent(false), 3000)
        } catch (err) {
            setError("Failed to send message")
        }
    }

    if (!localStorage.getItem('token')) {
        return <Navigate to='/login' />
    }

    if (loading) {
        return (
            <div>
                <Header />
                <div className="indprofile-wrapper">
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <div className="loading-spinner"></div>
                        <p>Loading profile...</p>
                    </div>
                </div>
            </div>
        )
    }

    if (error || !iprofile) {
        return (
            <div>
                <Header />
                <div className="indprofile-wrapper">
                    <div className="error-box">
                        <p>❌ {error || "Profile not found"}</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div>
            <Header />
            <div className="indprofile-wrapper">
                <div className="indprofile-section">
                    {/* Error/Success Messages */}
                    {error && <div className="error-message">⚠️ {error}</div>}
                    {messageSent && <div className="success-message">✅ Message sent successfully!</div>}

                    {/* Profile Header Card */}
                    <div className="profile-header-card">
                        <div className="profile-avatar-container">
                            <img
                                className="profile-avatar-lg"
                                src="https://cdn.pixabay.com/photo/2016/03/23/22/26/user-1275780_960_720.png"
                                alt={iprofile.fullname}
                            />
                        </div>

                        <h1 className="profile-fullname">{iprofile.fullname}</h1>
                        <div className="profile-meta">
                            <p className="profile-college-id">📚 ID: {iprofile.collegeId}</p>
                            <p className="profile-branch">🎓 {iprofile.branch}</p>
                            <p className="profile-email">📧 {iprofile.email}</p>
                            <p className="profile-mobile">📱 {iprofile.mobile}</p>
                        </div>

                        {/* Social Links */}
                        <div className="social-links-section">
                            {iprofile.github && iprofile.github !== "-" && (
                                <a href={iprofile.github} target="_blank" rel="noreferrer" className="social-link">
                                    💻 GitHub
                                </a>
                            )}
                            {iprofile.linkedin && iprofile.linkedin !== "-" && (
                                <a href={iprofile.linkedin} target="_blank" rel="noreferrer" className="social-link">
                                    🔗 LinkedIn
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Skills Section */}
                    <div className="profile-section-card">
                        <div className="section-header">
                            <h2>🎯 Skills</h2>
                        </div>
                        {iprofile.skill ? (
                            <div className="skills-list">
                                {iprofile.skill.split(",").map((skill, index) => (
                                    <span key={index} className="skill-badge">
                                        {skill.trim()}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p className="empty-state">No skills added yet</p>
                        )}
                    </div>

                    {/* Projects Section */}
                    <div className="profile-section-card">
                        <div className="section-header">
                            <h2>💼 Projects</h2>
                        </div>
                        {iprofile.project ? (
                            <div className="section-content">
                                {iprofile.project}
                            </div>
                        ) : (
                            <p className="empty-state">No projects added yet</p>
                        )}
                    </div>

                    {/* Bio Section */}
                    <div className="profile-section-card">
                        <div className="section-header">
                            <h2>📝 Bio</h2>
                        </div>
                        {iprofile.description ? (
                            <div className="section-content">
                                {iprofile.description}
                            </div>
                        ) : (
                            <p className="empty-state">No bio added yet</p>
                        )}
                    </div>

                    {/* Message Section */}
                    {(!iprofile.msg || iprofile.msg === "allow") && (
                        <div className="profile-section-card message-section">
                            <div className="section-header">
                                <h2>💬 Send Message</h2>
                            </div>
                            <form onSubmit={submitHandler} className="edit-form">
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Write your message here..."
                                    rows="4"
                                    className="message-textarea"
                                />
                                <div className="form-buttons">
                                    <button type="submit" className="btn-submit">
                                        Send Message
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {iprofile.msg === "block" && (
                        <div className="profile-section-card blocked-message">
                            <p>🚫 This user has disabled messages</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Indprofile
