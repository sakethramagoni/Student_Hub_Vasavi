import React, { useState, useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import axios from 'axios'
import Header from "../headers/Header"
import { API_URL } from '../config'
import './Modules.css'

const Alumini = () => {
    const [search, setSearch] = useState("");
    const [data, setData] = useState([]);
    const [recommendedAlumni, setRecommendedAlumni] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfiles = async () => {
            try {
                setLoading(true);
                const res = await axios.get(`${API_URL}/allaluminis`, { 
                    headers: { 'x-token': localStorage.getItem('token') } 
                });
                
                if (search.trim()) {
                    const filtered = res.data.filter(profile =>
                        profile.collegeId.toUpperCase().includes(search.toUpperCase()) ||
                        profile.skill.toLowerCase().includes(search.toLowerCase()) ||
                        profile.job.toLowerCase().includes(search.toLowerCase()) ||
                        profile.currentcompany.toLowerCase().includes(search.toLowerCase()) ||
                        profile.currentjoblocation.toLowerCase().includes(search.toLowerCase()) ||
                        profile.branch.toUpperCase().includes(search.toUpperCase()) ||
                        profile.fullname.toLowerCase().includes(search.toLowerCase())
                    );
                    setData(filtered);
                } else {
                    setData(res.data);
                }
                setLoading(false);
            } catch (err) {
                setError("Failed to load alumni profiles");
                setLoading(false);
            }
        };

        const fetchRecommendations = async () => {
            if (!search.trim()) {
                try {
                    const res = await axios.get(`${API_URL}/recommendations/alumni`, {
                        headers: { 'x-token': localStorage.getItem('token') }
                    });
                    setRecommendedAlumni(res.data);
                } catch (err) {
                    console.error("Failed to fetch recommendations");
                }
            }
        };

        fetchProfiles();
        fetchRecommendations();
    }, [search])

    if (!localStorage.getItem('token')) {
        return <Navigate to='/login' />
    }

    const handleSearch = (value) => {
        setSearch(value);
    };

    return (
        <div>
            <Header />
            <div className="module-wrapper">
                <div className="module-section">
                    {/* Search Header */}
                    <div className="module-header">
                        <div>
                            <h1>🎓 Alumni Network</h1>
                            <p>Connect with our successful alumni and explore career paths</p>
                        </div>
                    </div>

                    {/* Search Box */}
                    <div style={{ marginBottom: '2rem' }}>
                        <input
                            type="text"
                            placeholder="Search by name, college ID, company, skill, or location..."
                            value={search}
                            onChange={(e) => handleSearch(e.target.value)}
                            className="search-input"
                            style={{
                                width: '100%',
                                padding: '1rem',
                                border: '2px solid var(--border)',
                                borderRadius: '10px',
                                fontSize: '1rem',
                                transition: 'all 0.3s ease'
                            }}
                        />
                    </div>

                    {error && <div className="error-message">⚠️ {error}</div>}

                    {/* Recommended Alumni */}
                    {!search && recommendedAlumni.length > 0 && (
                        <div style={{ marginBottom: '3rem' }}>
                            <h2 style={{ color: 'var(--dark)', marginBottom: '1.5rem' }}>🌟 Recommended Alumni</h2>
                            <div className="items-grid">
                                {recommendedAlumni.slice(0, 6).map((profile, idx) => (
                                    <div key={idx} className="item-card">
                                        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                                            <img
                                                src="https://cdn.pixabay.com/photo/2016/03/23/22/26/user-1275780_960_720.png"
                                                alt={profile.fullname}
                                                style={{
                                                    width: '80px',
                                                    height: '80px',
                                                    borderRadius: '50%',
                                                    border: '3px solid var(--primary)',
                                                    objectFit: 'cover'
                                                }}
                                            />
                                        </div>
                                        <h3 style={{ marginBottom: '0.5rem' }}>{profile.fullname}</h3>
                                        <p style={{ color: 'var(--gray)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                                            {profile.collegeId} • {profile.branch}
                                        </p>
                                        {profile.job && <p style={{ fontSize: '0.85rem', margin: '0.25rem 0' }}>💼 {profile.job}</p>}
                                        {profile.currentcompany && <p style={{ fontSize: '0.85rem', margin: '0.25rem 0' }}>🏢 {profile.currentcompany}</p>}
                                        
                                        {/* Match Badge */}
                                        <div style={{
                                            backgroundColor: 'var(--lighter)',
                                            padding: '0.5rem',
                                            borderRadius: '8px',
                                            marginTop: '0.75rem',
                                            marginBottom: '0.75rem',
                                            fontSize: '0.85rem',
                                            fontWeight: '600',
                                            color: 'var(--primary)'
                                        }}>
                                            ⭐ {Math.round(profile.similarityScore * 100)}% Match
                                        </div>

                                        <Link to={`/indprofilee2/${profile._id}`} className="action-button">View Profile</Link>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* All Alumni */}
                    <div>
                        <h2 style={{ color: 'var(--dark)', marginBottom: '1.5rem' }}>
                            {search ? `Search Results (${data.length})` : 'All Alumni'}
                        </h2>
                        
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '2rem' }}>
                                <div className="loading-spinner" />
                                <p>Loading profiles...</p>
                            </div>
                        ) : data.length > 0 ? (
                            <div className="items-grid">
                                {data.map((profile, idx) => (
                                    <div key={idx} className="item-card">
                                        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                                            <img
                                                src="https://cdn.pixabay.com/photo/2016/03/23/22/26/user-1275780_960_720.png"
                                                alt={profile.fullname}
                                                style={{
                                                    width: '80px',
                                                    height: '80px',
                                                    borderRadius: '50%',
                                                    border: '3px solid var(--secondary)',
                                                    objectFit: 'cover'
                                                }}
                                            />
                                        </div>
                                        <h3 style={{ marginBottom: '0.5rem' }}>{profile.fullname}</h3>
                                        <p style={{ color: 'var(--gray)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                                            📧 {profile.collegeId}
                                        </p>
                                        <p style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                                            🎓 {profile.branch}
                                        </p>
                                        
                                        {profile.pg && <p style={{ fontSize: '0.85rem', margin: '0.25rem 0' }}>📚 {profile.pg}</p>}
                                        {profile.job && <p style={{ fontSize: '0.85rem', margin: '0.25rem 0' }}>💼 {profile.job}</p>}
                                        {profile.currentcompany && <p style={{ fontSize: '0.85rem', margin: '0.25rem 0' }}>🏢 {profile.currentcompany}</p>}
                                        {profile.currentjoblocation && <p style={{ fontSize: '0.85rem', margin: '0.25rem 0' }}>📍 {profile.currentjoblocation}</p>}

                                        {/* Skills */}
                                        {profile.skill && (
                                            <div style={{ marginTop: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                                {profile.skill.split(",").slice(0, 2).map((skill, i) => (
                                                    <span key={i} className="badge" style={{
                                                        backgroundColor: 'rgba(79, 70, 229, 0.1)',
                                                        color: 'var(--primary)',
                                                        fontSize: '0.75rem',
                                                        padding: '0.25rem 0.75rem',
                                                        borderRadius: '12px'
                                                    }}>
                                                        {skill.trim()}
                                                    </span>
                                                ))}
                                                {profile.skill.split(",").length > 2 && (
                                                    <span className="badge" style={{
                                                        backgroundColor: 'rgba(79, 70, 229, 0.1)',
                                                        color: 'var(--primary)',
                                                        fontSize: '0.75rem',
                                                        padding: '0.25rem 0.75rem',
                                                        borderRadius: '12px',
                                                        fontWeight: '600'
                                                    }}>
                                                        +{profile.skill.split(",").length - 2}
                                                    </span>
                                                )}
                                            </div>
                                        )}

                                        <Link to={`/indprofilee2/${profile._id}`} className="action-button" style={{ marginTop: '0.75rem' }}>
                                            View Profile
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <p>📭 No alumni found</p>
                                {search && <p style={{ fontSize: '0.9rem' }}>Try adjusting your search criteria</p>}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Alumini

