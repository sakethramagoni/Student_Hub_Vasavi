import React from 'react'
import vce from "./vce.png"
import { Link } from 'react-router-dom'
import "../App.css"

const Logo = () => {
    return (
        <div className="vce-header-container">
            <div className="vce-logo">
                <a href="https://vce.ac.in" target="_blank" rel="noreferrer">
                    <img src={vce} alt="VCE Logo" width="100" height="96" />
                </a>
            </div>
            <div className="vce-header-text">
                <h1 className="vce-title">Vasavi College of Engineering</h1>
                <p className="vce-subtext-1">Autonomous | NAAC 'A++' grade | NIRF-2024 (Band 201-300)</p>
                <p className="vce-subtext-2">All U.G. Programmes are accredited by NBA</p>
                <p className="vce-subtext-3">Affiliated to Osmania University | Approved by AICTE</p>
            </div>
            <div className="vce-header-buttons">
                {/* <Link to="/login" className="vce-login-btn">Parent/Student Login</Link> */}
                {/* <Link to="/admin" className="vce-login-btn">Online Fee</Link> */}
            </div>
        </div>
    )
}

export default Logo
