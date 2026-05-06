import React, { useState, useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import axios from 'axios'
import Header from "../headers/Header"
import "./Dashboard.css"
import { API_URL } from '../config'

const Dashboard = () => {
    const [search, setSearch] = useState(null);
    const [data, setData] = useState([]);
    const [recommendedStudents, setRecommendedStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [feedbackMap, setFeedbackMap] = useState({});
    const [feedbackLoading, setFeedbackLoading] = useState({});

    useEffect(() => {
        const fetchProfiles = async () => {
            try {
                setLoading(true);
                const res = await axios.get(`${API_URL}/allprofiles`, {
                    headers: { 'x-token': localStorage.getItem('token') }
                });
                !search ? setData(res.data) : setData(res.data.filter(profile =>
                    profile.collegeId.includes(search.toUpperCase()) |
                    profile.email.toLowerCase().includes(search.toLowerCase()) |
                    profile.skill.toLowerCase().includes(search.toLowerCase()) |
                    profile.branch.includes(search.toUpperCase())
                ));
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        const fetchRecommendations = async () => {
            try {
                const res = await axios.get(`${API_URL}/recommendations/students`, {
                    headers: { 'x-token': localStorage.getItem('token') }
                });
                setRecommendedStudents(res.data);
            } catch (err) {
                console.error("Failed to fetch recommendations", err);
            }
        };

        fetchProfiles();
        if (!search) {
            fetchRecommendations();
            fetchFeedback();
        }
    }, [search]);

    // Load existing feedback state
    const fetchFeedback = async () => {
        try {
            const res = await axios.get(`${API_URL}/recommendations/feedback`, {
                headers: { 'x-token': localStorage.getItem('token') }
            });
            setFeedbackMap(res.data);
        } catch (err) {
            console.error('Failed to fetch feedback', err);
        }
    };

    // Handle thumbs up/down feedback
    const handleFeedback = async (recommendedUserId, feedback) => {
        setFeedbackLoading(prev => ({ ...prev, [recommendedUserId]: true }));
        try {
            await axios.post(`${API_URL}/recommendations/feedback`, {
                recommendedUserId,
                feedback
            }, {
                headers: { 'x-token': localStorage.getItem('token') }
            });
            setFeedbackMap(prev => ({ ...prev, [recommendedUserId]: feedback }));
        } catch (err) {
            console.error('Failed to submit feedback', err);
        } finally {
            setFeedbackLoading(prev => ({ ...prev, [recommendedUserId]: false }));
        }
    };


    if (!localStorage.getItem('token')) {
        return <Navigate to='/login' />
    }


    const searchHandler = e => {
        e.preventDefault();
        axios.get(`${API_URL}/allprofiles`, {
            headers: {
                'x-token': localStorage.getItem('token')
            }
        }).then(res =>
            !search ? console.log(res.data) : console.log(res.data.filter(profile => profile.collegeId === search | profile.email.toLowerCase() === search | profile.branch.toUpperCase() === search)))

    }


    return (
        <div className='dashboard-wrapper'>
            <Header />

            <section className="dashboard-section">
                <div className="dashboard-header">
                    <div className="header-content">
                        <h1>Student Network</h1>
                        <p>Connect with peers who share your interests and skills</p>
                    </div>
                </div>

                <div className="dashboard-search-box">
                    <form onSubmit={searchHandler} className="search-form">
                        <div className="search-input-wrapper">
                            <span className="search-icon">🔍</span>
                            <input 
                                className="search-input" 
                                type="text" 
                                onChange={(e) => setSearch(e.target.value)} 
                                placeholder="Search by college ID, email, skill, or branch..." 
                                aria-label="Search" 
                            />
                        </div>
                        <button className="btn-search" type="submit">Search</button>
                    </form>
                </div>

                {!search && recommendedStudents.length > 0 && (
                    <div className="recommendations-container">
                        <div className="section-header">
                            <h2 className="section-title">🎯 Recommended Peers</h2>
                            <p className="section-subtitle">Based on skills, projects, branch & experience</p>
                        </div>

                        {/* GAP 2: Cold-start profile completion banner */}
                        {recommendedStudents[0]?.isFallback && (
                            <div className="cold-start-banner">
                                <span className="banner-icon">💡</span>
                                <div className="banner-text">
                                    <strong>Complete your profile for better matches!</strong>
                                    <p>Add your skills, projects, and bio to get AI-powered recommendations instead of branch-based suggestions.</p>
                                </div>
                                <Link to="/myprofile" className="banner-btn">Update Profile</Link>
                            </div>
                        )}

                        <div className="profiles-grid">
                            {recommendedStudents.map((profile, index) => (
                                <div className='profile-card-wrapper' key={`rec-${index}`}>
                                    <div className="profile-card recommended">
                                        <div className="match-badge">
                                            <span className={`badge-value ${profile.matchPercentage >= 75 ? 'excellent' : profile.matchPercentage >= 60 ? 'good' : 'fair'}`}>
                                                {profile.matchPercentage || Math.round(profile.similarityScore * 100)}%
                                            </span>
                                            <span className="badge-label">Match</span>
                                        </div>

                                        <div className="card-header">
                                            <img
                                                className="profile-avatar"
                                                src="https://cdn.pixabay.com/photo/2016/03/23/22/26/user-1275780_960_720.png"
                                                alt="userPhoto"
                                            />
                                        </div>

                                        <div className="card-body">
                                            <h3 className="profile-name">{profile.fullname}</h3>
                                            <p className="profile-id">{profile.collegeId}</p>
                                            <p className="profile-branch">{profile.branch}</p>

                                            {profile.matchQuality && (
                                                <div className="match-quality-badge">
                                                    {profile.matchQuality}
                                                </div>
                                            )}

                                            {/* GAP 1: Explainable Match Reasons */}
                                            {profile.matchReasons && profile.matchReasons.length > 0 && (
                                                <div className="match-reasons">
                                                    <p className="reasons-title">Why this match:</p>
                                                    {profile.matchReasons.map((reason, idx) => (
                                                        <div key={idx} className={`reason-item reason-${reason.type}`}>
                                                            <span className="reason-icon">{reason.icon}</span>
                                                            <span className="reason-text">{reason.text}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="stats-row">
                                                <div className="stat-item">
                                                    <span className="stat-number">{profile.skillCount || 0}</span>
                                                    <span className="stat-label">Skills</span>
                                                </div>
                                                <div className="stat-item">
                                                    <span className="stat-number">{profile.projectCount || 0}</span>
                                                    <span className="stat-label">Projects</span>
                                                </div>
                                                <div className="stat-item">
                                                    <span className="stat-number">{profile.matchPercentage || Math.round(profile.similarityScore * 100)}%</span>
                                                    <span className="stat-label">Compat</span>
                                                </div>
                                            </div>

                                            {profile.skill && (
                                                <div className="skills-container">
                                                    {profile.skill.split(",").slice(0, 3).map((skill, idx) =>
                                                        <span key={idx} className="skill-tag">{skill.trim()}</span>
                                                    )}
                                                    {profile.skill.split(",").length > 3 && (
                                                        <span className="skill-tag more-tag">+{profile.skill.split(",").length - 3}</span>
                                                    )}
                                                </div>
                                            )}

                                            {/* GAP 3: Feedback Buttons */}
                                            <div className="feedback-row">
                                                <button
                                                    className={`feedback-btn feedback-up ${feedbackMap[profile._id] === 'positive' ? 'active' : ''}`}
                                                    onClick={() => handleFeedback(profile._id, 'positive')}
                                                    disabled={feedbackLoading[profile._id]}
                                                    title="Good recommendation"
                                                >
                                                    👍
                                                </button>
                                                <button
                                                    className={`feedback-btn feedback-down ${feedbackMap[profile._id] === 'negative' ? 'active' : ''}`}
                                                    onClick={() => handleFeedback(profile._id, 'negative')}
                                                    disabled={feedbackLoading[profile._id]}
                                                    title="Not relevant"
                                                >
                                                    👎
                                                </button>
                                            </div>

                                            <Link to={`/indprofile/${profile._id}`} className="btn-view-profile">
                                                View Profile
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="all-students-container">
                    <div className="section-header">
                        <h2 className="section-title">👥 All Students</h2>
                        <p className="section-subtitle">{data.length} students available</p>
                    </div>

                    {loading ? (
                        <div className="loading-state">
                            <div className="spinner"></div>
                            <p>Loading profiles...</p>
                        </div>
                    ) : data.length >= 1 ? (
                        <div className="profiles-grid">
                            {data.map((profile, index) =>
                                <div className='profile-card-wrapper' key={index}>
                                    <div className="profile-card">
                                        <div className="card-header">
                                            <img
                                                className="profile-avatar"
                                                src="https://cdn.pixabay.com/photo/2016/03/23/22/26/user-1275780_960_720.png"
                                                alt="userPhoto"
                                            />
                                        </div>

                                        <div className="card-body">
                                            <h3 className="profile-name">{profile.fullname}</h3>
                                            <p className="profile-id">{profile.collegeId}</p>
                                            <p className="profile-branch">{profile.branch}</p>
                                            <p className="profile-email">{profile.email}</p>

                                            {profile.skill && (
                                                <div className="skills-container">
                                                    {profile.skill.split(",").slice(0, 4).map((skill, idx) =>
                                                        <span key={idx} className="skill-tag">{skill.trim()}</span>
                                                    )}
                                                    {profile.skill.split(",").length > 4 && (
                                                        <span className="skill-tag more-tag">+{profile.skill.split(",").length - 4}</span>
                                                    )}
                                                </div>
                                            )}

                                            <Link to={`/indprofile/${profile._id}`} className="btn-view-profile">
                                                View Profile
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>No students found</p>
                        </div>
                    )}
                </div>

            </section>
        </div>
    )
}

export default Dashboard




