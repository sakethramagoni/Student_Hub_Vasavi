import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { Navigate } from 'react-router-dom';
import Header from '../headers/Header';
import "./Myprofile.css"
import { API_URL } from '../config'
import { useToast } from '../components/Toast'

const Myprofile = () => {
    const { addToast } = useToast()
    const [data, setData] = useState(null);
    const [review, setReview] = useState([])
    const [editSection, setEditSection] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [newskill, setNewskill] = useState("")
    const [description, setDescription] = useState("")
    const [project, setProject] = useState("")
    const [newgithub, setNewgithub] = useState("")
    const [newlinkedin, setNewlinkedin] = useState("")
    const [deleteConfirm, setDeleteConfirm] = useState(false)

    var x = window.location.origin + "/indprofile/"
    var y = window.location.origin + "/indprofile2/"

    useEffect(() => {
        axios.get(`${API_URL}/myprofile`, {
            headers: {
                'x-token': localStorage.getItem('token')
            }
        }).then(res => {
            setData(res.data);
            setProject(res.data.project ? res.data.project : "");
            setDescription(res.data.description ? res.data.description : "");
            setNewskill(res.data.skill)
            setLoading(false)
        }).catch(err => {
            setError("Failed to load profile")
            setLoading(false)
        })

        axios.get(`${API_URL}/myreview`, {
            headers: {
                'x-token': localStorage.getItem('token')
            }
        }).then(response => setReview(response.data))
    }, [])

    const deletereviewhandler = id => {
        axios.delete(`${API_URL}/deletereview/${id}`, { headers: { 'x-token': localStorage.getItem('token') } }).then(
            arr => { addToast(arr.data.message, 'success'); setReview(arr.data.update) }
        ).catch(err => addToast('Error deleting message', 'error'))
    }

    const deleteHandler = id => {
        axios.delete(`${API_URL}/delete/${id}`, { headers: { 'x-token': localStorage.getItem('token') } }).then(
            arr => { addToast('Account deleted successfully', 'success'); setTimeout(() => window.location.href = '/login', 2000) }
        ).catch(err => addToast('Error deleting account', 'error'))
        setDeleteConfirm(false)
    }

    const githubhandler = e => {
        e.preventDefault();
        if (newgithub.startsWith("https://github.com/") || newgithub.startsWith("https://Github.com/")) {
            axios.put(`${API_URL}/updatemygithub/${data._id}`, { newgithub: newgithub }, { headers: { 'x-token': localStorage.getItem('token') } }).then(
                response => { addToast('GitHub link updated successfully', 'success'); setNewgithub(""); setEditSection(null) }
            ).catch(err => addToast('Error updating GitHub link', 'error'))
        } else {
            addToast('Invalid GitHub link. Must start with https://github.com/', 'error')
        }
    }

    const linkedinhandler = e => {
        e.preventDefault();
        if (newlinkedin.startsWith("https://www.linkedin.com/")) {
            axios.put(`${API_URL}/updatemylinkedin/${data._id}`, { newlinkedin: newlinkedin }, { headers: { 'x-token': localStorage.getItem('token') } }).then(
                response => { addToast('LinkedIn link updated successfully', 'success'); setNewlinkedin(""); setEditSection(null) }
            ).catch(err => addToast('Error updating LinkedIn link', 'error'))
        } else {
            addToast('Invalid LinkedIn link. Must start with https://www.linkedin.com/', 'error')
        }
    }

    const skillsubmithandler = e => {
        e.preventDefault();
        if (newskill) {
            axios.put(`${API_URL}/updatemyprofile/${data._id}`, { newSkill: newskill }, { headers: { 'x-token': localStorage.getItem('token') } }).then(
                response => { addToast(response.data.message, 'success'); setData(response.data.update); setEditSection(null) }
            ).catch(err => addToast('Error updating skills', 'error'));
        }
        setNewskill("")
    }

    const descriptionsubmithandler = e => {
        e.preventDefault();
        if (description) {
            axios.put(`${API_URL}/updatemydescription/${data._id}`, { description: description }, { headers: { 'x-token': localStorage.getItem('token') } }).then(
                response => { addToast(response.data.message, 'success'); setData(response.data.update); setEditSection(null) }
            ).catch(err => addToast('Error updating bio', 'error'));
        } else {
            addToast("Please enter some content", 'warning')
        }
    }

    const projectsubmithandler = e => {
        e.preventDefault();
        if (project) {
            axios.put(`${API_URL}/updatemyproject/${data._id}`, { project: project }, { headers: { 'x-token': localStorage.getItem('token') } }).then(
                response => { addToast(response.data.message, 'success'); setData(response.data.update); setEditSection(null) }
            ).catch(err => addToast('Error updating projects', 'error'));
        } else {
            addToast("Please enter some content", 'warning')
        }
    }

    const msghandler = (allow) => {
        const endpoint = allow ? `${API_URL}/msgallow/${data._id}` : `${API_URL}/msgblock/${data._id}`
        axios.put(endpoint).then(
            response => { addToast(response.data.message, 'success'); setData(response.data.update) }
        ).catch(error => addToast("Error updating message preference", 'error'))
    }

    if (!localStorage.getItem('token')) {
        return <Navigate to='/login' />
    }

    if (loading) {
        return (
            <div>
                <Header />
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Loading profile...</p>
                </div>
            </div>
        )
    }

    return (
        <div className='myprofile-wrapper'>
            <Header />
            {error && <div className='error-message'>{error}</div>}

            {data && (
                <section className='myprofile-section'>
                    {/* Profile Header Card */}
                    <div className='profile-header-card'>
                        <div className='profile-avatar-container'>
                            <img
                                src="https://cdn.pixabay.com/photo/2016/03/23/22/26/user-1275780_960_720.png"
                                alt="Profile"
                                className='profile-avatar-lg'
                            />
                        </div>
                        <div className='profile-info'>
                            <h1 className='profile-fullname'>{data.fullname}</h1>
                            <p className='profile-college-id'>{data.collegeId}</p>
                            <p className='profile-branch'>{data.branch}</p>
                            <p className='profile-email'>{data.email}</p>
                            <p className='profile-mobile'><strong>Mobile:</strong> {data.mobile}</p>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className='social-links-section'>
                        <div className='social-link-item'>
                            {data.github !== "-" ? (
                                <a href={data.github} target="_blank" rel="noreferrer" className='social-link'>
                                    🔗 GitHub
                                </a>
                            ) : (
                                <button onClick={() => setEditSection('github')} className='btn-add-social'>
                                    + Add GitHub
                                </button>
                            )}
                        </div>

                        <div className='social-link-item'>
                            {data.linkedin !== "-" ? (
                                <a href={data.linkedin} target="_blank" rel="noreferrer" className='social-link'>
                                    💼 LinkedIn
                                </a>
                            ) : (
                                <button onClick={() => setEditSection('linkedin')} className='btn-add-social'>
                                    + Add LinkedIn
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Edit Forms */}
                    {editSection === 'github' && (
                        <div className='edit-form-card'>
                            <h3>Update GitHub</h3>
                            <form onSubmit={githubhandler}>
                                <input 
                                    type="text" 
                                    placeholder="https://github.com/username" 
                                    value={newgithub} 
                                    onChange={e => setNewgithub(e.target.value)} 
                                    required
                                />
                                <div className='form-buttons'>
                                    <button type="submit" className='btn-submit'>Save</button>
                                    <button type="button" className='btn-cancel' onClick={() => setEditSection(null)}>Cancel</button>
                                </div>
                            </form>
                        </div>
                    )}

                    {editSection === 'linkedin' && (
                        <div className='edit-form-card'>
                            <h3>Update LinkedIn</h3>
                            <form onSubmit={linkedinhandler}>
                                <input 
                                    type="text" 
                                    placeholder="https://www.linkedin.com/in/username" 
                                    value={newlinkedin} 
                                    onChange={e => setNewlinkedin(e.target.value)} 
                                    required
                                />
                                <div className='form-buttons'>
                                    <button type="submit" className='btn-submit'>Save</button>
                                    <button type="button" className='btn-cancel' onClick={() => setEditSection(null)}>Cancel</button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Skills Section */}
                    <div className='profile-section-card'>
                        <div className='section-header'>
                            <h2>🎯 Skills</h2>
                            <button onClick={() => setEditSection(editSection === 'skills' ? null : 'skills')} className='btn-edit'>
                                {editSection === 'skills' ? 'Cancel' : 'Edit'}
                            </button>
                        </div>

                        {editSection === 'skills' ? (
                            <form onSubmit={skillsubmithandler} className='edit-form'>
                                <textarea 
                                    placeholder="Enter skills separated by commas" 
                                    value={newskill} 
                                    onChange={e => setNewskill(e.target.value)} 
                                    rows="3"
                                />
                                <button type="submit" className='btn-submit'>Save Skills</button>
                            </form>
                        ) : (
                            <div className='skills-list'>
                                {data.skill && data.skill.split(",").map((skill, idx) => (
                                    <span key={idx} className='skill-badge'>{skill.trim()}</span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Bio Section */}
                    <div className='profile-section-card'>
                        <div className='section-header'>
                            <h2>📝 Bio</h2>
                            <button onClick={() => setEditSection(editSection === 'bio' ? null : 'bio')} className='btn-edit'>
                                {editSection === 'bio' ? 'Cancel' : (data.description ? 'Edit' : 'Add')}
                            </button>
                        </div>

                        {editSection === 'bio' ? (
                            <form onSubmit={descriptionsubmithandler} className='edit-form'>
                                <textarea 
                                    placeholder="Tell us about yourself..." 
                                    value={description} 
                                    onChange={e => setDescription(e.target.value)} 
                                    rows="4"
                                />
                                <button type="submit" className='btn-submit'>Save Bio</button>
                            </form>
                        ) : (
                            <p className='section-content'>
                                {data.description || "No bio added yet"}
                            </p>
                        )}
                    </div>

                    {/* Projects Section */}
                    <div className='profile-section-card'>
                        <div className='section-header'>
                            <h2>💼 Projects</h2>
                            <button onClick={() => setEditSection(editSection === 'projects' ? null : 'projects')} className='btn-edit'>
                                {editSection === 'projects' ? 'Cancel' : (data.project ? 'Edit' : 'Add')}
                            </button>
                        </div>

                        {editSection === 'projects' ? (
                            <form onSubmit={projectsubmithandler} className='edit-form'>
                                <textarea 
                                    placeholder="Describe your projects..." 
                                    value={project} 
                                    onChange={e => setProject(e.target.value)} 
                                    rows="4"
                                />
                                <button type="submit" className='btn-submit'>Save Projects</button>
                            </form>
                        ) : (
                            <p className='section-content'>
                                {data.project || "No projects added yet"}
                            </p>
                        )}
                    </div>

                    {/* Messages Section */}
                    {review.length > 0 && (
                        <div className='profile-section-card'>
                            <h2>💬 Messages from Friends</h2>
                            <div className='messages-list'>
                                {review.map((msg, idx) => (
                                    <div key={idx} className='message-card'>
                                        <div className='message-header'>
                                            <strong>{msg.messageSender}</strong>
                                            <button onClick={() => deletereviewhandler(msg._id)} className='btn-delete'>✕</button>
                                        </div>
                                        <p className='message-body'>{msg.message}</p>
                                        {msg.date && <small className='message-date'>{msg.date.slice(0, 10)}</small>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Message Preferences */}
                    {data.msg && (
                        <div className='profile-section-card preferences'>
                            <h3>Message Preferences</h3>
                            {data.msg === "allow" ? (
                                <p>✅ You are willing to receive messages from others</p>
                            ) : (
                                <p>❌ You've blocked messages from others</p>
                            )}
                        </div>
                    )}

                    {/* Delete Account */}
                    <div className='danger-zone'>
                        <h3>⚠️ Danger Zone</h3>
                        {!deleteConfirm ? (
                            <button onClick={() => setDeleteConfirm(true)} className='btn-delete-account'>
                                Delete My Account
                            </button>
                        ) : (
                            <div className='confirm-delete'>
                                <p><strong>Are you sure? This action cannot be undone.</strong></p>
                                <div className='confirm-buttons'>
                                    <button onClick={() => deleteHandler(data._id)} className='btn-confirm-delete'>
                                        Yes, Delete
                                    </button>
                                    <button onClick={() => setDeleteConfirm(false)} className='btn-cancel'>
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            )}
        </div>
    )
}

export default Myprofile
