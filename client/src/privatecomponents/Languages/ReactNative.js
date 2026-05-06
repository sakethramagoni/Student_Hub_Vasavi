import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const ReactNative = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="React Native" courseEmoji="📱" courseDuration="8 weeks" difficulty="Intermediate to Advanced">
                <div className='course-container'>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Prerequisite:</strong> Make sure you start React Native only after completing React.js. Strong React fundamentals are essential.
                    </div>

                    <h1>📝 Step 1: Setup Your Environment</h1>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>🌐 VS Code (Recommended)</h4>
                            <p>Install React Native Tools extension and Expo CLI for easy mobile development.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                    </div>

                    <h1>🎬 Step 2: Learn React Native</h1>
                    <h3>Video Series 1: Venkatesh Mogili (Telugu)</h3>
                    <p>Complete Venkatesh Mogili's React Native video series for a solid foundation in mobile development.</p>
                    <a href="https://youtube.com/playlist?list=PLyR4MnfgcsQHMI8QeA9Z9dVUvcqVpCVrj" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch React Native (Telugu)</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Make sure you have a solid understanding of React before starting React Native.
                    </div>

                    <h3>Video Series 2: The Net Ninja (English)</h3>
                    <p>Complete The Net Ninja's React Native series for English-language learning with practical projects.</p>
                    <a href="https://youtube.com/playlist?list=PL4cUxeGkcC9ixPU-QkScoRBVxtPPzVjrQ" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch React Native (English)</a>

                    <h1>📖 Step 3: Reference Documentation</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📱 React Native Docs</h4>
                            <p>Official React Native documentation and API reference.</p>
                            <a href="https://reactnative.dev/docs/getting-started" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🚀 Expo Docs</h4>
                            <p>Expo framework for easier React Native development.</p>
                            <a href="https://docs.expo.dev/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore Expo</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: RN Basics</h4><p>Components, styling, navigation, and platform-specific code.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: Navigation & State</h4><p>React Navigation, state management, and data persistence.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-6: APIs & Features</h4><p>API integration, camera, maps, and push notifications.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 7-8: Projects & Publishing</h4><p>Build complete apps and publish to App Store / Play Store.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Use Expo:</strong> Start with Expo for easier development — eject later if needed.</li>
                        <li><strong>Test on Device:</strong> Always test on real devices, not just emulators.</li>
                        <li><strong>Learn Platform Differences:</strong> iOS and Android have different behaviors.</li>
                        <li><strong>Optimize Performance:</strong> Use FlatList, memoization, and avoid unnecessary re-renders.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>After mastering React Native:</p>
                    <ul className='next-steps'>
                        <li>🔥 <strong>Firebase:</strong> Backend for mobile apps</li>
                        <li>📊 <strong>App Analytics:</strong> Track user behavior and crashes</li>
                        <li>🏪 <strong>App Store Deployment:</strong> Publish to Apple and Google stores</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default ReactNative
