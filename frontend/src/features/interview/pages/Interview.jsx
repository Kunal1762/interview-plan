import React, { useState,useEffect } from 'react'
import "../../../features/interview/style/Interview.scss"
import { useInterview } from '../hooks/useinterview'
import { useNavigate,useParams,Link } from 'react-router'


// const report = {
//   matchScore: 85,
//   technicalQuestions: [
//     {
//       question: "In your LogSentinel project, you built a 3-service microservice system using React, Node.js, and FastAPI. How did these services communicate with each other, and how would you redesign this communication to ensure fault tolerance and high performance if traffic scaled 100x?",
//       intent: "To assess the candidate's understanding of microservice architecture, API communication protocols, and strategies for scaling backend services.",
//       answer: "The candidate should explain the current implementation (likely synchronous REST over HTTP). For scaling, they should discuss shifting to asynchronous communication using a message broker (like RabbitMQ or Apache Kafka) for non-blocking tasks. They should also touch upon implementing API gateways, load balancing, service discovery, and circuit breaker patterns to prevent cascading failures."
//     },
//     {
//       question: "Your DataPulse project processes e-commerce transactions using PostgreSQL. If write operations surge dramatically, what steps would you take to optimize database ingestion performance, and how would you configure indexing to not hurt write speed?",
//       intent: "To evaluate the candidate's knowledge of relational database optimization, transaction handling, indexing tradeoffs, and high-volume data ingestion.",
//       answer: "The candidate should talk about using bulk insert operations (e.g., PostgreSQL COPY instead of multi-row INSERTs), connection pooling (e.g., PgBouncer), and temporarily disabling non-essential indexes during bulk loads. They should explain that indexes speed up reads but slow down writes, and suggest partitioning tables by date or using a staging table model to isolate heavy write traffic."
//     },
//     {
//       question: "The Backend Engineer role highly values Java/Spring Boot and caching. Since your primary background is in Python/FastAPI and Node.js, how would you implement a distributed caching layer using Redis to optimize a slow database query?",
//       intent: "To test the candidate's adaptability, conceptual understanding of caching patterns (Redis), and readiness to adopt the preferred tech stack.",
//       answer: "The candidate should explain the Cache-Aside (Lazy Loading) pattern: first check Redis for the key; if missed, query the database, write the result to Redis with a Time-To-Live (TTL), and return the data. They should discuss eviction policies (like LRU) and cache invalidation strategies to prevent stale data."
//     }
//   ],
//   behavioralQuestions: [
//     {
//       question: "The Backend team moves fast and requires adapting to new stacks like Java/Spring Boot. Describe a time when you had to learn a completely new framework or tool rapidly to build a feature or project.",
//       intent: "To evaluate learning agility, resourcefulness, and self-motivation in a fast-paced environment.",
//       answer: "The candidate should use the STAR method to describe learning a tool like Airflow or FastAPI from scratch. They should detail their structured approach (reading official docs, building small proof-of-concepts, debugging errors) and highlight the successful outcome (e.g., automated e-commerce data validation pipeline)."
//     },
//     {
//       question: "In your DataPulse project, how did you establish data quality checks? Can you describe a scenario where your pipeline failed due to bad data, and how you troubleshot and communicated the resolution?",
//       intent: "To understand the candidate's sense of ownership, debugging methodology, and communication skills during system failures.",
//       answer: "The candidate should describe how their Airflow workflow captured errors, how logs helped pinpoint the bad payload, and how they automated notifications (e.g., Slack or email alerts). They should emphasize proactively updating validation logic to prevent future failures and keeping relevant team members informed."
//     }
//   ],
//   skillGaps: [
//     { skill: "Java & Spring Boot Framework", severity: "high" },
//     { skill: "Docker & Containerization", severity: "medium" },
//     { skill: "Redis & Caching Strategies", severity: "medium" },
//     { skill: "CI/CD & Automated Backend Testing", severity: "medium" }
//   ],
//   preparationPlan: [
//     { day: 1, focus: "Java and Spring Boot Fundamentals", tasks: ["Learn basic Java syntax and Object-Oriented programming concepts as applied in Java.", "Set up a simple Spring Boot project using Spring Initializr.", "Create a simple REST Controller with GET and POST endpoints."] },
//     { day: 2, focus: "Database Integration with Spring Boot", tasks: ["Connect Spring Boot to a PostgreSQL database using Spring Data JPA.", "Implement CRUD operations on a sample entity (e.g., 'Product' or 'User').", "Understand the difference between JPA, Hibernate, and JDBC."] },
//     { day: 3, focus: "Caching Concepts and Redis Integration", tasks: ["Study Cache-Aside, Write-Through, and Cache Invalidation strategies.", "Set up a local Redis instance using Docker or direct installation.", "Configure Redis in a Spring Boot application to cache high-latency API responses."] },
//     { day: 4, focus: "Docker and Containerization Basics", tasks: ["Write a Dockerfile to containerize a Spring Boot application.", "Write a docker-compose.yml file to spin up both the application and a PostgreSQL database.", "Practice running, stopping, and viewing logs of multi-container systems."] },
//     { day: 5, focus: "Advanced System Design & REST Best Practices", tasks: ["Review REST API design rules (versioning, correct HTTP methods, status codes).", "Study basic system design patterns: Load balancers, API gateways, and rate limiters.", "Understand synchronous vs asynchronous patterns in microservices."] },
//     { day: 6, focus: "Automated Testing & CI/CD Pipelines", tasks: ["Learn how to write Unit Tests using JUnit and Mockito in Java.", "Understand integration testing with Testcontainers or H2 database.", "Learn the basics of building a simple CI/CD workflow using GitHub Actions to run tests automatically on push."] },
//     { day: 7, focus: "Mock Interviews & Behavioral Preparation", tasks: ["Practice explaining the LogSentinel and DataPulse architectures using architectural diagrams.", "Prepare behavioral answers following the STAR format, focusing on ownership, adaptability, and teamwork.", "Review core Computer Science fundamentals (OS concurrency, multi-threading, and TCP/IP basics)."] }
//   ]
// }

const Interview = () => {
  const [activeTab, setActiveTab] = useState("technical")
  const [openQuestion, setOpenQuestion] = useState(0)
  const {report,getReportById}=useInterview()
  const {interviewId}=useParams()
  const {loading}=useInterview()

  useEffect(()=>{
    if(interviewId){
      getReportById(interviewId)

    }
  },[interviewId])

  if(loading || !report){
    return <p>Loading your report</p>
  }

  const questions = activeTab === "technical" ? report.technicalQuestions : report.behavioralQuestions

  return (
    <main className="interview-report">
      <aside className="report-sidebar">
        <a className="report-brand" href="/" aria-label="InterviewPlan home">
          <span className="report-brand-mark" aria-hidden="true">✦</span>
          <span>Interview<span>Plan</span></span>
        </a>

        <nav className="report-navigation" aria-label="Report navigation">
          <a href="/" className="report-nav-item"><span aria-hidden="true">⌂</span>Home</a>
          <a href="/" className="report-nav-item"><span aria-hidden="true">⌘</span>Analyze</a>
          <a href="#technical-questions" className="report-nav-item active"><span aria-hidden="true">▤</span>Interview Report</a>
          <Link to="/saved-reports" className="report-nav-item"><span aria-hidden="true">▧</span>Saved Reports</Link>
          <a href="#profile" className="report-nav-item"><span aria-hidden="true">♙</span>Profile</a>
        </nav>

        <button className="sign-out" type="button"><span aria-hidden="true">⇥</span>Sign out</button>
      </aside>

      <section className="report-main">
        <header className="report-topbar">
          <button className="account-menu" type="button" aria-label="Open account menu">
            <span className="account-avatar">K</span>
            <span aria-hidden="true">⌄</span>
          </button>
        </header>

        <div className="report-content">
          <div className="report-heading">
            <a href="/" className="back-link">← <span>Back to Dashboard</span></a>
            <h1>Interview Report</h1>
            <p>Based on your resume, self-description and the target job description.</p>
          </div>

          <div className="report-grid">
            <div className="report-primary">
              <div className="report-tabs" role="tablist" aria-label="Interview report sections">
                <button className={`report-tab ${activeTab === "technical" ? "active" : ""}`} type="button" role="tab" aria-selected={activeTab === "technical"} onClick={() => setActiveTab("technical")}><span aria-hidden="true">&lt;/&gt;</span>Technical Questions</button>
                <button className={`report-tab ${activeTab === "behavioral" ? "active" : ""}`} type="button" role="tab" aria-selected={activeTab === "behavioral"} onClick={() => setActiveTab("behavioral")}><span aria-hidden="true">♙</span>Behavioral Questions</button>
                <button className={`report-tab ${activeTab === "preparation" ? "active" : ""}`} type="button" role="tab" aria-selected={activeTab === "preparation"} onClick={() => setActiveTab("preparation")}><span aria-hidden="true">▣</span>Preparation Plan</button>
              </div>

              {activeTab === "technical" && <section className="report-card question-card" id="technical-questions" aria-labelledby="technical-title">
                <div className="card-heading">
                  <div className="card-title"><span className="section-icon blue-section-icon" aria-hidden="true">&lt;/&gt;</span><h2 id="technical-title">Technical Questions</h2></div>
                  <button className="question-filter" type="button">All Questions <span aria-hidden="true">⌄</span></button>
                </div>
                <div className="question-list">
                  {questions.map((item, index) => (
                    <article className={`question-item ${openQuestion === index ? "expanded" : ""}`} key={item.question}>
                      <button className="question-row" type="button" onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)}>
                        <span className="question-number">{index + 1}</span><span className="question-text">{item.question}</span><span className="question-chevron" aria-hidden="true">{openQuestion === index ? "⌃" : "›"}</span>
                      </button>
                      {openQuestion === index && <div className="question-details"><div><strong>Intent</strong><p>{item.intent}</p></div><div><strong>Suggested Answer</strong><p>{item.answer}</p></div></div>}
                    </article>
                  ))}
                </div>
              </section>}

              {activeTab === "behavioral" && <section className="report-card question-card" aria-labelledby="behavioral-title">
                <div className="card-heading">
                  <div className="card-title"><span className="section-icon purple-section-icon" aria-hidden="true">♙</span><h2 id="behavioral-title">Behavioral Questions</h2></div>
                </div>
                <div className="question-list">
                  {questions.map((item, index) => (
                    <article className={`question-item ${openQuestion === index ? "expanded" : ""}`} key={item.question}>
                      <button className="question-row" type="button" onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)}>
                        <span className="question-number">{index + 1}</span><span className="question-text">{item.question}</span><span className="question-chevron" aria-hidden="true">{openQuestion === index ? "⌃" : "›"}</span>
                      </button>
                      {openQuestion === index && <div className="question-details"><div><strong>Intent</strong><p>{item.intent}</p></div><div><strong>Suggested Answer</strong><p>{item.answer}</p></div></div>}
                    </article>
                  ))}
                </div>
              </section>}

              {activeTab === "preparation" && <section className="report-card question-card" aria-labelledby="preparation-plan-title">
                <div className="card-heading">
                  <div className="card-title"><span className="section-icon blue-section-icon" aria-hidden="true">▣</span><h2 id="preparation-plan-title">Preparation Plan</h2></div>
                </div>
                <div className="preparation-list">
                  {report.preparationPlan.map((item) => <article className="plan-item" key={item.day}><span className="plan-day">{item.day}</span><div><h3>Day {item.day} - {item.focus}</h3><ul>{item.tasks.map((task) => <li key={task}>{task}</li>)}</ul></div></article>)}
                </div>
              </section>}
            </div>

            <aside className="report-secondary">
              <section className="report-card score-card" aria-labelledby="score-title">
                <div className="score-ring" aria-label={`Match score ${report.matchScore} out of 100`}><span>{report.matchScore}</span><small>/100</small></div>
                <div><h2 id="score-title">Match Score</h2><p>Based on your skills, experience and the job description.</p></div>
              </section>

              <section className="report-card side-card" aria-labelledby="gaps-title">
                <div className="side-card-heading"><div className="card-title"><span className="section-icon blue-section-icon" aria-hidden="true">▥</span><h2 id="gaps-title">Skill Gaps</h2></div><span className="side-count">{report.skillGaps.length} gaps</span></div>
                <div className="gap-list">{report.skillGaps.map((gap) => <div className="gap-item" key={gap.skill}><div><strong>{gap.skill}</strong><p>Identified as a development area.</p></div><span className={`severity ${gap.severity}`}>{gap.severity}</span></div>)}</div>
              </section>

              <section className="report-card side-card preparation-card" aria-labelledby="preparation-title">
                <div className="side-card-heading"><div className="card-title"><span className="section-icon blue-section-icon" aria-hidden="true">▣</span><h2 id="preparation-title">Preparation Plan</h2></div><span className="side-count">{report.preparationPlan.length} days</span></div>
                <div className="mini-plan">{report.preparationPlan.map((item) => <div className="mini-plan-item" key={item.day}><span>{item.day}</span><div><strong>Day {item.day} - {item.focus}</strong><p>{item.tasks[0]}</p></div></div>)}</div>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Interview