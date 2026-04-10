import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'
import vce from "./vce.png"

const Home = () => {
    return (
        <div className='home-wrapper'>
            {/* Navigation */}
            <nav className='navbar'>
                <div className='container navbar-content'>
                    <div className='logo-brand'>
                        <img src={vce} alt="Vasavi College Logo" className='college-logo' />
                        <div className='logo-text'>
                            <h3 className='college-name'>Vasavi College</h3>
                            <h2 className='brand-name'>Students Hub</h2>
                        </div>
                    </div>
                    <div className='nav-links'>
                        <Link to='/login' className='nav-link'>Sign In</Link>
                        <Link to='/register' className='btn-primary nav-btn'>Sign Up</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className='hero'>
                <div className='container hero-content'>
                    <div className='hero-text'>
                        <h1 className='hero-heading'>
                            Connect, Collaborate & Grow
                        </h1>
                        <p className='hero-subheading'>
                            Join Vasavi Students Hub and build your professional network with peers, mentors, and opportunities.
                        </p>
                        
                        <div className='hero-buttons'>
                            <Link to='/register' className='btn-primary btn-lg'>
                                Sign Up
                            </Link>
                            <Link to='/login' className='btn-secondary btn-lg'>
                                Sign In
                            </Link>
                        </div>
                    </div>
                </div>
                
                {/* Background Elements */}
                <div className='gradient-blob-1'></div>
                <div className='gradient-blob-2'></div>
            </section>

            {/* Footer */}
            <footer className='footer'>
                <div className='container'>
                    <p>&copy; 2024 Students Hub. Built with ❤️ for Vasavi College students</p>
                </div>
            </footer>
        </div>
    )
}

export default Home
