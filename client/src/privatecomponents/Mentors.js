import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Header from '../headers/Header'
import { API_URL } from '../config'
import './Modules.css'

const Mentors = () => {

  const [allmentors, setAllmentors] = useState([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/getmentors`, { 
          headers: { 'x-token': localStorage.getItem('token') } 
        });
        setAllmentors(res.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load mentors");
        setLoading(false);
      }
    };
    
    fetchMentors();
  }, [])

  return (
    <div>
      <Header />
      <div className="module-wrapper">
        <div className="module-section">
          {/* Module Header */}
          <div className="module-header">
            <div>
              <h1>👨‍🏫 Student Mentors</h1>
              <p>Get guidance from experienced mentors in your field</p>
            </div>
          </div>

          {error && <div className="error-message">⚠️ {error}</div>}

          {/* Mentors Grid */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div className="loading-spinner" />
              <p>Loading mentors...</p>
            </div>
          ) : allmentors.length > 0 ? (
            <div className="items-grid">
              {allmentors.map((mentor, idx) => (
                <div key={idx} className="item-card">
                  <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                    <img
                      src="https://cdn.pixabay.com/photo/2016/03/23/22/26/user-1275780_960_720.png"
                      alt={mentor.mentorname}
                      style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        border: '3px solid var(--primary)',
                        objectFit: 'cover',
                        marginBottom: '1rem'
                      }}
                    />
                  </div>

                  <h3 style={{ marginBottom: '0.5rem', color: 'var(--dark)' }}>
                    {mentor.mentorname}
                  </h3>

                  <div style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--gray)' }}>
                    <p style={{ margin: '0.25rem 0' }}>📧 {mentor.clgId}</p>
                    <p style={{ margin: '0.25rem 0' }}>🏢 {mentor.dept}</p>
                  </div>

                  <div style={{
                    backgroundColor: 'var(--lighter)',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    fontSize: '0.85rem'
                  }}>
                    <p style={{ margin: '0.25rem 0', fontWeight: '600' }}>🎓 Domains:</p>
                    <p style={{ margin: '0.25rem 0', color: 'var(--primary)' }}>{mentor.domains}</p>
                  </div>

                  <div style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    fontSize: '0.85rem',
                    border: '1px solid rgba(16, 185, 129, 0.2)'
                  }}>
                    <p style={{ margin: '0.25rem 0', fontWeight: '600', color: 'var(--success)' }}>⭐ Expertise:</p>
                    <p style={{ margin: '0.25rem 0' }}>{mentor.expert}</p>
                  </div>

                  <div style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>
                    <p style={{ margin: '0.25rem 0' }}>📱 {mentor.mobile}</p>
                    <p style={{ margin: '0.25rem 0' }}>📧 {mentor.email}</p>
                  </div>

                  <a
                    href={`mailto:${mentor.email}`}
                    className="action-button"
                    style={{ display: 'block', textAlign: 'center' }}
                  >
                    Contact Mentor
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>📭 No mentors available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Mentors

















