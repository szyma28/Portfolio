'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './SerceSyncCaseStudy.module.css';

export default function SerceSyncCaseStudy() {
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const sections = [
      'overview',
      'challenge',
      'contribution',
      'product-experience',
      'technical-delivery',
      'results',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-30% 0px -50% 0px',
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navItems = [
    { id: 'overview', num: '01', label: 'Overview' },
    { id: 'challenge', num: '02', label: 'Challenge' },
    { id: 'contribution', num: '03', label: 'My Contribution' },
    { id: 'product-experience', num: '04', label: 'Product Flow' },
    { id: 'technical-delivery', num: '05', label: 'Technical Delivery' },
    { id: 'results', num: '06', label: 'Results' },
  ];

  return (
    <div className={styles.caseStudyContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.brandGroup}>
          <div className={styles.logoWrapper}>
            <Image
              src="/assets/projects/sercesync/logo.png"
              alt="SerceSync Logo"
              fill
              sizes="76px"
              className="object-contain object-left"
              priority
            />
          </div>
        </div>

        <nav className={styles.nav} aria-label="Case Study Navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`${styles.navLink} ${activeSection === item.id ? styles.navLinkActive : ''}`}
              aria-current={activeSection === item.id ? 'location' : undefined}
              onClick={(e) => {
                const el = document.getElementById(item.id);
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: 'smooth' });
                  setActiveSection(item.id);
                }
              }}
            >
              <span className={styles.navNum}>{item.num}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </aside>

      <main className={styles.contentArea}>
        <section id="overview" className={styles.section}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroHeadline}>
                Building a care-home workflow reliability system.
              </h1>
              <p className={styles.heroSub}>
                <strong>Solo Full-Stack Engineer & UX Researcher</strong>
              </p>
              <p className={styles.bodyText}>
                SerceSync was my final-year dissertation project, but I treated it like a real software
                engineering problem. The goal was not just to create another care-record app, but to
                design a system that helps carers and nurses handle handovers, urgent tasks, resident
                context and manager visibility under real shift pressure.
              </p>
              <div className={styles.stackGroup}>
                <span className={styles.stackChip}>Flutter</span>
                <span className={styles.stackChip}>Dart</span>
                <span className={styles.stackChip}>NestJS</span>
                <span className={styles.stackChip}>TypeScript</span>
                <span className={styles.stackChip}>PostgreSQL</span>
                <span className={styles.stackChip}>Prisma</span>
                <span className={styles.stackChip}>Drift</span>
                <span className={styles.stackChip}>CI</span>
              </div>
            </div>

            <div className={styles.heroPhoneStage}>
              <div className={styles.heroPhoneFrame}>
                <Image
                  src="/assets/projects/sercesync/mobile-login.png"
                  alt="SerceSync mobile app login screen"
                  fill
                  sizes="180px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <hr className={styles.sectionDivider} />

        <section id="challenge" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNum}>02</span>
            <h2 className={styles.sectionTitle}>The Challenge</h2>
          </div>
          <p className={styles.bodyText}>
            The research pointed to a practical problem: care-home work is interruption-heavy, handover
            information is easy to miss, documentation can be duplicated, and poor connectivity can
            make staff unsure what has actually been saved.
          </p>
          <p className={styles.bodyText}>
            My questionnaire sample was small, so I treated the findings as signals rather than proof.
            Even so, they gave the project a clear direction: mandatory handover review, visible task
            priorities, resident context, bounded offline capture and manager-facing evidence.
          </p>
          <p className={styles.bodyText}>
            That meant narrowing the system around reliability. I avoided pretending that every care-home
            workflow could be solved in one dissertation and focused on the parts where software could
            make handover, accountability and evidence more dependable.
          </p>
        </section>

        <hr className={styles.sectionDivider} />

        <section id="contribution" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNum}>03</span>
            <h2 className={styles.sectionTitle}>My Contribution</h2>
          </div>
          <p className={styles.bodyText}>
            I owned the project end-to-end: research, product scope, UX, mobile app, manager web app,
            backend API, database model, offline sync boundaries, security hardening and verification.
            The strongest part of the project is that the design decisions and engineering constraints
            support the same story.
          </p>

          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <span className={styles.timelineStep}>01</span>
                <span className={styles.timelineTitle}>Researching the workflow</span>
              </div>
              <p className={styles.timelineDesc}>
                I turned care-home workflow research into a focused product scope around handover,
                interruptions, duplicate recording, task ambiguity and manager reporting.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <span className={styles.timelineStep}>02</span>
                <span className={styles.timelineTitle}>Designing the product spine</span>
              </div>
              <p className={styles.timelineDesc}>
                I designed the key flow around shift start, handover acknowledgement, priority tasks,
                resident context and interruption recovery rather than a generic dashboard-first app.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <span className={styles.timelineStep}>03</span>
                <span className={styles.timelineTitle}>Building the full stack</span>
              </div>
              <p className={styles.timelineDesc}>
                I implemented Flutter mobile and web clients backed by a NestJS API, PostgreSQL and Prisma,
                keeping workflow rules in the backend instead of scattering them across clients.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <span className={styles.timelineStep}>04</span>
                <span className={styles.timelineTitle}>Handling offline reality</span>
              </div>
              <p className={styles.timelineDesc}>
                I added bounded offline support for text-only notes and incidents using local storage,
                queued sync and visible pending, failed and conflict states.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <span className={styles.timelineStep}>05</span>
                <span className={styles.timelineTitle}>Hardening and verifying</span>
              </div>
              <p className={styles.timelineDesc}>
                I strengthened authentication, CORS, origin checks, uploads, CSV exports and audit events,
                then verified the system through API, mobile and web tests.
              </p>
            </div>
          </div>
        </section>

        <hr className={styles.sectionDivider} />

        <section id="product-experience" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNum}>04</span>
            <h2 className={styles.sectionTitle}>The Product Flow</h2>
          </div>
          <p className={styles.bodyText}>
            The mobile experience was designed around the start of a shift. Staff first understand their
            assignment, review the handover, then move into a task board where urgent work and interrupted
            documentation are surfaced clearly.
          </p>

          <div className={styles.mobileScreens}>
            <figure className={styles.mobileFigure}>
              <Image
                src="/assets/projects/sercesync/mobile-handover.png"
                alt="SerceSync mobile handover acknowledgement screen"
                width={1206}
                height={2622}
                sizes="(max-width: 768px) 80vw, 300px"
                className={styles.mobileScreenshot}
              />
              <figcaption className={styles.mobileCaption}>
                <span className={styles.mobileCaptionNum}>01</span>
                <span>
                  <strong>Mandatory handover</strong>
                  Staff see the live shift handover before entering the workspace, making the key context harder to skip.
                </span>
              </figcaption>
            </figure>

            <figure className={styles.mobileFigure}>
              <Image
                src="/assets/projects/sercesync/mobile-workspace.png"
                alt="SerceSync mobile priorities workspace"
                width={1206}
                height={2622}
                sizes="(max-width: 768px) 80vw, 300px"
                className={styles.mobileScreenshot}
              />
              <figcaption className={styles.mobileCaption}>
                <span className={styles.mobileCaptionNum}>02</span>
                <span>
                  <strong>Live priorities</strong>
                  The first workspace view surfaces urgent resident tasks, overdue work and upcoming care actions.
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        <hr className={styles.sectionDivider} />

        <section id="technical-delivery" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNum}>05</span>
            <h2 className={styles.sectionTitle}>Technical Delivery</h2>
          </div>
          <p className={styles.bodyText}>
            SerceSync was built as a multi-surface system: Flutter mobile for carers and nurses, Flutter
            web for managers, and a NestJS API enforcing authentication, workflow rules, reporting and
            audit-sensitive behaviour.
          </p>
          <p className={styles.bodyText}>
            The backend used PostgreSQL and Prisma for the data model. The mobile app used Drift for
            local cache and queued sync, but only for text-only notes and incidents. I intentionally kept
            medication actions, task mutation and media evidence online-only because pretending those were
            safely offline would make the project less credible.
          </p>
          <p className={styles.bodyText}>
            I also treated security as part of the product, not an afterthought: stricter CORS, origin
            checks for browser writes, route throttling, upload restrictions, CSV formula neutralisation,
            audit logging and fail-fast JWT configuration.
          </p>

          <figure className={styles.managerFigure}>
            <Image
              src="/assets/projects/sercesync/manager-dashboard-live.png"
              alt="SerceSync manager dashboard showing live staffing coverage across floors"
              width={3558}
              height={1990}
              sizes="(max-width: 768px) 100vw, 820px"
              className={styles.managerImage}
            />
            <figcaption className={styles.productCaption}>
              <span className={styles.productCaptionNum}>01</span>
              <span>
                <strong>Manager dashboard</strong>
                The manager view summarises live staffing, active floors and operational status from the API.
              </span>
            </figcaption>
          </figure>

          <figure className={styles.managerFigure}>
            <Image
              src="/assets/projects/sercesync/manager-reporting.png"
              alt="SerceSync manager reporting screen with CQC evidence pack and CSV exports"
              width={1440}
              height={980}
              sizes="(max-width: 768px) 100vw, 820px"
              className={styles.managerImage}
            />
            <figcaption className={styles.productCaption}>
              <span className={styles.productCaptionNum}>02</span>
              <span>
                <strong>Evidence exports</strong>
                Reporting turns incidents, medication audit data and shift summaries into manager-ready CSV outputs.
              </span>
            </figcaption>
          </figure>
        </section>

        <hr className={styles.sectionDivider} />

        <section id="results" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNum}>06</span>
            <h2 className={styles.sectionTitle}>What I Delivered</h2>
          </div>
          <p className={styles.bodyText}>
            The final result was a scenario-evaluated prototype that demonstrates product thinking,
            full-stack engineering and careful technical boundaries. It is not a clinical product or
            certified eMAR replacement, and I would not describe it as production-ready without live-care
            validation.
          </p>

          <div className={styles.resultsGrid}>
            <div className={styles.resultList}>
              <div className={styles.resultItem}>
                <span className={styles.resultItemIcon}>✔</span>
                <p className={styles.resultItemText}>
                  <strong>A working mobile workspace:</strong> Login, handover acknowledgement, priorities,
                  residents, notes, incidents and medication-round prototype workflows.
                </p>
              </div>
              <div className={styles.resultItem}>
                <span className={styles.resultItemIcon}>✔</span>
                <p className={styles.resultItemText}>
                  <strong>A manager web surface:</strong> Session recovery, live dashboard context,
                  resident management, reporting and CSV export workflows.
                </p>
              </div>
              <div className={styles.resultItem}>
                <span className={styles.resultItemIcon}>✔</span>
                <p className={styles.resultItemText}>
                  <strong>Bounded offline support:</strong> Cache-first reads and queued sync for text-only
                  notes and incidents, with visible sync states and clear online-only boundaries.
                </p>
              </div>
              <div className={styles.resultItem}>
                <span className={styles.resultItemIcon}>✔</span>
                <p className={styles.resultItemText}>
                  <strong>101 verified tests:</strong> 17 API unit tests, 42 API e2e tests, 14 mobile tests
                  and 28 web tests passed during the implementation audit.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
