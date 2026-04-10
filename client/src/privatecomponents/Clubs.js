import React from 'react'
import Header from "../headers/Header"

const Clubs = () => {
    const clubs = [
        { id: 1, name: 'Competitive Programming', emoji: '💻', description: 'CodeChef club for competitive programming enthusiasts' },
        { id: 2, name: 'GDSC', emoji: '🚀', description: 'Google Developer Student Club for tech innovation' },
        { id: 3, name: 'DSS', emoji: '🎓', description: 'Data Science and AI club' },
        { id: 4, name: 'NSS', emoji: '🤝', description: 'National Service Scheme - social responsibility' },
        { id: 5, name: 'Photography', emoji: '📸', description: 'Photography and visual arts club' },
        { id: 6, name: 'Canteen', emoji: '🍽️', description: 'Campus food and dining information' }
    ]

    return (
        <div>
            <Header />
            <div className="module-wrapper" style={{ background: '#f9fafb' }}>
                <div className="module-section">
                    <div className="module-header">
                        <div>
                            <h1>🎭 Student Clubs</h1>
                            <p>Explore clubs and communities on campus</p>
                        </div>
                    </div>

                    <div className="items-grid">
                        {clubs.map((club) => (
                            <div key={club.id} className="item-card" style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                                    {club.emoji}
                                </div>
                                <h3 style={{ marginBottom: '0.5rem' }}>{club.name}</h3>
                                <p style={{ color: 'var(--gray)', marginBottom: '1rem' }}>
                                    {club.description}
                                </p>
                                <a href={`/${club.name.toLowerCase().replace(/\s+/g, '')}`} className="action-button">
                                    Learn More →
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Clubs
