import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import LangHeader3 from '../../headers/LangHeader3'
import '../../headers/Lang.css'

const Django = () => {
  if (!localStorage.getItem('token')) {
    return <Navigate to="/login" />
  }

  const steps = [
    {
      title: 'Step 1: Recommended stack orientation',
      subtitle:
        'Assess your learning path: Django is strong, but React/Express/MERN is preferred for industry web tracks',
      description:
        'If you are focusing on full-stack JavaScript, prioritize React, Express, Node, MongoDB, and Next.js. '
        + 'If you choose Django, continue with the recommended curriculum below.',
    },
    {
      title: 'Step 2: Setup and editor',
      subtitle: 'Install VS Code and configure Python/Django tooling',
      description:
        'Use VS Code (not Notepad) for code completion, linting, and debugging. Install Python, a virtual environment, '
        + 'and Django extensions for best productivity.',
    },
    {
      title: 'Step 3: Primary learning series',
      subtitle: "Complete Code With Harry's Django playlist",
      description:
        'Watch the entire playlist sequentially. Implement code along with the instructor and create a small project '
        + 'for each major feature (models, views, forms, templates, authentication).',
      link: 'https://youtube.com/playlist?list=PLu0W_9lII9ah7DDtYtflgwMwpT3xmjXY9',
      linkText: 'Open Code With Harry Django Playlist',
    },
    {
      title: 'Step 4: Supplement with Telusko',
      subtitle: "Complete Telusko’s Django playlist",
      description:
        'Complete the Telusko series to reinforce fundamentals and to compare alternate implementation techniques.',
      link: 'https://youtube.com/playlist?list=PLsyeobzWxl7r2ukVgTqIQcl-1T0C2mzau',
      linkText: 'Open Telusko Django Playlist',
    },
    {
      title: 'Step 5: Applied project and review',
      subtitle: 'Build a production-style Django project',
      description:
        'Create a real app with auth, CRUD operations, REST API endpoints, and deploy to a free cloud service (e.g., Render/Heroku). '
        + 'Document your process in a README and store repo on GitHub.',
    },
  ]

  return (
    <div>
      <Header />
      <LangHeader3 />
      <div className="container">
        {steps.map((step, idx) => (
          <section key={idx} style={{ marginBottom: '1.5rem' }}>
            <h1>{step.title}</h1>
            <h3>{step.subtitle}</h3>
            <p>{step.description}</p>
            {step.link && (
              <a
                href={step.link}
                target="_blank"
                rel="noreferrer"
                className="btn btn-info"
              >
                {step.linkText}
              </a>
            )}
          </section>
        ))}
      </div>
      <div style={{ padding: '2rem 0' }} />
    </div>
  )
}

export default Django