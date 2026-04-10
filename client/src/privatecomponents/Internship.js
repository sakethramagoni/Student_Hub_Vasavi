
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Header from '../headers/Header'
import { API_URL } from '../config'
import './Modules.css'

const Internship = () => {

    const [allinternships, setAllinternships] = useState([])
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchInternships = async () => {
            try {
                setLoading(true);
                const res = await axios.get(`${API_URL}/getinternship`, { 
                    headers: { 'x-token': localStorage.getItem('token') } 
                });
                
                if (search.trim()) {
                    const filtered = res.data.filter(item =>
                        item.compName.toLowerCase().includes(search.toLowerCase()) ||
                        item.role.toLowerCase().includes(search.toLowerCase()) ||
                        item.requirements.toLowerCase().includes(search.toLowerCase())
                    );
                    setAllinternships(filtered);
                } else {
                    setAllinternships(res.data);
                }
                setLoading(false);
            } catch (err) {
                setError("Failed to load internships");
                setLoading(false);
            }
        };
        
        fetchInternships();
    }, [search])

    return (
        <div>
            <Header />
            <div className="module-wrapper">
                <div className="module-section">
                    {/* Module Header */}
                    <div className="module-header">
                        <div>
                            <h1>💼 Internship Opportunities</h1>
                            <p>Explore internship programs from leading companies</p>
                        </div>
                    </div>

                    {/* Search */}
                    <div style={{ marginBottom: '2rem' }}>
                        <input
                            type="text"
                            placeholder="Search by company, role, or skills..."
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

                    {/* Listings */}
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '2rem' }}>
                            <div className="loading-spinner" />
                            <p>Loading internships...</p>
                        </div>
                    ) : allinternships.length > 0 ? (
                        <div className="items-grid">
                            {allinternships.map((item, idx) => (
                                <div key={idx} className="item-card">
                                    <div style={{ marginBottom: '1rem' }}>
                                        <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>
                                            {item.compName}
                                        </h3>
                                        <p style={{ color: 'var(--secondary)', fontWeight: '600', margin: 0 }}>
                                            💼 {item.role}
                                        </p>
                                    </div>

                                    <div style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--gray)' }}>
                                        <p style={{ margin: '0.5rem 0' }}><b>📝 About:</b> {item.description}</p>
                                        <p style={{ margin: '0.5rem 0' }}><b>📌 Requirements:</b> {item.requirements}</p>
                                    </div>

                                    <div style={{
                                        backgroundColor: 'var(--lighter)',
                                        padding: '1rem',
                                        borderRadius: '8px',
                                        marginBottom: '1rem',
                                        fontSize: '0.9rem'
                                    }}>
                                        <p style={{ margin: '0.5rem 0' }}>💰 Stipend: <b style={{ color: 'var(--success)' }}>{item.stipend}</b></p>
                                        <p style={{ margin: '0.5rem 0' }}>⏰ Deadline: <b>{item.expDate}</b></p>
                                        <p style={{ margin: '0.5rem 0' }}>🌐 <a href={item.compWebsite} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)' }}>{item.compWebsite}</a></p>
                                    </div>

                                    <div style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>
                                        <p style={{ margin: '0.25rem 0' }}>📧 {item.email}</p>
                                        <p style={{ margin: '0.25rem 0' }}>📱 {item.mobile}</p>
                                    </div>

                                    <a
                                        href={item.applyPage}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="action-button"
                                        style={{ display: 'block', textAlign: 'center' }}
                                    >
                                        Apply Now →
                                    </a>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>📭 No internships found</p>
                            {search && <p style={{ fontSize: '0.9rem' }}>Try adjusting your search criteria</p>}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Internship

















