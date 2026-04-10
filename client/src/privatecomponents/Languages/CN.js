import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import LangHeader3 from '../../headers/LangHeader3'
import "../../headers/Lang.css"

const CN = () => {
    if (!localStorage.getItem('token')) {
        return <Navigate to="/login" />
    }

    return (
        <div>
            <Header />
            <LangHeader3 />
            <div className="container">
                <h1>Step 1: Foundational Knowledge</h1>
                <h3>Complete Neso Academy’s Computer Networks playlist</h3>
                <p>
                    Begin with the fundamentals (OSI/TCP-IP, switching, routing, and subnetting). Take notes and verify comprehension 
                    before advancing.
                </p>
                <a
                    href="https://youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-info"
                >
                    Open Neso Academy Computer Networks playlist
                </a>

                <h1>Step 2: Applied Learning</h1>
                <h3>Complete Gate Smasher’s Computer Networks playlist</h3>
                <p>
                    Reinforce conceptual knowledge with structured practice and example problems. Follow the playlist in sequence and 
                    implement sample configurations.
                </p>
                <a
                    href="https://youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-info"
                >
                    Open Gate Smasher Computer Networks playlist
                </a>

                <h1>Step 3: Practice and Review</h1>
                <h3>Solve selected logical and networking questions</h3>
                <p>
                    Work through focused questions to solidify troubleshooting and design reasoning. Track mistakes and revisit topics.
                </p>
                <button className="btn btn-info">
                    Open Q&A repository (under development)
                </button>
                <p><b>Note:</b> Repository is under construction and will be updated soon.</p>
            </div>

            <div style={{ padding: "2rem 0" }} />
        </div>
    )
}

export default CN