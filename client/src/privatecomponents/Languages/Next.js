import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const Next = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Next.js" courseEmoji="▲" courseDuration="6 weeks" difficulty="Intermediate to Advanced">
                <div className='course-container'>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Prerequisite:</strong> Make sure you start Next.js only after completing React.js. You need strong React fundamentals.
                    </div>

                    <h1>📝 Step 1: Setup Your Environment</h1>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Install ES7+ React snippets and Next.js extensions for optimal development experience.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                    </div>

                    <h1>🎬 Step 2: Learn Next.js</h1>
                    <h3>Video Series: Codevolution's Next.js Playlist</h3>
                    <p>Complete Codevolution's comprehensive Next.js series covering SSR, SSG, API routes, and dynamic routing.</p>
                    <a href="https://youtube.com/playlist?list=PLC3y8-rFHvwgC9mj0qv972IO5DmD-H0ZH" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Codevolution Next.js</a>
                    <div className='note-box note-info'>
                        <strong>📌 Reminder:</strong> Make sure you start Next.js only after having a solid foundation in React.js.
                    </div>

                    <h1>📖 Step 3: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>▲ Next.js Official Docs</h4>
                            <p>The official Next.js documentation with interactive tutorials.</p>
                            <a href="https://nextjs.org/docs" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 Next.js Learn</h4>
                            <p>Official interactive Next.js tutorial by Vercel.</p>
                            <a href="https://nextjs.org/learn" target="_blank" rel="noreferrer" className="btn btn-secondary">Start Tutorial</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: Next.js Basics</h4><p>Pages, routing, layouts, and navigation.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: Data Fetching</h4><p>SSR, SSG, ISR, and API routes.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-6: Advanced & Deployment</h4><p>Middleware, authentication, optimization, and Vercel deployment.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Understand Rendering:</strong> Know the difference between CSR, SSR, SSG, and ISR.</li>
                        <li><strong>Use App Router:</strong> Next.js 13+ App Router is the future — learn it.</li>
                        <li><strong>Optimize Images:</strong> Use Next.js Image component for automatic optimization.</li>
                        <li><strong>Deploy on Vercel:</strong> Vercel (makers of Next.js) provides the best deployment experience.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering Next.js:</p>
                    <ul className='next-steps'>
                        <li>🎨 <strong>UI Libraries:</strong> shadcn/ui, Radix UI, or Material UI</li>
                        <li>🔐 <strong>NextAuth.js:</strong> Authentication for Next.js apps</li>
                        <li>🗄️ <strong>Prisma:</strong> Type-safe ORM for databases</li>
                        <li>☁️ <strong>Vercel:</strong> Production deployment platform</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default Next
