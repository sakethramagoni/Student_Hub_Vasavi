import React, { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import axios from 'axios'
import './Login.css'
import { API_URL } from '../config'
import vce from "./vce.png"

const Login = () => {
    const [auth, setAuth] = useState(false)
    const [auth2, setAuth2] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [data, seData] = useState({
        email: '',
        password: '',
    })
    const { email, password } = data
    
    const changeHandler = e => {
        seData({ ...data, [e.target.name]: e.target.value })
        setError('')
    }
    
    const submitHandler = e => {
        e.preventDefault()
        setLoading(true)
        setError('')
        
        axios.post(`${API_URL}/login`, data)
            .then(res => {
                setLoading(false)
                if (res.data.token) {
                    localStorage.setItem('token', res.data.token)
                    if (res.data.id[0] === 'A') {
                        setAuth2(true)
                    } else {
                        setAuth(true)
                    }
                } else {
                    setError(res.data || 'Login failed. Please try again.')
                }
            })
            .catch(err => {
                setLoading(false)
                setError(err.response?.data || 'An error occurred. Please try again.')
            })
    }

    if (auth) {
        return <Navigate to='/myprofile' />
    }
    if (auth2) {
        return <Navigate to='/aluminiprofile' />
    }

    return (
        <div className='login-wrapper'>
            <div className='login-container'>
                {/* Left Side - Branding */}
                <div className='login-brand'>
                    <img src={vce} alt="Vasavi College Logo" className='brand-logo-img' />
                    <h3 className='college-tagline'>Vasavi College of Engineering</h3>
                    <h1>Students Hub</h1>
                    <p>Connect, Collaborate & Grow</p>
                </div>

                {/* Right Side - Form */}
                <div className='login-form-wrapper'>
                    <div className='login-form-content'>
                        <h2>Welcome Back</h2>
                        <p className='login-subtitle'>Sign in to your account</p>

                        {error && <div className='error-message'>{error}</div>}

                        <form onSubmit={submitHandler}>
                            <div className='form-group'>
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    placeholder="you@example.com"
                                    name="email"
                                    value={email}
                                    onChange={changeHandler}
                                    required
                                />
                            </div>

                            <div className='form-group'>
                                <label>Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    name="password"
                                    value={password}
                                    onChange={changeHandler}
                                    required
                                />
                                <Link to="/forgetpassword" className='forgot-password'>
                                    Forgot password?
                                </Link>
                            </div>

                            <button 
                                type="submit" 
                                className="btn-login-submit"
                                disabled={loading}
                            >
                                {loading ? 'Signing in...' : 'Sign In'}
                            </button>
                        </form>

                        <div className='login-divider'>OR</div>

                        <p className='login-footer'>
                            Don't have an account? 
                            <Link to="/register"> Create one</Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* Background Elements */}
            <div className='blob-1'></div>
            <div className='blob-2'></div>
        </div>
    )
}

export default Login
