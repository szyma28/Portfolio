'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './MiribethCaseStudy.module.css';

export default function MiribethCaseStudy() {
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const sections = [
      'overview',
      'challenge',
      'contribution',
      'mobile-experience',
      'aws-website',
      'results'
    ];

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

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
    { id: 'mobile-experience', num: '04', label: 'Mobile App' },
    { id: 'aws-website', num: '05', label: 'AWS Website' },
    { id: 'results', num: '06', label: 'Results' }
  ];

  return (
    <div className={styles.caseStudyContainer}>
      {/* Sticky Sidebar Navigation */}
      <aside className={styles.sidebar}>
        <div className={styles.brandGroup}>
          <div className={styles.logoWrapper}>
            <Image
              src="/assets/projects/miribeth/logo.png"
              alt="Miribeth Logo"
              fill
              sizes="120px"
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

      {/* Main Content Area */}
      <main className={styles.contentArea}>
        
        {/* 1. OVERVIEW */}
        <section id="overview" className={styles.section}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroHeadline}>
                Setting up foundations for a property-tech startup.
              </h1>
              <p className={styles.heroSub}>
                <strong>Lead Frontend Engineer & Lead UX/UI</strong>
              </p>
              <p className={styles.bodyText}>
                This was my favourite project from my degree. Miribeth came to UWE looking for students to work with. In a group of six, we acted as both IT consultants and software engineers - translating an ambitious startup vision into a realistic scope, then designing, building, testing and deploying a working product foundation.{' '}
                <a
                  href="https://www.miribeth.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                >
                  Visit Miribeth.com
                </a>
              </p>
              <div className={styles.stackGroup}>
                <span className={styles.stackChip}>React Native</span>
                <span className={styles.stackChip}>TypeScript</span>
                <span className={styles.stackChip}>Django</span>
                <span className={styles.stackChip}>PostgreSQL</span>
                <span className={styles.stackChip}>AWS</span>
                <span className={styles.stackChip}>Veriff</span>
                <span className={styles.stackChip}>Jira</span>
                <span className={styles.stackChip}>GitHub Actions</span>
              </div>
            </div>
            
            <div className={styles.heroImageContainer}>
              <Image
                src="/assets/projects/miribeth/team-launch.jpg"
                alt="The Miribeth project team presenting the completed product at UWE Launch Space"
                fill
                sizes="(max-width: 900px) calc(100vw - 64px), 700px"
                className="object-cover"
                priority
              />
            </div>
          </div>

        </section>

        <hr className={styles.sectionDivider} />

        {/* 2. CHALLENGE */}
        <section id="challenge" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNum}>02</span>
            <h2 className={styles.sectionTitle}>The Challenge</h2>
          </div>
          <p className={styles.bodyText}>
            Miribeth had an ambitious idea: a platform designed to support renters on their journey towards home ownership. 
            The original vision included everything from identity and credit checks to landlord tools and AI-powered support. 
            It was exciting, but far too much for a team of six students to build properly within one academic year.
          </p>
          <div className={styles.accentQuote}>
            &ldquo;The first valuable engineering decision was deciding what not to build.&rdquo;
          </div>
          <p className={styles.bodyText}>
            Our first challenge was deciding what the product actually needed to prove. Working with the client, we narrowed 
            the scope to a secure foundation: user authentication, verified onboarding, renter profiles, Veriff identity checks 
            and automated deployment.
          </p>
          <p className={styles.bodyText}>
            Features such as landlord management, live Experian checks and AI interactions were documented for future 
            development. This allowed us to deliver something focused, testable and genuinely useful rather than a collection 
            of unfinished features.
          </p>
        </section>

        <hr className={styles.sectionDivider} />

        {/* 3. MY CONTRIBUTION */}
        <section id="contribution" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNum}>03</span>
            <h2 className={styles.sectionTitle}>My Contribution</h2>
          </div>
          <p className={styles.bodyText}>
            I started the project as Lead Frontend Engineer and Lead UX/UI, but my role grew as the product developed. 
            Alongside designing and building the mobile experience, I became involved in integration and QA across both 
            the frontend and backend. I also independently designed, built and deployed Miribeth&apos;s public website on AWS.
          </p>

          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <span className={styles.timelineStep}>01</span>
                <span className={styles.timelineTitle}>Understanding the users</span>
              </div>
              <p className={styles.timelineDesc}>
                I led the early UX research, studied competing products and mapped the journey from creating an account to becoming a verified renter.
              </p>
            </div>
            
            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <span className={styles.timelineStep}>02</span>
                <span className={styles.timelineTitle}>Designing the experience</span>
              </div>
              <p className={styles.timelineDesc}>
                I turned our research into wireframes and high-fidelity designs in Figma, establishing a consistent visual direction for the mobile app and public website.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <span className={styles.timelineStep}>03</span>
                <span className={styles.timelineTitle}>Building the frontend</span>
              </div>
              <p className={styles.timelineDesc}>
                I helped establish the React Native architecture and built core user flows, including authentication, profile management, account recovery and secure session storage.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <span className={styles.timelineStep}>04</span>
                <span className={styles.timelineTitle}>Integration and QA</span>
              </div>
              <p className={styles.timelineDesc}>
                As the frontend and backend came together, I tested complete user journeys and traced problems across both sides of the system. This helped us resolve authentication, API-contract and deep-linking issues that isolated tests had missed.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <span className={styles.timelineStep}>05</span>
                <span className={styles.timelineTitle}>Integrating identity verification</span>
              </div>
              <p className={styles.timelineDesc}>
                I implemented the Veriff verification experience and tested the full process on physical iOS devices, including camera permissions, callbacks and failed verification states.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <span className={styles.timelineStep}>06</span>
                <span className={styles.timelineTitle}>Taking Miribeth online</span>
              </div>
              <p className={styles.timelineDesc}>
                Outside the main application, I independently designed and built Miribeth&apos;s public website. I then moved the client from GoDaddy to AWS, configuring the domain, hosting and serverless registration functionality.
              </p>
            </div>
          </div>

        </section>

        <hr className={styles.sectionDivider} />

        {/* 4. MOBILE EXPERIENCE */}
        <section id="mobile-experience" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNum}>04</span>
            <h2 className={styles.sectionTitle}>The Mobile Experience</h2>
          </div>
          <p className={styles.bodyText}>
            I led the UX/UI direction for the mobile application and helped turn our early user journeys into a working 
            React Native experience. The interface was designed to introduce Miribeth&apos;s purpose clearly, then give renters 
            a simple and familiar route into their account.
          </p>

          <div className={styles.mobileScreens}>
            <figure className={styles.mobileFigure}>
              <video
                src="/assets/projects/miribeth/app-onboarding.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Miribeth mobile app onboarding journey"
                className={`${styles.mobileScreenshot} ${styles.mobileDeviceFrame}`}
              />
              <figcaption className={styles.mobileCaption}>
                <span className={styles.mobileCaptionNum}>01</span>
                <span>
                  <strong>Introducing the product</strong>
                  The opening flow explains Miribeth&apos;s purpose before asking the renter to create an account.
                </span>
              </figcaption>
            </figure>

            <figure className={styles.mobileFigure}>
              <Image
                src="/assets/projects/miribeth/app-login-device.png"
                alt="Miribeth mobile app login screen"
                width={886}
                height={1920}
                sizes="(max-width: 768px) 80vw, 300px"
                className={`${styles.mobileScreenshot} ${styles.mobileDeviceFrame}`}
              />
              <figcaption className={styles.mobileCaption}>
                <span className={styles.mobileCaptionNum}>02</span>
                <span>
                  <strong>Secure account access</strong>
                  A familiar sign-in and recovery path gives returning users a clear route back into the app.
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        <hr className={styles.sectionDivider} />

        {/* 5. AWS WEBSITE */}
        <section id="aws-website" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNum}>05</span>
            <h2 className={styles.sectionTitle}>Taking Miribeth Online</h2>
          </div>
          <p className={styles.bodyText}>
            Alongside the mobile application, Miribeth needed a public website that could explain the idea to potential renters 
            and investors. I took ownership of this independently, designing and building the site as well as creating the 
            registration process for people interested in the product.
          </p>

          <div className={`${styles.heroImageContainer} ${styles.websiteImageContainer}`}>
            <Image
              src="/assets/projects/miribeth/interest-registration.png"
              alt="Miribeth website interest registration page"
              fill
              className="object-contain"
            />
          </div>

          <p className={styles.bodyText}>
            The client&apos;s existing setup was managed through GoDaddy. I moved the domain and hosting infrastructure to AWS, 
            configuring Route 53, CloudFront and S3 to serve the website securely and reliably.
          </p>

          <p className={styles.bodyText}>
            The registration form used API Gateway and a Node.js Lambda function to process submissions. Each registration 
            was stored in DynamoDB, while Amazon SES notified the Miribeth team of new interest. This gave the client a 
            low-cost system that could begin collecting real users without adding traffic or complexity to the main Django application.
          </p>
        </section>

        <hr className={styles.sectionDivider} />

        {/* 6. RESULTS */}
        <section id="results" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNum}>06</span>
            <h2 className={styles.sectionTitle}>What We Delivered</h2>
          </div>
          <p className={styles.bodyText}>
            By the end of the project, we had turned Miribeth&apos;s broad startup idea into a working and tested product 
            foundation. We delivered it on schedule, the client formally accepted it and told us that the result had 
            exceeded their expectations.
          </p>

          <div className={styles.resultsGrid}>
            <div className={styles.resultList}>
              <div className={styles.resultItem}>
                <span className={styles.resultItemIcon}>✔</span>
                <p className={styles.resultItemText}>
                  <strong>A working mobile foundation:</strong> The application supported secure account creation, 
                  authentication, profile management, account recovery and Veriff identity verification.
                </p>
              </div>
              <div className={styles.resultItem}>
                <span className={styles.resultItemIcon}>✔</span>
                <p className={styles.resultItemText}>
                  <strong>Tested across the stack:</strong> The final system was supported by 133 backend tests and 17 
                  frontend tests, covering the Django APIs and core mobile behaviour.
                </p>
              </div>
              <div className={styles.resultItem}>
                <span className={styles.resultItemIcon}>✔</span>
                <p className={styles.resultItemText}>
                  <strong>Complete user journeys:</strong> I led end-to-end testing across registration, authentication, 
                  profile management and identity verification. I also tested the Veriff camera and callback flows on a 
                  physical iOS device.
                </p>
              </div>
              <div className={styles.resultItem}>
                <span className={styles.resultItemIcon}>✔</span>
                <p className={styles.resultItemText}>
                  <strong>A live public website:</strong> Miribeth left the project with an AWS-hosted website capable of 
                  explaining the product, collecting registrations and notifying the team when someone expressed interest.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
