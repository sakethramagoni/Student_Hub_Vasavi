import axios from 'axios'
import { API_URL } from '../config'
import React, { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import vce from './vce.png'
import './Resetpassword.css'

const Resetpassword = () => {
    const [code, setCode] = useState("")
    const [password, setPassword] = useState("")
    const [confirmpassword, setConfirmpassword] = useState("")
    const [auth, setAuth] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const submitHandler = e => {
        e.preventDefault()
        setLoading(true)
        setError('')
        setSuccess('')

        // Validation
        if (!code || !password || !confirmpassword) {
            setError("Please fill all fields")
            setLoading(false)
            return
        }

        if (code.length !== 40) {
            setError("Invalid code. Please check the code sent to your email")
            setLoading(false)
            return
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters")
            setLoading(false)
            return
        }

        if (password !== confirmpassword) {
            setError("Passwords don't match")
            setLoading(false)
            return
        }

        axios.post(`${API_URL}/resetpassword/${code}`, { password, confirmpassword })
            .then(res => {
                setLoading(false)
                setSuccess("Password reset successfully! Redirecting to login...")
                setTimeout(() => setAuth(true), 2000)
            })
            .catch(err => {
                setLoading(false)
                setError(err.response?.data || "Error resetting password. Please try again")
            })
    }

    if (auth) {
        return <Navigate to='/login' />
    }

    return (
        <div className='reset-wrapper'>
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

            {/* Reset Container */}
            <div className='reset-container'>
                <div className='reset-box'>
                    <div className='form-header'>
                        <h1>Reset Your Password</h1>
                        <p>Enter the code from your email and create a new password</p>
                    </div>

                    {success && <div className='success-message'>{success}</div>}
                    {error && <div className='error-message'>{error}</div>}

                    <form onSubmit={submitHandler} className='reset-form'>
                        {/* Code Input */}
                        <div className='form-group'>
                            <label htmlFor='code'>Verification Code</label>
                            <input
                                id='code'
                                type="text"
                                placeholder="Enter the 40-character code from your email"
                                name="code"
                                value={code}
                                onChange={e => setCode(e.target.value)}
                                disabled={loading}
                                maxLength='50'
                            />
                            <small>💡 Tip: Long press on the code in your email to copy it</small>
                        </div>

                        {/* New Password */}
                        <div className='form-group'>
                            <label htmlFor='password'>New Password</label>
                            <input
                                id='password'
                                type="password"
                                placeholder="At least 6 characters"
                                name="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                disabled={loading}
                            />
                        </div>

                        {/* Confirm Password */}
                        <div className='form-group'>
                            <label htmlFor='confirmpassword'>Confirm Password</label>
                            <input
                                id='confirmpassword'
                                type="password"
                                placeholder="Re-enter your password"
                                name="confirmpassword"
                                value={confirmpassword}
                                onChange={e => setConfirmpassword(e.target.value)}
                                disabled={loading}
                            />
                        </div>

                        <button
                            type="submit"
                            className='btn-submit'
                            disabled={loading}
                        >
                            {loading ? 'Resetting...' : 'Reset Password'}
                        </button>
                    </form>

                    <div className='form-footer'>
                        <p>
                            Already have a new password? <Link to="/login">Sign in</Link>
                        </p>
                        <p>
                            Didn't receive the code? <Link to="/forgetpassword">Resend email</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Resetpassword
