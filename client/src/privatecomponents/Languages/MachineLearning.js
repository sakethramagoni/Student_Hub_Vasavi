import React from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../../headers/Header'
import CourseLayout from '../../components/CourseLayout'
import "../../headers/courseLayout.css"

const ML = () => {
    if(!localStorage.getItem('token')){
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Header />
            <CourseLayout courseTitle="Machine Learning" courseEmoji="🤖" courseDuration="14 weeks" difficulty="Intermediate to Advanced">
                <div className='course-container'>
                    <div className='note-box note-warning'>
                        <strong>⚠️ Prerequisites:</strong> Make sure you have a solid understanding of Python, NumPy, and Pandas before starting Machine Learning.
                    </div>

                    <h1>📝 Step 1: Setup Your Environment</h1>
                    <h3>Install Required Tools</h3>
                    <div className='option-group'>
                        <div className='option'>
                            <h4>📓 Jupyter Notebook (Recommended)</h4>
                            <p>Interactive notebooks perfect for ML experimentation and visualization.</p>
                            <a href="https://jupyter.org/install" target="_blank" rel="noreferrer" className="btn btn-primary">Install Jupyter</a>
                        </div>
                        <div className='option'>
                            <h4>☁️ Google Colab (Free GPU)</h4>
                            <p>Cloud-based Jupyter notebooks with free GPU access — no setup needed.</p>
                            <a href="https://colab.research.google.com/" target="_blank" rel="noreferrer" className="btn btn-primary">Open Colab</a>
                        </div>
                        <div className='option'>
                            <h4>🌐 VS Code + Python</h4>
                            <p>VS Code with Python and Jupyter extensions for local development.</p>
                            <a href="https://code.visualstudio.com/download" target="_blank" rel="noreferrer" className="btn btn-primary">Download VS Code</a>
                        </div>
                    </div>

                    <h1>🎬 Step 2: Learn Machine Learning</h1>
                    <h3>Video Series: Krish Naik's ML Playlist</h3>
                    <p>Complete Krish Naik's comprehensive Machine Learning playlist covering supervised learning, unsupervised learning, and model evaluation.</p>
                    <a href="https://youtube.com/playlist?list=PLZoTAELRMXVPBTrWtJkn3wWQxZkmTXGwe" target="_blank" rel="noreferrer" className="btn btn-primary">▶️ Watch Krish Naik ML Series</a>
                    <div className='note-box note-info'>
                        <strong>📌 Note:</strong> Make sure you have a perfect mentor and team to guide and support you in learning ML. It's a complex field that benefits from collaboration.
                    </div>

                    <h1>💻 Step 3: Practice & Build Projects</h1>
                    <div className='resource-grid'>
                        <div className='resource-card'>
                            <h4>📊 Kaggle</h4>
                            <p>The largest ML community with datasets, competitions, and notebooks.</p>
                            <a href="https://www.kaggle.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">Explore Kaggle</a>
                        </div>
                        <div className='resource-card'>
                            <h4>📚 Scikit-learn Docs</h4>
                            <p>Official documentation for the most popular ML library in Python.</p>
                            <a href="https://scikit-learn.org/stable/" target="_blank" rel="noreferrer" className="btn btn-secondary">Read Docs</a>
                        </div>
                        <div className='resource-card'>
                            <h4>🧠 TensorFlow</h4>
                            <p>Google's open-source ML framework for deep learning.</p>
                            <a href="https://www.tensorflow.org/tutorials" target="_blank" rel="noreferrer" className="btn btn-secondary">Tutorials</a>
                        </div>
                    </div>

                    <h1>📅 Recommended Learning Timeline</h1>
                    <div className='timeline'>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 1-2: ML Fundamentals</h4><p>Types of ML, linear regression, gradient descent, and cost functions.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 3-4: Classification</h4><p>Logistic regression, decision trees, random forests, and SVM.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 5-6: Unsupervised Learning</h4><p>Clustering (K-Means), dimensionality reduction (PCA).</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 7-8: Model Evaluation</h4><p>Cross-validation, confusion matrix, ROC curves, and hyperparameter tuning.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 9-10: Advanced Topics</h4><p>Ensemble methods, feature engineering, and pipeline creation.</p></div></div>
                        <div className='timeline-item'><div className='timeline-dot'></div><div className='timeline-content'><h4>Week 11-14: Projects</h4><p>Build prediction models, participate in Kaggle competitions.</p></div></div>
                    </div>

                    <h1>💡 Pro Tips for Success</h1>
                    <ul className='tips-list'>
                        <li><strong>Master the Math:</strong> Linear algebra, calculus, and statistics are the foundations of ML.</li>
                        <li><strong>Start Simple:</strong> Begin with linear regression before jumping to deep learning.</li>
                        <li><strong>Use Kaggle:</strong> Practice with real datasets and learn from other data scientists.</li>
                        <li><strong>Understand Data:</strong> 80% of ML is data preprocessing — learn it well.</li>
                        <li><strong>Join Communities:</strong> Participate in ML communities and research groups.</li>
                    </ul>

                    <h1>🚀 What's Next?</h1>
                    <p>Once you understand ML fundamentals, you can explore:</p>
                    <ul className='next-steps'>
                        <li>🧠 <strong>Deep Learning:</strong> Neural networks with TensorFlow/PyTorch</li>
                        <li>👁️ <strong>Computer Vision:</strong> Image recognition and object detection</li>
                        <li>💬 <strong>NLP:</strong> Natural Language Processing and text analysis</li>
                        <li>📊 <strong>MLOps:</strong> Model deployment and monitoring in production</li>
                    </ul>
                </div>
            </CourseLayout>
        </div>
    )
}

export default ML
