import React, { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { API_URL } from '../config'
import vce from '../components/vce.png'
import '../headers/Header.css'

const Header = () => {
    const [presentuser, setpresentuser] = useState("")
    const [menuOpen, setMenuOpen] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        axios.get(`${API_URL}/getpresentuser`, {
            headers: {
                'x-token': localStorage.getItem('token')
            }
        }).then(res => setpresentuser(res.data[0]))
    }, [])

    const handleLogout = () => {
        localStorage.clear()
        navigate('/login')
    }

    return (
        <nav className="modern-navbar">
            <div className="nav-container">
                {/* Logo Section */}
                <div className="nav-logo">
                    <img src={vce} alt="Vasavi College" className='nav-logo-img' />
                    <div className='logo-text'>
                        <h3 className='nav-college-name'>Vasavi</h3>
                        <h4 className='nav-brand-name'>Hub</h4>
                    </div>
                </div>

                {/* Hamburger Menu */}
                <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                {/* Navigation Links */}
                <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
                    <NavLink 
                        to="/Dashboard" 
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        onClick={() => setMenuOpen(false)}
                    >
                        📚 All Profiles
                    </NavLink>

                    {presentuser !== "A" ? (
                        <NavLink 
                            to="/myprofile" 
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            onClick={() => setMenuOpen(false)}
                        >
                            👤 My Profile
                        </NavLink>
                    ) : (
                        <NavLink 
                            to="/aluminiprofile" 
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            onClick={() => setMenuOpen(false)}
                        >
                            🎓 My Profile
                        </NavLink>
                    )}

                    <NavLink 
                        to="/courses" 
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        onClick={() => setMenuOpen(false)}
                    >
                        📖 Courses
                    </NavLink>

                    <NavLink 
                        to="/mentors" 
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        onClick={() => setMenuOpen(false)}
                    >
                        🎯 Mentors
                    </NavLink>

                    <NavLink 
                        to="/project" 
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        onClick={() => setMenuOpen(false)}
                    >
                        💼 Projects
                    </NavLink>

                    <NavLink 
                        to="/requirements" 
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        onClick={() => setMenuOpen(false)}
                    >
                        🔗 Requirements
                    </NavLink>

                    {presentuser !== "A" && (
                        <NavLink 
                            to="/bme" 
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            onClick={() => setMenuOpen(false)}
                        >
                            📅 Events
                        </NavLink>
                    )}

                    <NavLink 
                        to="/contact" 
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        onClick={() => setMenuOpen(false)}
                    >
                        ☰ More
                    </NavLink>

                    {/* Logout Button */}
                    <button 
                        className='nav-logout-btn'
                        onClick={() => {
                            handleLogout()
                            setMenuOpen(false)
                        }}
                    >
                        🚪 Logout
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Header
