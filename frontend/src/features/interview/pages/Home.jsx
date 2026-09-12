import React, {useState,useRef} from 'react'
import "../style/Home.scss"
import { useInterview } from '../hooks/useinterview'
import { useAuth } from '../../auth/hooks/useAuth'
import { Link, useNavigate } from 'react-router'

const Home = () => {
     const {loading, generateReport}=useInterview()
    const {handleLogout}=useAuth()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [resumeFile, setResumeFile] = useState(null)
    const [resumeError, setResumeError] = useState("")
    const resumeInputRef=useRef()

    const navigate=useNavigate()

    const handleLogoutClick=async()=>{
        await handleLogout()
        navigate("/login")
    }

    const handleGenerateReport=async()=>{
        if (!resumeFile) {
            setResumeError("Please choose a PDF resume before generating your plan.")
            return
        }

        try {
            const data=await generateReport({jobDescription,selfDescription,resumeFile})
            navigate(`/interview/${data._id}`)
        } catch (error) {
            setResumeError("The resume could not be uploaded. Please try again.")
        }
    }

    const handleResumeChange=(event)=>{
        const file=event.target.files?.[0]
        setResumeError("")

        if (!file) {
            setResumeFile(null)
            return
        }

        if (file.type !== "application/pdf") {
            setResumeFile(null)
            event.target.value=""
            setResumeError("Please upload a PDF file.")
            return
        }

        if (file.size > 3 * 1024 * 1024) {
            setResumeFile(null)
            event.target.value=""
            setResumeError("Your resume must be smaller than 3MB.")
            return
        }

        setResumeFile(file)
    }


  return (
        <main className="home">
            <header className="home-header">
                <a className="brand" href="/" aria-label="InterviewPlan home">
                    <span className="brand-mark" aria-hidden="true">✦</span>
                    <span>Interview<span>Plan</span></span>
                </a>
                <p className="brand-tagline">Your personalized interview preparation assistant</p>
                <nav className="home-account-actions" aria-label="Account actions">
                    <Link className="saved-reports-link" to="/saved-reports">
                        <span aria-hidden="true">▧</span>
                        Saved Reports
                    </Link>
                    <button className="logout-button" type="button" onClick={handleLogoutClick}>
                        <span aria-hidden="true">⇥</span>
                        Logout
                    </button>
                </nav>
            </header>

            <div className="home-content">
                <section className="intro-row" aria-labelledby="page-title">
                    <div className="intro-copy">
                        <h1 id="page-title">Create Your Custom <span>Interview Plan</span></h1>
                        <p>Share your job description, self-description and resume, and get a personalized<br className="desktop-break" /> interview plan with relevant questions, skill gaps and a study roadmap.</p>
                    </div>
                    <div className="benefits" aria-label="Interview plan benefits">
                        <div className="benefit"><span className="benefit-icon">◎</span><span>Role-specific<br />questions</span></div>
                        <div className="benefit"><span className="benefit-icon">▱</span><span>Identify<br />skill gaps</span></div>
                        <div className="benefit"><span className="benefit-icon">▣</span><span>Day-wise<br />preparation plan</span></div>
                        <div className="benefit"><span className="benefit-icon">ϟ</span><span>Boost your<br />confidence</span></div>
                    </div>
                </section>

                <section className="interview-input-group" aria-label="Interview plan details">
                    <div className="input-panel job-panel">
                        <div className="panel-heading">
                            <span className="panel-icon blue-icon" aria-hidden="true">▤</span>
                            <div><h2>Job Description</h2><p>Paste the job description for the role you're applying to.</p></div>
                        </div>
                        <div className="field-wrap large-field">
                            <textarea 
                                onChange={(e)=>{setJobDescription(e.target.value)}}
                            name="jobDescription" id="jobDescription" maxLength="5000" placeholder="e.g. We are looking for a Backend Software Engineer with 1+ years of experience in Node.js, Express, MongoDB, and REST APIs..." />
                            <span className="character-count">0/5000</span>
                        </div>
                    </div>

                    <div className="input-panel details-panel">
                        <div className="panel-section resume-section">
                            <div className="panel-heading">
                                <span className="panel-icon teal-icon" aria-hidden="true">▤</span>
                                <div><h2>Resume</h2><p>Upload your resume as a PDF.</p></div>
                            </div>
                            <label className={`file-drop ${resumeFile ? "file-selected" : ""}`} htmlFor="resume">
                                <span className="upload-icon" aria-hidden="true">⇧</span>
                                <strong>{resumeFile ? resumeFile.name : "Drag & drop your resume here"}</strong>
                                <span>{resumeFile ? `${(resumeFile.size / (1024 * 1024)).toFixed(2)} MB • PDF selected` : "or click to browse"}</span>
                                <small><span aria-hidden="true">▧</span> PDF <i>•</i> Max 3MB</small>
                            </label>
                            <input ref={resumeInputRef} hidden onChange={handleResumeChange} type="file" name="resume" id="resume" accept="application/pdf,.pdf" />
                            {resumeError && <p className="resume-error" role="alert">{resumeError}</p>}
                        </div>

                        <div className="panel-section self-section">
                            <div className="panel-heading">
                                <span className="panel-icon purple-icon" aria-hidden="true">♙</span>
                                <div><h2>Self Description</h2><p>Tell us about yourself, your skills, experience and career goals.</p></div>
                            </div>
                            <div className="field-wrap self-field">
                                <textarea 
                                    onChange={(e)=>{setSelfDescription(e.target.value)}}
                                name="selfDescription" id="selfDescription" maxLength="2000" placeholder="e.g. I'm a passionate software developer with a strong interest in building scalable systems. I have 2 years of experience in full-stack web development..." />
                                <span className="character-count">0/2000</span>
                            </div>
                        </div>

                        <button 
                            onClick={handleGenerateReport}
                        className="generate-button" type="button" disabled={loading}><span aria-hidden="true">✦</span> {loading ? "Generating..." : "Generate Interview Plan"} <b aria-hidden="true">→</b></button>
                    </div>
                </section>
            </div>
    </main>
    )
}

export default Home