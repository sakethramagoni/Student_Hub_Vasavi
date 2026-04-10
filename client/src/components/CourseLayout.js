import React from 'react'
import { Link } from 'react-router-dom'
import '../headers/courseLayout.css'

/**
 * CourseLayout Component - Provides consistent layout, navigation, and styling for all course pages
 * Features:
 * - Breadcrumb navigation (Home > Courses > Current Course)
 * - Back button to return to /courses
 * - Professional header with course emoji/title
 * - Responsive design
 * - Modern typography
 */
const CourseLayout = ({ 
    courseTitle, 
    courseEmoji = '📚',
    courseDuration = '8-12 weeks',
    difficulty = 'Intermediate',
    children 
}) => {
    return (
        <div className='course-layout'>
            {/* Breadcrumb Navigation */}
            <div className='breadcrumb-section'>
                <div className='breadcrumb-content'>
                    <Link to='/' className='breadcrumb-link'>🏠 Home</Link>
                    <span className='breadcrumb-separator'>›</span>
                    <Link to='/courses' className='breadcrumb-link'>📚 Learning Paths</Link>
                    <span className='breadcrumb-separator'>›</span>
                    <span className='breadcrumb-current'>{courseTitle}</span>
                </div>
            </div>

            {/* Course Header */}
            <div className='course-header'>
                <div className='course-header-content'>
                    <div className='course-emoji-large'>{courseEmoji}</div>
                    <div className='course-header-text'>
                        <h1 className='course-main-title'>{courseTitle}</h1>
                        <div className='course-meta'>
                            <span className='meta-item'>⏱️ {courseDuration}</span>
                            <span className='meta-item'>📊 {difficulty}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Back Button */}
            <div className='back-button-section'>
                <Link to='/courses' className='back-button'>
                    ← Back to Learning Paths
                </Link>
            </div>

            {/* Course Content */}
            <div className='course-content'>
                {children}
            </div>

            {/* Footer Navigation */}
            <div className='course-footer-nav'>
                <Link to='/courses' className='footer-nav-button'>
                    ← Back to All Courses
                </Link>
                <p className='footer-text'>
                    Need help? Check the <Link to='/contact'>Contact Page</Link> or message us!
                </p>
            </div>
        </div>
    )
}

export default CourseLayout
