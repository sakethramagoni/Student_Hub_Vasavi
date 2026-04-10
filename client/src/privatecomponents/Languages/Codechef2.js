import React from 'react'
import Header from '../../headers/Header'
import LangHeader from '../../headers/LangHeader'

const roadmap = [
  {
    title: 'Step 1: Account setup',
    subtitle: 'Create a CodeChef account and configure your profile',
    description:
      'Register on CodeChef, complete your profile, and connect your GitHub/LinkedIn if available. ' +
      'A complete profile enhances recruiter visibility and tracking.',
    link: 'https://youtu.be/j_pettI1ZG4',
    linkText: 'Watch setup tutorial for CodeChef account',
  },
  {
    title: 'Step 2: Starter problems',
    subtitle: 'Solve introductory C problems and review techniques',
    description:
      'Implement basic problems to gain confidence with the CodeChef environment and common challenge patterns. ' +
      'Practice dialog-based problem solving rather than passive observation.',
    link: 'https://youtu.be/ko9mlnrjYXQ',
    linkText: 'Watch basic problem-solving tutorial',
  },
  {
    title: 'Step 3: Guided practice series',
    subtitle: 'Complete CodeDrifter’s CodeChef problem-solving playlist',
    description:
      'Follow the full playlist to learn consistent heuristics, optimization, and debugging workflow. ' +
      'Then attempt matched or harder problems on CodeChef with timer discipline.',
    link: 'https://youtube.com/playlist?list=PL1CQD1oJKp3MheGCTOvSxGsYDLSDsfqDD',
    linkText: 'Watch CodeDrifter CodeChef practice playlist',
  },
]

const Codechef2 = () => {
  return (
    <div>
      <Header />
      <LangHeader />
      <div className="container">
        {roadmap.map((step, index) => (
          <section key={`step-${index}`} className="mb-4">
            <h1>{step.title}</h1>
            <h3>{step.subtitle}</h3>
            <p>{step.description}</p>
            <a
              href={step.link}
              target="_blank"
              rel="noreferrer"
              className="btn btn-info"
            >
              {step.linkText}
            </a>
          </section>
        ))}
      </div>
      <div style={{ padding: '2rem 0' }} />
    </div>
  )
}

export default Codechef2