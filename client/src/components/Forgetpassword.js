import axios from 'axios'
import { API_URL } from '../config'
import React, { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import vce from './vce.png'
import './Forgetpassword.css'

const Forgetpassword = () => {
    const [email, setEmail] = useState("")
    const [auth, setAuth] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const submitHandler = e => {
        e.preventDefault()
        setLoading(true)
        setError('')
        setSuccess('')
        
        axios.post(`${API_URL}/forgetpassword`, { email: email })
            .then(res => {
                setLoading(false)
                if (res.data !== "user not found") {
                    setSuccess("Reset link sent to your email! Redirecting...")
                    setTimeout(() => setAuth(true), 2000)
                } else {
                    setError("User not found with this email")
                }
            })
            .catch(err => {
                setLoading(false)
                setError(err.response?.data || "Error sending reset link. Please try again")
            })
        setEmail("")
    }

    if (auth) {
        return <Navigate to='/resetpassword' />
    }

    return (
        <div className='forget-wrapper'>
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
                        <Link to="/register" className='nav-link'>Sign Up</Link>
                        <Link to="/login" className='btn-primary nav-btn'>Sign In</Link>
                    </div>
                </div>
            </nav>

            {/* Forget Password Container */}
            <div className='forget-container'>
                <div className='forget-box'>
                    <div className='form-header'>
                        <h1>Forgot Password?</h1>
                        <p>No worries, we'll send you reset instructions.</p>
                    </div>

                    {success && <div className='success-message'>{success}</div>}
                    {error && <div className='error-message'>{error}</div>}

                    <form onSubmit={submitHandler} className='forget-form'>
                        <div className='form-group'>
                            <label htmlFor='email'>Email Address</label>
                            <input
                                id='email'
                                type="email"
                                placeholder="Enter your registered email"
                                name="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>

                        <button
                            type="submit"
                            className='btn-submit'
                            disabled={loading}
                        >
                            {loading ? 'Sending...' : 'Send Reset Link'}
                        </button>
                    </form>

                    <div className='form-footer'>
                        <p>
                            Remember your password? <Link to="/login">Sign in</Link>
                        </p>
                        <p className='alumni-link'>
                            Are you an alumni? <Link to="/forgetpasswordalumini">Reset Password</Link>
                        </p>
                        <p>
                            Don't have an account? <Link to="/register">Create one</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Forgetpassword
