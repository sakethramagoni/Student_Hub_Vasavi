import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../headers/Header'
import '../privatecomponents/Modules.css'
import './Courses.css'

const Courses = () => {
    const courses = [
        {
            id: 1,
            name: 'Web Development',
            emoji: '🌐',
            description: 'Learn modern web development from frontend to backend. Build interactive, responsive websites using HTML, CSS, JavaScript, React, Node.js, and Express.',
            details: 'Learn to create beautiful, functional web applications',
            difficulty: 'Beginner to Advanced',
            duration: '12 weeks',
            modules: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Express.js'],
            path: '/languages'
        },
        {
            id: 2,
            name: 'Programming Languages',
            emoji: '💻',
            description: 'Master fundamental programming concepts using industry-standard languages. Develop strong algorithmic thinking and problem-solving skills.',
            details: 'Build strong coding fundamentals',
            difficulty: 'Beginner',
            duration: '10 weeks',
            modules: ['Java', 'Python', 'C++', 'C Language', 'Data Structures'],
            path: '/java'
        },
        {
            id: 3,
            name: 'Data Science & ML',
            emoji: '📊',
            description: 'Explore data analysis and machine learning. Learn to work with large datasets, build predictive models, and derive insights from data.',
            details: 'Analyze data and build intelligent systems',
            difficulty: 'Intermediate to Advanced',
            duration: '14 weeks',
            modules: ['Machine Learning', 'Numpy', 'Pandas', 'MySQL', 'Python'],
            path: '/machineLearning'
        },
        {
            id: 4,
            name: 'Backend Development',
            emoji: '⚙️',
            description: 'Build scalable server-side applications. Learn databases, APIs, microservices, and deployment strategies with modern frameworks.',
            details: 'Create robust backend systems',
            difficulty: 'Intermediate',
            duration: '11 weeks',
            modules: ['Node.js', 'Express.js', 'MongoDB', 'Django', 'Flask'],
            path: '/nodejs'
        },
        {
            id: 5,
            name: 'Developer Tools & DevOps',
            emoji: '🛠️',
            description: 'Master essential developer tools and practices. Learn version control, cloud deployment, databases, and CI/CD pipelines.',
            details: 'Professional development workflows',
            difficulty: 'Beginner to Intermediate',
            duration: '8 weeks',
            modules: ['Git', 'GitHub', 'Linux', 'Databases', 'Firebase'],
            path: '/github'
        },
        {
            id: 6,
            name: 'Full Stack Development',
            emoji: '🚀',
            description: 'Complete end-to-end development journey. Build complete applications with MERN stack, modern frameworks, and deployment.',
            details: 'Build production-ready applications',
            difficulty: 'Advanced',
            duration: '16 weeks',
            modules: ['MERN Stack', 'Next.js', 'React Native', 'MongoDB', 'Express'],
            path: '/mern'
        }
    ]

    return (
        <div>
            <Header />
            <div className='module-wrapper'>
                <div className='module-section'>
                    <div className='module-header'>
                        <h1>📚 Learning Paths & Courses</h1>
                        <p>Choose your learning journey and master in-demand skills with our comprehensive courses</p>
                    </div>

                    <div className='courses-grid'>
                        {courses.map(course => (
                            <div key={course.id} className='course-card'>
                                <div className='course-emoji'>{course.emoji}</div>
                                <h3>{course.name}</h3>
                                
                                <div className='course-meta'>
                                    <span className='meta-badge difficulty'>{course.difficulty}</span>
                                    <span className='meta-badge duration'>⏱️ {course.duration}</span>
                                </div>

                                <p className='course-description'>{course.description}</p>
                                <p className='course-details'>{course.details}</p>
                                
                                <div className='course-modules'>
                                    {course.modules.map((module, idx) => (
                                        <span key={idx} className='badge'>{module}</span>
                                    ))}
                                </div>

                                <Link to={course.path} className='action-button'>
                                    📖 View Course
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Courses
