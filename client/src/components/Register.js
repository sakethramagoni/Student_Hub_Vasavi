import React, { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import axios from 'axios'
import './Register.css'
import { API_URL } from '../config'
import vce from "./vce.png"
import { useToast } from './Toast'

const Register = () => {
    const { addToast } = useToast()
    const [data, seData] = useState({
        fullname: '',
        collegeId: '',
        branch: '',
        email: '',
        mobile: '',
        github: '',
        linkedin: '',
        skill: '',
        password: '',
        confirmpassword: ''
    })
    const [info, setInfo] = useState({ username: '', passwordv: '' })
    const [x, setX] = useState(0)
    const [allow, setAllow] = useState(3)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    
    const { fullname, collegeId, branch, email, mobile, github, linkedin, skill, password, confirmpassword } = data
    const { username, passwordv } = info
    
    const changeHandler = e => {
        seData({ ...data, [e.target.name]: e.target.value })
        setError('')
    }

    const changeHandler2 = e => {
        seData({ ...data, [e.target.name]: e.target.value.toUpperCase() })
        setError('')
    }

    const changeHandler3 = e => {
        setInfo({ ...info, [e.target.name]: e.target.value })
        setError('')
    }

    const Handler = e => {
        seData({ ...data, [e.target.name]: e.target.value })
        setError('')
    }

    const verifyHandler = e => {
        e.preventDefault()
        setLoading(true)
        setError('')
        
        if (username && passwordv) {
            axios.post(`${API_URL}/verifyregisterlogin`, { username, passwordv })
                .then(res => {
                    setLoading(false)
                    if (res.data === "success") {
                        setAllow(4)
                    } else {
                        setError("Invalid credentials. Please try again.")
                    }
                })
                .catch(err => {
                    setLoading(false)
                    setError("Verification failed. Please try again")
                })
        } else {
            setLoading(false)
            setError("Please fill all fields")
        }
    }

    const submitHandler = e => {
        e.preventDefault()
        setLoading(true)
        setError('')
        
        if (password.length < 6) {
            setError("Password must be at least 6 characters")
            setLoading(false)
            return
        }
        
        if (mobile.length !== 10) {
            setError("Mobile number must be exactly 10 digits")
            setLoading(false)
            return
        }
        
        if (!fullname || !email || !skill) {
            setError("Please fill all required fields (name, email, skills)")
            setLoading(false)
            return
        }
        
        if (password !== confirmpassword) {
            setError("Passwords do not match")
            setLoading(false)
            return
        }
        
        if (!collegeId || collegeId.length !== 10 || !branch) {
            setError("Please enter a valid college ID (10 digits) and select a branch")
            setLoading(false)
            return
        }

        const finalData = { ...data }
        if (!github) finalData.github = "-"
        if (!linkedin) finalData.linkedin = "-"

        axios.post(`${API_URL}/register`, finalData, {
            headers: { 'x-token': localStorage.getItem('token') }
        })
            .then(res => {
                setLoading(false)
                addToast(res.data, 'success')
                setTimeout(() => setX(1), 2000)
            })
            .catch(err => {
                setLoading(false)
                addToast(err.response?.data || "Registration failed. Please try again", 'error')
                setError(err.response?.data || "Registration failed. Please try again")
            })
    }

    if (x === 1) {
        return <Navigate to="/login" />
    }

    return (
        <div className='register-wrapper'>
            {allow !== 3 ? (
                <div className='register-container'>
                    {/* Left Side - Info */}
                    <div className='register-info'>
                        <img src={vce} alt="Vasavi College Logo" className='info-logo-img' />
                        <h3 className='college-subtitle'>Vasavi College of Engineering</h3>
                        <h1>Students Hub</h1>
                        <p>Join our community of passionate students</p>
                        
                        <div className='info-features'>
                            <div className='info-item'>✓ Connect with peers</div>
                            <div className='info-item'>✓ Find project partners</div>
                            <div className='info-item'>✓ Learn & grow together</div>
                        </div>

                        <p className='signin-link'>Already have an account? <Link to="/login">Sign in</Link></p>
                    </div>

                    {/* Right Side - Form */}
                    <div className='register-form-wrapper'>
                        <div className='register-form-content'>
                            <h2>Create Your Profile</h2>
                            <p className='register-subtitle'>Join thousands of students</p>

                            {error && <div className='error-message'>{error}</div>}

                            <form onSubmit={submitHandler}>
                                <div className='form-row'>
                                    <div className='form-col-full'>
                                        <label>Full Name *</label>
                                        <input type="text" placeholder="Your name" onChange={changeHandler} value={fullname} name="fullname" required />
                                    </div>
                                </div>

                                <div className='form-row'>
                                    <div className='form-col-half'>
                                        <label>College ID * (10 digits)</label>
                                        <input type="text" placeholder="E.g., 2024CS001" onChange={changeHandler2} value={collegeId} name="collegeId" required />
                                    </div>
                                    <div className='form-col-half'>
                                        <label>Email Address *</label>
                                        <input type="email" placeholder="your@email.com" onChange={changeHandler} value={email} name="email" required />
                                    </div>
                                </div>

                                <div className='form-row'>
                                    <div className='form-col-half'>
                                        <label>Select Branch *</label>
                                        <select onChange={Handler} value={branch} name="branch" required>
                                            <option value="">Select a branch</option>
                                            <option value="CSE">Computer Science</option>
                                            <option value="IT">Information Technology</option>
                                            <option value="ECE">Electronics</option>
                                            <option value="EEE">Electrical</option>
                                            <option value="CIVIL">Civil Engineering</option>
                                            <option value="MECH">Mechanical</option>
                                            <option value="AIE">AI & Electronics</option>
                                            <option value="CSEDS">CSE - Data Science</option>
                                        </select>
                                    </div>
                                    <div className='form-col-half'>
                                        <label>Mobile Number * (10 digits)</label>
                                        <input type="text" placeholder="9876543210" onChange={changeHandler} value={mobile} name="mobile" required />
                                        <small>Girls: Use a fake number for privacy</small>
                                    </div>
                                </div>

                                <div className='form-row'>
                                    <div className='form-col-half'>
                                        <label>GitHub (Optional)</label>
                                        <input type="text" placeholder="github.com/username" onChange={changeHandler} value={github} name="github" />
                                    </div>
                                    <div className='form-col-half'>
                                        <label>LinkedIn (Optional)</label>
                                        <input type="text" placeholder="linkedin.com/in/username" onChange={changeHandler} value={linkedin} name="linkedin" />
                                    </div>
                                </div>

                                <div className='form-row'>
                                    <div className='form-col-full'>
                                        <label>Skills * (comma separated)</label>
                                        <input type="text" placeholder="E.g., React, Node.js, MongoDB" onChange={changeHandler} value={skill} name="skill" required />
                                    </div>
                                </div>

                                <div className='form-row'>
                                    <div className='form-col-half'>
                                        <label>Password * (min 6 chars)</label>
                                        <input type="password" placeholder="••••••" onChange={changeHandler} value={password} name="password" required />
                                    </div>
                                    <div className='form-col-half'>
                                        <label>Confirm Password *</label>
                                        <input type="password" placeholder="••••••" onChange={changeHandler} value={confirmpassword} name="confirmpassword" required />
                                    </div>
                                </div>

                                <button type="submit" className="btn-register-submit" disabled={loading}>
                                    {loading ? 'Creating account...' : 'Create Account'}
                                </button>
                            </form>

                            <p className='register-footer'>By registering, you agree to our Terms & Privacy Policy</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className='admin-container'>
                    <div className='admin-box'>
                        <h2>Admin Registration</h2>
                        <p>Restricted Access</p>

                        {error && <div className='error-message'>{error}</div>}

                        <form onSubmit={verifyHandler}>
                            <div className='form-group'>
                                <label>Admin Username</label>
                                <input type="email" placeholder="admin@email.com" name="username" value={username} onChange={changeHandler3} required />
                            </div>
                            <div className='form-group'>
                                <label>Password</label>
                                <input type="password" placeholder="••••••" name="passwordv" value={passwordv} onChange={changeHandler3} required />
                            </div>
                            <button type="submit" className="btn-admin-submit" disabled={loading}>
                                {loading ? 'Verifying...' : 'Verify Admin'}
                            </button>
                        </form>

                        <div className='admin-notes'>
                            <p><strong>ℹ️ For Students:</strong> Contact your Class CR and fill the Students Hub Google Form for registration.</p>
                            <p><strong>ℹ️ Note:</strong> Direct registration is currently restricted.</p>
                            <p><strong>ℹ️ Note:</strong> Accounts are activated within 24 hours of form submission.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Register
