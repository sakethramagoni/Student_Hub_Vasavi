import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Header from '../headers/Header'
import { API_URL } from '../config'
import './Modules.css'

const Teachers = () => {
    const [teachersData, setTeachersData] = useState([])
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTeachers = async () => {
            try {
                setLoading(true);
                const res = await axios.get(`${API_URL}/getAllTeachers`, {
                    headers: { 'x-token': localStorage.getItem('token') }
                });
                
                if (search.trim()) {
                    const filtered = res.data.filter(profile =>
                        profile.teacherName.toLowerCase().includes(search.toLowerCase()) ||
                        profile.teacherDepartment.toUpperCase().includes(search.toUpperCase()) ||
                        profile.teacherRole.toLowerCase().includes(search.toLowerCase()) ||
                        profile.teachersub.toLowerCase().includes(search.toLowerCase())
                    );
                    setTeachersData(filtered);
                } else {
                    setTeachersData(res.data);
                }
                setLoading(false);
            } catch (err) {
                setError("Failed to load teachers");
                setLoading(false);
            }
        };
        
        fetchTeachers();
    }, [search])

    return (
        <div>
            <Header />
            <div className="module-wrapper">
                <div className="module-section">
                    {/* Module Header */}
                    <div className="module-header">
                        <div>
                            <h1>👨‍🏫 Teacher's Hub</h1>
                            <p>Connect with faculty and academic staff</p>
                        </div>
                    </div>

                    {/* Search */}
                    <div style={{ marginBottom: '2rem' }}>
                        <input
                            type="text"
                            placeholder="Search by name, department, role, or subject..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="search-input"
                            style={{
                                width: '100%',
                                padding: '1rem',
                                border: '2px solid var(--border)',
                                borderRadius: '10px',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    {error && <div className="error-message">⚠️ {error}</div>}

                    {/* Teachers Grid */}
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '2rem' }}>
                            <div className="loading-spinner" />
                            <p>Loading teachers...</p>
                        </div>
                    ) : teachersData.length > 0 ? (
                        <div className="items-grid">
                            {teachersData.map((teacher, idx) => (
                                <div key={idx} className="item-card">
                                    <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                                        <img
                                            src="https://cdn.pixabay.com/photo/2016/03/23/22/26/user-1275780_960_720.png"
                                            alt={teacher.teacherName}
                                            style={{
                                                width: '80px',
                                                height: '80px',
                                                borderRadius: '50%',
                                                border: '3px solid var(--primary)',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </div>

                                    <h3 style={{ marginBottom: '0.5rem' }}>
                                        {teacher.teacherName}
                                    </h3>

                                    <div style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--gray)' }}>
                                        <p style={{ margin: '0.25rem 0', fontWeight: '600', color: 'var(--primary)' }}>
                                            🏢 {teacher.teacherDepartment}
                                        </p>
                                        <p style={{ margin: '0.25rem 0' }}>💼 {teacher.teacherRole}</p>
                                        <p style={{ margin: '0.25rem 0' }}>🎓 {teacher.teacherqualification}</p>
                                    </div>

                                    {teacher.teachersub && (
                                        <div style={{
                                            backgroundColor: 'var(--lighter)',
                                            padding: '0.75rem',
                                            borderRadius: '8px',
                                            marginBottom: '1rem'
                                        }}>
                                            <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', fontWeight: '600', color: 'var(--dark)' }}>
                                                📚 Teaching:
                                            </p>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                                {teacher.teachersub.split(",").slice(0, 3).map((subject, i) => (
                                                    <span key={i} className="badge" style={{
                                                        backgroundColor: 'rgba(79, 70, 229, 0.1)',
                                                        color: 'var(--primary)',
                                                        fontSize: '0.75rem',
                                                        padding: '0.25rem 0.75rem',
                                                        borderRadius: '12px'
                                                    }}>
                                                        {subject.trim()}
                                                    </span>
                                                ))}
                                                {teacher.teachersub.split(",").length > 3 && (
                                                    <span className="badge" style={{
                                                        backgroundColor: 'rgba(79, 70, 229, 0.1)',
                                                        color: 'var(--primary)',
                                                        fontSize: '0.75rem',
                                                        padding: '0.25rem 0.75rem',
                                                        borderRadius: '12px',
                                                        fontWeight: '600'
                                                    }}>
                                                        +{teacher.teachersub.split(",").length - 3}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    <div style={{ fontSize: '0.85rem', marginBottom: '1rem', lineHeight: '1.6' }}>
                                        <p style={{ margin: '0.25rem 0' }}>📧 {teacher.teacheremail}</p>
                                        <p style={{ margin: '0.25rem 0' }}>📱 {teacher.teachermob}</p>
                                    </div>

                                    <a
                                        href={`mailto:${teacher.teacheremail}`}
                                        className="action-button"
                                        style={{ display: 'block', textAlign: 'center' }}
                                    >
                                        Send Email
                                    </a>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>📭 No teachers found</p>
                            {search && <p style={{ fontSize: '0.9rem' }}>Try adjusting your search criteria</p>}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Teachers
