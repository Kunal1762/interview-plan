import React, { useEffect } from "react"
import { Link } from "react-router"
import "../style/SavedReports.scss"
import { useInterview } from "../hooks/useinterview"

const SavedReports = () => {
    const { loading, reports, getReports } = useInterview()

    useEffect(() => {
        getReports()
    }, [])

    return (
        <main className="saved-reports">
            <header className="saved-reports-header">
                <Link className="saved-brand" to="/" aria-label="InterviewPlan home">
                    <span className="saved-brand-mark" aria-hidden="true">✦</span>
                    <span>Interview<span>Plan</span></span>
                </Link>
                <Link className="saved-back-link" to="/">← Back to Dashboard</Link>
            </header>

            <section className="saved-reports-content" aria-labelledby="saved-reports-title">
                <div className="saved-reports-heading">
                    <div>
                        <p className="saved-eyebrow">YOUR INTERVIEW HISTORY</p>
                        <h1 id="saved-reports-title">Saved Reports</h1>
                        <p>Review your previous interview plans and continue preparing.</p>
                    </div>
                    <Link className="new-report-button" to="/">+ New Interview Plan</Link>
                </div>

                {loading && <p className="saved-status">Loading saved reports...</p>}

                {!loading && reports.length === 0 && (
                    <div className="saved-empty-state">
                        <span aria-hidden="true">▤</span>
                        <h2>No saved reports yet</h2>
                        <p>Generate your first interview plan to see it here.</p>
                        <Link to="/" className="new-report-button">Create Interview Plan</Link>
                    </div>
                )}

                {!loading && reports.length > 0 && (
                    <div className="saved-report-list">
                        {reports.map((report) => (
                            <article className="saved-report-card" key={report._id}>
                                <div className="saved-report-card-icon" aria-hidden="true">▤</div>
                                <div className="saved-report-card-body">
                                    <div className="saved-report-card-topline">
                                        <h2>{report.title || "Interview Report"}</h2>
                                        <span className="saved-score">{report.matchScore ?? "--"}<small>/100</small></span>
                                    </div>
                                    <p className="saved-job-description">{report.jobDescription || "No job description provided."}</p>
                                    <p className="saved-date">Created {report.createdAt ? new Date(report.createdAt).toLocaleDateString() : "Recently"}</p>
                                </div>
                                <Link className="view-report-link" to={`/interview/${report._id}`}>View Report <span aria-hidden="true">→</span></Link>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    )
}

export default SavedReports
