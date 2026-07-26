'use client';

import React, { useState } from 'react';

const NOTES = {
  about: {
    navigationTitle: 'About Me',
    title: 'About me and this website',
  },
  capabilities: {
    navigationTitle: 'Things I Can Do',
    title: 'Things I Can Do',
  },
  experience: {
    title: 'Experience',
  },
};

export default function NotesApp() {
  const [activeNote, setActiveNote] = useState('about');
  const note = NOTES[activeNote];

  return (
    <div className="notes-app">
      <aside
        className="notes-sidebar"
        aria-label="Notes folders"
        style={{
          backdropFilter: 'blur(14px) saturate(140%)',
          WebkitBackdropFilter: 'blur(14px) saturate(140%)',
        }}
      >
        <div className="notes-sidebar-heading">iCloud</div>
        <nav className="notes-folder-list" aria-label="About Me sections">
          {Object.entries(NOTES).map(([id, item]) => (
            <button
              key={id}
              type="button"
              className={`notes-folder ${activeNote === id ? 'active' : ''}`}
              aria-pressed={activeNote === id}
              onClick={() => setActiveNote(id)}
            >
              <span>{item.navigationTitle ?? item.title}</span>
              <span className="notes-folder-count">1</span>
            </button>
          ))}
        </nav>
      </aside>

      <article className="notes-editor">
        <header className="notes-editor-header">
          <h1>{note.title}</h1>
        </header>

        {activeNote === 'about' ? (
          <div className="notes-document">
            <p className="notes-lead">
              I&apos;m Eryk Szymanski, a graduate software engineer with a First-Class
              BSc in Software Engineering for Business from UWE Bristol.
            </p>
            <p>
              I like taking an uncertain idea, working out what is genuinely useful,
              and turning it into a tested product. My experience spans frontend,
              backend, mobile, cloud deployment, UX/UI and the integration work that
              connects them.
            </p>
            <p>
              The idea behind this site is to fill up the desktop space as I finish
              more projects, learn new things and further my career.
            </p>
            <h2>My interests outside of software engineering</h2>
            <ul className="notes-icon-list notes-interest-list">
              <li><span aria-hidden="true">&#9758;</span>Various genres of music</li>
              <li><span aria-hidden="true">&#9758;</span>Visiting new countries</li>
              <li><span aria-hidden="true">&#9758;</span>Video games</li>
              <li><span aria-hidden="true">&#9758;</span>Comic books</li>
              <li><span aria-hidden="true">&#9758;</span>Taking photos</li>
              <li><span aria-hidden="true">&#9758;</span>Editing photos</li>
              <li><span aria-hidden="true">&#9758;</span>My girlfriend</li>
              <li><span aria-hidden="true">&#9758;</span>The pub</li>
              <li><span aria-hidden="true">&#9758;</span>Sports on the tele</li>
              <li><span aria-hidden="true">&#9758;</span>Movies</li>
              <li><span aria-hidden="true">&#9758;</span>TV shows</li>
            </ul>
          </div>
        ) : activeNote === 'capabilities' ? (
          <div className="notes-document">
            <ul className="notes-icon-list notes-capabilities-list">
              <li><span aria-hidden="true">&#9758;</span>Anything</li>
              <li><span aria-hidden="true">&#9758;</span>Build full-stack web applications, mobile applications and REST APIs</li>
              <li><span aria-hidden="true">&#9758;</span>Connect frontend, backend, databases and third-party services into one working product</li>
              <li><span aria-hidden="true">&#9758;</span>Design offline-first workflows with visible synchronisation and conflict states</li>
              <li><span aria-hidden="true">&#9758;</span>Work with TypeScript, JavaScript, Dart, Java, Python, SQL and HTML/CSS</li>
              <li><span aria-hidden="true">&#9758;</span>Build with React, React Native, Next.js, Node.js, NestJS and Flutter</li>
              <li><span aria-hidden="true">&#9758;</span>Develop services with Django REST Framework and Spring Boot</li>
              <li><span aria-hidden="true">&#9758;</span>Model data with PostgreSQL and Prisma, or SQLite and Drift</li>
              <li><span aria-hidden="true">&#9758;</span>Design and integrate REST APIs</li>
              <li><span aria-hidden="true">&#9758;</span>Implement JWT authentication, role-based access control and audit logging</li>
              <li><span aria-hidden="true">&#9758;</span>Handle secure file uploads, CSV exports and data validation</li>
              <li><span aria-hidden="true">&#9758;</span>Deploy systems with AWS, Docker, GitHub Actions and CI/CD</li>
              <li><span aria-hidden="true">&#9758;</span>Work with Route 53, CloudFront, S3, API Gateway, Lambda, DynamoDB and SES</li>
              <li><span aria-hidden="true">&#9758;</span>Write unit, integration, API and end-to-end tests with Jest, Supertest, Flutter Test and JUnit 5</li>
              <li><span aria-hidden="true">&#9758;</span>Trace defects across frontend and backend systems and take work through integration and QA</li>
              <li><span aria-hidden="true">&#9758;</span>Research users, define requirements and translate findings into product decisions</li>
              <li><span aria-hidden="true">&#9758;</span>Design interfaces, user flows, wireframes and prototypes in Figma</li>
              <li><span aria-hidden="true">&#9758;</span>Work with Agile, Jira, UML, BPMN and DMN</li>
              <li><span aria-hidden="true">&#9758;</span>Lead frontend and UX/UI delivery within a multidisciplinary team</li>
              <li><span aria-hidden="true">&#9758;</span>Build with the OpenAI API, local LLMs, tool calling and structured outputs</li>
              <li><span aria-hidden="true">&#9758;</span>Work with RAG, vector search and workflow automation using Camunda 8</li>
            </ul>
          </div>
        ) : (
          <div className="notes-document notes-experience">
            <section>
              <div className="notes-experience-period">Dec 2025 — May 2026</div>
              <h2>Solo Full-Stack Engineer</h2>
              <h3>SerceSync</h3>
              <p>
                Architected Flutter mobile and web applications with a NestJS REST API,
                PostgreSQL and Prisma. Built offline synchronisation, security controls,
                audit features and 101 passing tests across the system.
              </p>
            </section>

            <section>
              <div className="notes-experience-period">Nov 2025 — Apr 2026</div>
              <h2>Lead Frontend Engineer &amp; Lead UX/UI</h2>
              <h3>Miribeth</h3>
              <p>
                Led Figma and React Native/TypeScript delivery in a six-person
                consultancy team, expanding into frontend and backend integration and
                QA. Independently rebuilt the client website and migrated it from
                GoDaddy to an AWS serverless platform.
              </p>
            </section>

            <section>
              <div className="notes-experience-period">Jul 2023 — Present</div>
              <h2>Sales &amp; Buys Assistant</h2>
              <h3>CeX Bristol</h3>
              <p>
                Test traded-in technology, support customers in person and through
                eCommerce, and train new starters. Contributed to the store&apos;s
                turnaround into a consistent top-10 national performer.
              </p>
            </section>

            <section>
              <div className="notes-experience-period">Graduated Jul 2026</div>
              <h2>First-Class BSc (Hons)</h2>
              <h3>Software Engineering for Business — UWE Bristol</h3>
              <p>
                Studied software development, information systems, consultancy,
                collaboration, data structures and algorithms, databases, ethics and
                professional practice.
              </p>
            </section>
          </div>
        )}
      </article>
    </div>
  );
}
