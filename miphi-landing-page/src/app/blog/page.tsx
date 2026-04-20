'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../page.module.css';

export default function BlogPage() {
  return (
    <div className={styles.container} style={{ background: '#0a0a0a' }}>
      <nav className={styles.navbar} style={{ background: 'rgba(10, 10, 10, 0.8)' }}>
        <div className={styles.navContainer}>
          <Link href="/" className={styles.logo} style={{ textDecoration: 'none', color: '#fff', fontSize: '1.5rem', fontWeight: 900 }}>
            MIPHI AI
          </Link>
          <div className={styles.navLinks}>
            <Link href="/" className={styles.navLink}>Back to Home</Link>
          </div>
        </div>
      </nav>

      <main style={{ padding: '120px 24px', maxWidth: '800px', margin: '0 auto' }}>
        <article>
          <span className={styles.badge} style={{ margin: '0 0 24px 0' }}>BLOG POST</span>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '40px', lineHeight: 1.1 }}>
            Our Strategic Verticals: Bridging the Gap Between Learning and Engineering
          </h1>
          
          <div style={{ color: 'var(--secondary)', fontSize: '1.1rem', lineHeight: 1.8 }}>
            <p style={{ marginBottom: '32px' }}>
              At MIPHI and CubeAI, we believe that AI engineering is not just for the elite few. It is a fundamental skill set for the next decade of technology. To support this mission, we are officially focusing on three key verticals:
            </p>

            <section style={{ marginBottom: '60px' }}>
              <h2 style={{ color: '#fff', fontSize: '2rem', marginBottom: '16px' }}>1. Students Internship Program</h2>
              <p>
                Theory only takes you so far. Our internship program places students directly into real-world production environments. Using the aiDAPTIV+ platform, interns work on solving actual data engineering and model fine-tuning challenges, walking away with a portfolio that proves they can build, not just prompt.
              </p>
            </section>

            <section style={{ marginBottom: '60px' }}>
              <h2 style={{ color: '#fff', fontSize: '2rem', marginBottom: '16px' }}>2. Job Placement for Course Graduates</h2>
              <p>
                The biggest hurdle for new AI engineers is the first job. We don't just teach; we place. For students who have completed our intensive tracks, we provide direct connections to our network of high-growth tech partners lookings for engineers who understand the full AI infrastructure pipeline.
              </p>
            </section>

            <section style={{ marginBottom: '80px' }}>
              <h2 style={{ color: '#fff', fontSize: '2rem', marginBottom: '16px' }}>3. Executive Programs</h2>
              <p>
                Decision-makers need to understand AI beyond the hype. Our Executive Programs are designed for leadership teams who need to understand the architectural trade-offs, infrastructure costs, and deployment strategies of modern AI systems. We empower executives to lead their organizations' AI transformations with technical confidence.
              </p>
            </section>

            <div style={{ padding: '40px', background: 'rgba(0, 255, 102, 0.05)', borderRadius: '24px', border: '1px solid rgba(0, 255, 102, 0.2)', textAlign: 'center' }}>
              <h3 style={{ color: '#fff', marginBottom: '16px' }}>Ready to choose your vertical?</h3>
              <Link href="/#start" className={styles.btnPrimary} style={{ textDecoration: 'none', display: 'inline-flex' }}>
                Join the Program
              </Link>
            </div>
          </div>
        </article>
      </main>

      <footer style={{ padding: '60px 24px', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
        <p style={{ color: 'var(--secondary)', fontSize: '0.9rem' }}>&copy; 2026 CubeAI &bull; MIPHI AI PROGRAM</p>
      </footer>
    </div>
  );
}
