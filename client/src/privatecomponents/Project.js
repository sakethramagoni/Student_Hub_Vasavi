import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom"
import axios from 'axios'
import Header from '../headers/Header'
import { API_URL } from '../config'
import './Modules.css'

const Project = () => {
    const [search, setSearch] = useState("");
    const [studentprojects, setStudentprojects] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                const res = await axios.get(`${API_URL}/getstudentproject`, {
                    headers: { 'x-token': localStorage.getItem('token') }
                });
                
                if (search.trim()) {
                    const filtered = res.data.filter(profile =>
                        profile.clgid.toUpperCase().includes(search.toUpperCase()) ||
                        profile.projecttitle.toLowerCase().includes(search.toLowerCase()) ||
                        profile.category.toLowerCase().includes(search.toLowerCase()) ||
                        profile.name.toLowerCase().includes(search.toLowerCase())
                    );
                    setStudentprojects(filtered);
                } else {
                    setStudentprojects(res.data);
                }
                setLoading(false);
            } catch (err) {
                setError("Failed to load projects");
                setLoading(false);
            }
        };
        
        fetchProjects();
    }, [search])

    return (
        <div>
            <Header />
            <div className="module-wrapper">
                <div className="module-section">
                    {/* Module Header */}
                    <div className="module-header">
                        <div>
                            <h1>🔧 Student Projects</h1>
                            <p>Discover innovative projects from our students</p>
                        </div>
                    </div>

                    {/* Search */}
                    <div style={{ marginBottom: '2rem' }}>
                        <input
                            type="text"
                            placeholder="Search by name, college ID, project title, or category..."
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

                    {/* Projects Grid */}
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '2rem' }}>
                            <div className="loading-spinner" />
                            <p>Loading projects...</p>
                        </div>
                    ) : studentprojects.length > 0 ? (
                        <div className="items-grid">
                            {studentprojects.map((project, idx) => (
                                <div key={idx} className="item-card">
                                    <div style={{ marginBottom: '1rem' }}>
                                        <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem', minHeight: '2.5rem' }}>
                                            {project.projecttitle}
                                        </h3>
                                        <p style={{ color: 'var(--secondary)', fontWeight: '600', margin: '0.25rem 0' }}>
                                            👤 {project.name}
                                        </p>
                                        <p style={{ color: 'var(--gray)', fontSize: '0.9rem', margin: '0.25rem 0' }}>
                                            📧 {project.clgid}
                                        </p>
                                    </div>

                                    <div style={{
                                        backgroundColor: 'var(--lighter)',
                                        padding: '0.75rem',
                                        borderRadius: '8px',
                                        marginBottom: '1rem'
                                    }}>
                                        <span className="badge" style={{
                                            backgroundColor: 'rgba(79, 70, 229, 0.2)',
                                            color: 'var(--primary)',
                                            padding: '0.35rem 0.75rem',
                                            borderRadius: '15px',
                                            fontSize: '0.8rem',
                                            fontWeight: '600'
                                        }}>
                                            📁 {project.category}
                                        </span>
                                    </div>

                                    <div style={{
                                        fontSize: '0.85rem',
                                        color: 'var(--dark)',
                                        marginBottom: '1rem',
                                        lineHeight: '1.5',
                                        maxHeight: '80px',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis'
                                    }}>
                                        <p style={{ margin: 0 }}>📝 {project.projectdescription.substring(0, 120)}...</p>
                                    </div>

                                    {project.date && (
                                        <p style={{ fontSize: '0.8rem', color: 'var(--gray)', margin: '0.5rem 0' }}>
                                            📅 {project.date.slice(0, 10)}
                                        </p>
                                    )}

                                    <div style={{
                                        display: 'flex',
                                        gap: '0.5rem',
                                        marginBottom: '1rem',
                                        flexWrap: 'wrap'
                                    }}>
                                        {project.github && project.github !== "-" && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="badge"
                                                style={{
                                                    backgroundColor: 'rgba(79, 70, 229, 0.1)',
                                                    color: 'var(--primary)',
                                                    padding: '0.35rem 0.75rem',
                                                    borderRadius: '8px',
                                                    fontSize: '0.75rem',
                                                    textDecoration: 'none',
                                                    fontWeight: '600'
                                                }}
                                            >
                                                💻 GitHub
                                            </a>
                                        )}
                                        {project.video && project.video !== "-" && (
                                            <a
                                                href={project.video}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="badge"
                                                style={{
                                                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                                    color: 'var(--danger)',
                                                    padding: '0.35rem 0.75rem',
                                                    borderRadius: '8px',
                                                    fontSize: '0.75rem',
                                                    textDecoration: 'none',
                                                    fontWeight: '600'
                                                }}
                                            >
                                                🎥 Video
                                            </a>
                                        )}
                                        {project.website && project.website !== "-" && (
                                            <a
                                                href={project.website}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="badge"
                                                style={{
                                                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                                                    color: 'var(--success)',
                                                    padding: '0.35rem 0.75rem',
                                                    borderRadius: '8px',
                                                    fontSize: '0.75rem',
                                                    textDecoration: 'none',
                                                    fontWeight: '600'
                                                }}
                                            >
                                                🌐 Website
                                            </a>
                                        )}
                                    </div>

                                    <div style={{
                                        padding: '0.75rem',
                                        backgroundColor: 'rgba(79, 70, 229, 0.05)',
                                        borderLeft: '3px solid var(--primary)',
                                        borderRadius: '4px',
                                        fontSize: '0.8rem',
                                        color: 'var(--gray)'
                                    }}>
                                        ℹ️ <Link to="/contact" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600' }}>Contact Support</Link> to showcase your projects
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>📭 No projects found</p>
                            {search && <p style={{ fontSize: '0.9rem' }}>Try adjusting your search criteria</p>}
                            <p style={{ fontSize: '0.85rem', marginTop: '1rem', color: 'var(--gray)' }}>
                                📢 <Link to="/contact" style={{ color: 'var(--primary)' }}>Contact our support team</Link> to post your project
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Project
