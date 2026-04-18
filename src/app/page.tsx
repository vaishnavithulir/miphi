import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <main className={styles.hero}>
        <div className={`${styles.badge} animate-fade-in`}>Now accepting high-intent partners</div>
        <h1 className={`${styles.title} animate-fade-in`}>
          Engineering the <span className={styles.gradientText}>Future of Intelligence</span>
        </h1>
        <p className={`${styles.subtitle} animate-fade-in`}>
          MiPhi AI is a boutique engineering studio specializing in high-performance agentic systems and bespoke LLM integrations for industry leaders.
        </p>
        
        <div className={`${styles.btnGroup} animate-fade-in`}>
          <button className={styles.btnPrimary}>Book a Discovery Call</button>
          <button className={styles.btnSecondary}>Explore Our Work</button>
        </div>
      </main>

      <div className="marquee-container">
        <div className="marquee-content">
          <div className="marquee-item">RELIANCE INDUSTRIES</div>
          <div className="marquee-item">TATA MOTORS</div>
          <div className="marquee-item">ADANI GROUP</div>
          <div className="marquee-item">HDFC BANK</div>
          <div className="marquee-item">INFOSYS</div>
          <div className="marquee-item">MAHINDRA</div>
          {/* Repeat for seamless loop */}
          <div className="marquee-item">RELIANCE INDUSTRIES</div>
          <div className="marquee-item">TATA MOTORS</div>
          <div className="marquee-item">ADANI GROUP</div>
          <div className="marquee-item">HDFC BANK</div>
          <div className="marquee-item">INFOSYS</div>
          <div className="marquee-item">MAHINDRA</div>
        </div>
      </div>

      <section className={styles.grid}>
        <div className={styles.card}>
          <div className={`${styles.cardIcon} neon-text`} style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚡</div>
          <h3 className={styles.cardTitle}>Agentic Systems</h3>
          <p className={styles.cardDesc}>
            Autonomous agents that don't just chat, but execute complex workflows across your entire tech stack.
          </p>
        </div>
        <div className={styles.card}>
          <div className={`${styles.cardIcon} neon-text`} style={{ fontSize: '2rem', marginBottom: '1rem' }}>🛡️</div>
          <h3 className={styles.cardTitle}>Private LLMs</h3>
          <p className={styles.cardDesc}>
            Custom-trained models hosted on your own infrastructure for maximum security and data privacy.
          </p>
        </div>
        <div className={styles.card}>
          <div className={`${styles.cardIcon} neon-text`} style={{ fontSize: '2rem', marginBottom: '1rem' }}>📊</div>
          <h3 className={styles.cardTitle}>Semantic Data layers</h3>
          <p className={styles.cardDesc}>
            Bridge the gap between raw data and actionable intelligence with high-fidelity vector databases.
          </p>
        </div>
      </section>

      <footer style={{ padding: '40px 24px', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
        <p>&copy; 2026 MiPhi AI Studio. All rights reserved.</p>
      </footer>
    </div>
  );
}
