"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroImages = [
    "/hero-1.png",
    "/hero-2.png",
    "/hero-3.png",
    "/hero-4.png",
    "/hero-5.png"
  ];

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isModalOpen]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          <div className={styles.logoContainer}>
            <Image src="/nav-logo-2.jpg" alt="MiPhi" width={220} height={100} priority style={{ objectFit: 'contain', margin: '0 -40px' }} />
            <span style={{ color: 'rgba(0, 0, 0, 0.4)', fontSize: '2rem', fontWeight: 300 }}>&times;</span>
            <Image src="/nav-logo-3.jpg" alt="Hyper Cognitive" width={160} height={100} priority style={{ objectFit: 'contain', margin: '0 -30px' }} />
            <span style={{ color: 'rgba(0, 0, 0, 0.4)', fontSize: '2rem', fontWeight: 300 }}>&times;</span>
            <Image src="/nav-logo-1.jpg" alt="CubeAI Solutions" width={160} height={60} priority style={{ objectFit: 'contain' }} />
          </div>
          <div className={`${styles.navLinks} ${isMenuOpen ? styles.menuOpen : ""}`}>
            <a href="#problem" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Real Problem</a>
            <a href="#journey" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Learning Journey</a>
            <a href="#platform" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Platform</a>
          </div>
          <div className={styles.navRight}>
            <button onClick={() => { setIsModalOpen(true); setIsMenuOpen(false); }} className={styles.navBtn}>APPLY NOW</button>
            <button className={styles.menuIcon} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <div className={`${styles.bar} ${isMenuOpen ? styles.bar1 : ""}`}></div>
              <div className={`${styles.bar} ${isMenuOpen ? styles.bar2 : ""}`}></div>
              <div className={`${styles.bar} ${isMenuOpen ? styles.bar3 : ""}`}></div>
            </button>
          </div>
        </div>
      </nav>

      <header className={styles.heroCenter}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>MIPHI AI PROGRAM</div>
            <h1 className={styles.titleStacked}>
              You Don't Just<br />Learn AI.<br />
              <span className={styles.accentText}>You Build It.</span>
            </h1>
            
            <div className={styles.heroTextCenter}>
              <p className={styles.heroMainDesc}>
                From raw data to a deployed AI system real infrastructure, real models, real results.
              </p>
              <div className={styles.heroSubDesc}>
                <p>Most courses teach you to use AI tools.</p>
                <p><strong>This program teaches you to engineer AI systems</strong></p>
              </div>
            </div>

            <div className={styles.btnGroup} style={{ marginTop: '30px', gap: '20px', flexWrap: 'nowrap', alignItems: 'center' }}>
              <button className={styles.heroCta} onClick={() => setIsModalOpen(true)}>
                ENROLL NOW
              </button>
              <a href="#tracks" className={styles.btnSecondary}>
                Choose Your Track
              </a>
            </div>

            <div className={styles.heroFooter}>
              &bull; 1-WEEK &bull; 1-MONTH &bull; 3-MONTH PROGRAMS
            </div>
          </div>
          <div className={styles.heroImage}>
            {heroImages.map((src, index) => (
              <Image 
                key={src}
                src={src} 
                alt={`AI Robot ${index + 1}`} 
                width={600} 
                height={600} 
                priority={index === 0}
                className={`${styles.carouselImage} ${index === currentImageIndex ? styles.active : ''}`}
                style={{ 
                  filter: 'drop-shadow(0 0 30px rgba(0, 255, 102, 0.2))',
                  height: 'auto'
                }} 
              />
            ))}
          </div>
        </div>
      </header>

      <main>
        {/* Section 01 */}
        <section className={styles.section} id="problem" style={{ flexDirection: 'column' }}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge}>01 THE REAL PROBLEM</span>
            <h2 className={styles.cardTitle}>
              Everyone is taking AI courses. Almost nobody is building AI systems.
            </h2>
            <p className={styles.cardDesc}>
              The AI industry doesn't need more people who can prompt ChatGPT. It needs engineers who understand the full pipeline:
            </p>
          </div>
          <div className={styles.splitCard}>
            <div className={styles.splitContent}>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
                {['How data is collected, cleaned, and structured for training',
                  'How language models are fine-tuned for specific domains',
                  'INSERT_IMAGE',
                  'How retrieval systems are built to extend model knowledge',
                  'How AI agents are designed to reason and take action',
                  'How production systems are containerized and deployed'].map((item, i) => (
                  item === 'INSERT_IMAGE' ? (
                    <div key="mobile-img" className={styles.mobileOnlyImage}>
                      <Image src="/problem-bg.png" alt="Engineering" width={400} height={300} style={{ objectFit: 'contain' }} />
                    </div>
                  ) : (
                    <li key={i} style={{ marginBottom: '0.75rem', display: 'flex', gap: '12px' }}>
                      <span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> {item}
                    </li>
                  )
                ))}
              </ul>
              <p style={{ fontWeight: 700, color: 'var(--accent)' }}>That is exactly what this program delivers.</p>
            </div>
            <div className={`${styles.splitImage} ${styles.desktopOnlyImage}`}>
              <Image src="/problem-bg.png" alt="Engineering Problem" width={600} height={800} style={{ objectFit: 'contain' }} />
            </div>
          </div>
        </section>

        {/* Section 02 */}
        <section className={styles.section} id="different" style={{ flexDirection: 'column' }}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge}>02 WHAT MAKES THIS DIFFERENT</span>
            <h2 className={styles.cardTitle}>
              Real Systems. Real Infrastructure. Not Slides.
            </h2>
            <p className={styles.cardDesc}>
              Most AI workshops walk you through tools and theory. You leave with notes and no code that runs in the real world.
            </p>
          </div>
          <div className={styles.splitCard}>
            <div className={styles.splitContent}>
              <p style={{ marginBottom: '1.5rem', textAlign: 'center' }}>The MIPHI AI PROGRAM is built around one principle:</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '2rem', textAlign: 'center' }}>
                Every concept you learn, you immediately build.
              </p>
              <p className={styles.cardDesc} style={{ marginBottom: '2rem' }}>
                You work inside CubeAI's aiDAPTIV+ platform an integrated environment for dataset creation, model fine-tuning, and inference all on a single unified system. No cloud bills. No infrastructure chaos. No waiting.
              </p>

              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--foreground)' }}>The aiDAPTIV+ Advantage</h3>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
                {[
                  ['Build and fine-tune models ', 'locally no', ' GPU cloud required'],
                  ['Dataset generator, fine-tuning engine, and ', 'inference all', ' in one place'],
                  'INSERT_IMAGE',
                  ['Run concurrent model experiments on consumer hardware', '', ''],
                  ['Deploy models on-premise with full control', '', ''],
                  ['Powered by ', 'Phison built', ' for real AI engineering workflows']
                ].map((textParts, i) => (
                  textParts === 'INSERT_IMAGE' ? (
                    <div key="mobile-img-2" className={styles.mobileOnlyImage}>
                      <Image src="/ai-infrastructure.png" alt="Infrastructure" width={400} height={300} style={{ objectFit: 'contain' }} />
                    </div>
                  ) : (
                    <li key={i} style={{ marginBottom: '0.75rem', display: 'flex', gap: '12px', fontSize: '0.9rem' }}>
                      <span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> 
                      <span>{textParts[0]}{textParts[1]}{textParts[2]}</span>
                    </li>
                  )
                ))}
              </ul>
              <p style={{ fontStyle: 'italic', color: 'var(--secondary)', marginBottom: '2rem' }}>You don't configure tools. You build systems.</p>
            </div>
            <div className={`${styles.splitImage} ${styles.desktopOnlyImage}`}>
              <Image src="/ai-infrastructure.png" alt="AI Infrastructure" width={600} height={800} style={{ objectFit: 'contain' }} />
            </div>
          </div>
        </section>


        
        {/* Section 03 - The Learning Journey */}
        <section className={styles.section} id="journey" style={{ flexDirection: 'column' }}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge}>03 THE LEARNING JOURNEY</span>
            <h2 className={styles.cardTitle}>
              One Flow. End to End.
            </h2>
            <p className={styles.cardDesc}>
              Every track flows through the same industrial engineering pipeline:
            </p>
          </div>
          <div className={styles.card}>

            <div className={styles.stepList}>
              {[
                {
                  step: "1",
                  title: "Data Engineering & Dataset Creation",
                  desc: "AI is only as good as the data it learns from. You source, clean, and structure domain-specific datasets using CubeAI's Dataset Generator ready for fine-tuning from day one.",
                  img: "/step1.png"
                },
                {
                  step: "2",
                  title: "Transformers & Model Fine-Tuning",
                  desc: "Go inside the architecture. Understand how transformer-based language models work, why attention changed everything, and how to adapt pre-trained models for your specific use case inside aiDAPTIV+.",
                  img: "/step2.png"
                },
                {
                  step: "3",
                  title: "Evaluation & Prompt Engineering",
                  desc: "A model that works in training means nothing if it fails in the real world. Evaluate outputs with standard benchmarks, craft high-performance prompts, and tune generation parameters for consistent results.",
                  img: "/step3.png"
                },
                {
                  step: "4",
                  title: "Retrieval-Augmented Generation (RAG)",
                  desc: "Language models have knowledge cutoffs. RAG solves that. Build retrieval pipelines chunk documents, create vector embeddings, store in FAISS or Chroma, and retrieve context at inference time inside aiDAPTIV+ Prosuite.",
                  img: "/step4.png"
                },
                {
                  step: "5",
                  title: "Agentic AI with LangChain",
                  desc: "Models that respond are useful. Models that reason and act are powerful. Build AI agents using LangChain chains, memory, tools, and orchestrated workflows driven by your fine-tuned model.",
                  img: "/step5.png"
                },
                {
                  step: "6",
                  title: "Deployment & Production",
                  desc: "Containerize with Docker. Build a Flask backend. Manage versions with Git. Deploy on aiDAPTIV+. This is where your project stops being code and becomes a real, running system.",
                  img: "/step6.png"
                }
              ].map((s, index) => (
                <div key={s.step} className={styles.stepRow} style={{ flexDirection: index % 2 === 0 ? 'row' : 'row-reverse', textAlign: 'left', gap: '60px' }}>
                  <div className={styles.stepCard} style={{ flex: 1.3 }}>
                    <div className={styles.stepNumber}>{s.step}</div>
                    <h3 className={styles.cardTitle} style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>{s.title}</h3>
                    <div className={styles.mobileOnlyImage} style={{ marginBottom: '15px' }}>
                      <Image src={s.img} alt={s.title} width={380} height={220} style={{ objectFit: 'contain', borderRadius: '12px' }} />
                    </div>
                    <p className={styles.cardDesc}>{s.desc}</p>
                  </div>
                  <div className={`${styles.stepImagePlaceholder} ${styles.desktopOnlyImage}`} style={{ flex: 0.7, display: 'flex', justifyContent: 'center' }}>
                    <Image src={s.img} alt={s.title} width={380} height={380} style={{ objectFit: 'contain', borderRadius: '24px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 04 - Program Tracks */}
        <section className={styles.section} id="tracks" style={{ flexDirection: 'column' }}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge}>04 PROGRAM TRACKS</span>
            <h2 className={styles.cardTitle}>
              Pick Your Depth. Every Track Delivers the Full Pipeline.
            </h2>
          </div>
          <div className={styles.card}>
            
            <div className={styles.trackGrid}>
              {/* 1-Week */}
              <div className={styles.trackCard}>
                <div className={styles.trackHeader}>
                  <span className={styles.trackType}>1-Week Intensive</span>
                  <h3 className={styles.trackTitle}>Zero to Deployed</h3>
                  <p className={styles.trackSubtitle}>The fastest path to a complete AI system. Designed for professionals and fast learners.</p>
                </div>
                <div className={styles.trackContent}>
                  <p style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '16px' }}>What you build:</p>
                  <ul className={styles.trackList}>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Day 1: Dataset creation & preprocessing</li>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Day 2: Fine-tune open-source LLM on aiDAPTIV+</li>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Day 3: Evaluate & Prompt Engineering templates</li>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Day 4: Build RAG pipeline with vector search</li>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Day 5: LangChain agent with memory & core model</li>
                  </ul>
                </div>
                <div className={styles.trackCapstone}>
                  <strong style={{ color: 'var(--accent)' }}>Capstone:</strong> Fully containerized, deployed AI application on aiDAPTIV+.
                </div>
              </div>

              {/* 1-Month */}
              <div className={styles.trackCard}>
                <div className={styles.trackHeader}>
                  <span className={styles.trackType}>1-Month Program</span>
                  <h3 className={styles.trackTitle}>Data Science to AI Eng</h3>
                  <p className={styles.trackSubtitle}>Solid foundations in data science, ML, and modern AI culminating in production deployment.</p>
                </div>
                <div className={styles.trackContent}>
                  <p style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '16px' }}>Month breakdown:</p>
                  <ul className={styles.trackList}>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Week 1: AI foundations & CubeAI Dataset Generator</li>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Week 2: Classical ML algorithms & feature engineering</li>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Week 3: Deep Learning with PyTorch & Transformers</li>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Week 4: LLM Fine-tuning & Docker deployment</li>
                  </ul>
                </div>
                <div className={styles.trackCapstone}>
                  <strong style={{ color: 'var(--accent)' }}>Capstone:</strong> End-to-end AI system from dataset to deployed agentic app.
                </div>
              </div>

              {/* 3-Month */}
              <div className={styles.trackCard}>
                <div className={styles.trackHeader}>
                  <span className={styles.trackType}>3-Month Master</span>
                  <h3 className={styles.trackTitle}>Complete Engineering Track</h3>
                  <p className={styles.trackSubtitle}>The most rigorous path covering every layer from statistical foundations to LLM fine-tuning.</p>
                </div>
                <div className={styles.trackContent}>
                  <p style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '16px' }}>Three-month structure:</p>
                  <ul className={styles.trackList}>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Month 1: Python for Data Science & Math/Stats</li>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Month 2: Advanced DL, CV with CNNs, & GANs</li>
                    <li className={styles.trackListItem}><span className="neon-text" style={{ fontSize: '1.2rem' }}>&bull;</span> Month 3: LLM Tuning, RAG, MLOps (Docker, MLflow)</li>
                  </ul>
                </div>
                <div className={styles.trackCapstone}>
                  <strong style={{ color: 'var(--accent)' }}>Capstone:</strong> Professionally deployed, domain-specific AI app with documentation.
                </div>
              </div>
            </div>
            
            <p style={{ marginTop: '40px', textAlign: 'center', fontStyle: 'italic', color: 'var(--secondary)', fontSize: '0.8rem' }}>
              Limited seats per cohort. Real hardware. Real mentorship.
            </p>
          </div>
        </section>




        {/* Section 05 - What You Actually Build */}
        <section className={styles.section} id="capstone" style={{ flexDirection: 'column' }}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge}>05 WHAT YOU ACTUALLY BUILD</span>
            <h2 className={styles.cardTitle}>
              Your Capstone Project Is Not a Demo. It Is a Deployed System.
            </h2>
            <p className={styles.cardDesc}>
              Every track ends with the same capstone requirement because the output matters, not just the learning.
            </p>
          </div>
          <div className={styles.splitCard}>
            <div className={styles.splitContent}>
              
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
                {[
                  'A domain-specific dataset, built and validated from scratch',
                  'A fine-tuned language model trained on your data using aiDAPTIV+',
                  'INSERT_IMAGE',
                  'A retrieval-augmented generation pipeline connected to your model',
                  'An agentic AI application with reasoning, memory, and tool use',
                  'A Dockerized, deployable system running on CubeAI\'s aiDAPTIV+ platform'
                ].map((item, i) => (
                  item === 'INSERT_IMAGE' ? (
                    <div key="mobile-img-05" className={styles.mobileOnlyImage}>
                      <Image src="/capstone.png" alt="Production AI System" width={400} height={300} style={{ objectFit: 'contain' }} />
                    </div>
                  ) : (
                    <li key={i} style={{ marginBottom: '1rem', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                      <span className="neon-text" style={{ fontSize: '1.2rem' }}>✓</span>
                      <span style={{ fontSize: '1rem' }}>{item}</span>
                    </li>
                  )
                ))}
              </ul>

              <div style={{ padding: '24px', background: 'rgba(0, 255, 102, 0.05)', borderRadius: '12px', borderLeft: '4px solid var(--accent)' }}>
                <p style={{ fontWeight: 700, color: '#fff' }}>
                  You walk away with a project that runs in production. Something you built, not downloaded.
                </p>
              </div>
            </div>
            <div className={`${styles.splitImage} ${styles.desktopOnlyImage}`}>
              <Image 
                src="/capstone.png" 
                alt="Production AI System Dashboard" 
                width={600} 
                height={800} 
                style={{ objectFit: 'contain' }} 
              />
            </div>
          </div>
        </section>

        {/* Section 06 - Who This Is For */}
        <section className={styles.section} id="audience" style={{ flexDirection: 'column' }}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge}>06 WHO THIS IS FOR</span>
            <h2 className={styles.cardTitle}>
              This Program Is Built For People Who Want to Build.
            </h2>
          </div>
          <div className={styles.splitCard}>
            <div className={styles.splitContent}>
              
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
                {[
                  'Developers who want to move from using AI to engineering AI systems',
                  'Data professionals ready to go deeper into LLMs and agentic workflows',
                  'INSERT_IMAGE',
                  'CS graduates/postgraduates wanting industry-ready skills beyond the classroom',
                  'Tech professionals making the transition into AI engineering roles',
                  'Builders and founders who need to understand AI at the infrastructure level'
                ].map((item, i) => (
                  item === 'INSERT_IMAGE' ? (
                    <div key="mobile-img-06" className={styles.mobileOnlyImage}>
                      <Image src="/audience.png" alt="Collaborating" width={400} height={300} style={{ objectFit: 'contain' }} />
                    </div>
                  ) : (
                    <li key={i} style={{ marginBottom: '1rem', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                      <span className="neon-text" style={{ fontSize: '1.2rem' }}>•</span>
                      <span style={{ fontSize: '1.1rem' }}>{item}</span>
                    </li>
                  )
                ))}
              </ul>

              <div style={{ padding: '24px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px', border: '1px solid var(--border)', marginBottom: '32px' }}>
                <p style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>
                  You do not need to be an AI expert to start. You need to be serious about building.
                </p>
                <p style={{ fontStyle: 'italic', color: 'var(--secondary)', fontSize: '0.9rem' }}>
                  If you're here to learn theory, this is not for you. If you're here to build keep reading.
                </p>
              </div>
            </div>
            <div className={`${styles.splitImage} ${styles.desktopOnlyImage}`}>
              <Image 
                src="/audience.png" 
                alt="AI Engineers Collaborating" 
                width={600} 
                height={800} 
                style={{ objectFit: 'contain' }} 
              />
            </div>
          </div>
        </section>

        {/* Section 07 - THE PLATFORM */}
        <section className={styles.section} id="platform" style={{ flexDirection: 'column' }}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge}>07 THE PLATFORM</span>
            <h2 className={styles.cardTitle}>
              aiDAPTIV+ The Infrastructure You Train On.
            </h2>
            <p className={styles.cardDesc}>
              aiDAPTIV+ is CubeAI's unified AI development environment purpose-built for the complete workflow from data to deployment.
            </p>
          </div>
          <div className={styles.splitCard}>
            <div className={styles.splitContent}>

              <div className={styles.grid} style={{ gridTemplateColumns: '1fr', gap: '32px', marginBottom: '3rem' }}>
                {[
                  { title: 'Dataset Generator', desc: 'Create structured, high-quality training data without writing scripts.', img: '/step1.png' },
                  { title: 'Integrated Fine-Tuning', desc: 'Run model training directly inside the platform, no cloud required.', img: '/step2.png' },
                  'INSERT_IMAGE',
                  { title: 'aiDAPTIV+ Cache', desc: 'Enables concurrent model training and inference on consumer hardware.', img: '/step4.png' }
                ].map((f, i) => (
                  f === 'INSERT_IMAGE' ? (
                    <div key="mobile-img-07" className={styles.mobileOnlyImage}>
                      <Image src="/ai-infrastructure.png" alt="Platform" width={400} height={300} style={{ objectFit: 'contain' }} />
                    </div>
                  ) : (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                      <div style={{ flexShrink: 0, width: '48px', height: '48px', background: 'rgba(0, 255, 102, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(0, 255, 102, 0.2)' }}>
                        <Image src={f.img} alt={f.title} width={30} height={30} style={{ objectFit: 'contain' }} />
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '4px', color: '#fff' }}>{f.title}</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>{f.desc}</p>
                      </div>
                    </div>
                  )
                ))}
              </div>

              <div style={{ padding: '24px', background: 'rgba(0, 255, 102, 0.05)', borderRadius: '20px', border: '1px solid rgba(0, 255, 102, 0.2)' }}>
                <p style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700, lineHeight: '1.5' }}>
                  aiDAPTIV+ replaces the entire fragmented AI stack with one environment. Spend time building, not configuring.
                </p>
              </div>
            </div>
            <div className={`${styles.splitImage} ${styles.desktopOnlyImage}`}>
              <Image 
                src="/ai-infrastructure.png" 
                alt="aiDAPTIV+ Infrastructure" 
                width={600} 
                height={800} 
                style={{ objectFit: 'contain' }} 
              />
            </div>
          </div>
        </section>

        {/* Section 08 - START BUILDING */}
        <section className={styles.section} id="start" style={{ flexDirection: 'column' }}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge}>08 START BUILDING</span>
            <h2 className={styles.cardTitle}>
              The Best Engineers Don't Wait For Permission to Start.
            </h2>
            <p className={styles.cardDesc}>
              Select your track. Reserve your seat from our limited monthly cohort. Start building the future of AI.
            </p>
          </div>
          <div className={styles.splitCard}>
            <div className={styles.splitContent}>
              
              <div className={styles.grid} style={{ gridTemplateColumns: '1fr', gap: '20px', marginBottom: '1.5rem' }}>
                {[
                  { title: '1-Week Intensive', desc: 'Zero to Deployed. Complete. Fast.' },
                  { title: '1-Month Foundations', desc: 'Step-by-step from data to production.' },
                  { title: '3-Month Master Program', desc: 'The complete AI engineering curriculum.' }
                ].map((path, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '16px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <div style={{ flexShrink: 0, width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent)' }}></div>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', color: '#fff' }}>{path.title}</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>{path.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.mobileOnlyImage} style={{ marginBottom: '2rem' }}>
                <Image src="/capstone.png" alt="Start Building" width={400} height={250} style={{ objectFit: 'contain' }} />
              </div>

              <button className={styles.btnPrimary} onClick={() => setIsModalOpen(true)} style={{ width: '100%', fontSize: '1.2rem', padding: '24px' }}>
                Start Building
              </button>
            </div>
            <div className={`${styles.splitImage} ${styles.desktopOnlyImage}`}>
              <Image 
                src="/capstone.png" 
                alt="Start Building" 
                width={600} 
                height={800} 
                style={{ objectFit: 'contain' }} 
              />
            </div>
          </div>
        </section>

        {/* Section 09 - OUR FOCUS VERTICALS */}
        <section className={styles.section} id="verticals" style={{ flexDirection: 'column', marginBottom: '100px' }}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge}>09 OUR FOCUS VERTICALS</span>
            <h2 className={styles.cardTitle}>
              Specialized Pathways for Every Stage of Your Career.
            </h2>
            <p className={styles.cardDesc}>
              We've tailored our programs to meet the specific needs of students and seasoned executives alike.
            </p>
          </div>
          
          <div className={styles.grid} style={{ maxWidth: '1200px' }}>
            {[
              {
                title: "Students Internship Program",
                desc: "Gain hands-on experience by working on real-world AI projects inside CubeAI's infrastructure. Perfect for building a high-impact portfolio.",
                icon: "🎓"
              },
              {
                title: "Job Placement Program",
                desc: "For students who have completed their coursework and are ready to transition into industry roles. We provide the bridge to high-growth AI engineering jobs.",
                icon: "💼"
              },
              {
                title: "Executive Programs",
                desc: "Strategic AI training for leadership. Understand the infrastructure, costs, and decision-making frameworks needed to lead AI transformations.",
                icon: "🚀"
              }
            ].map((v, i) => (
              <div key={i} className={styles.smallCard} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '20px' }}>{v.icon}</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: '#fff' }}>{v.title}</h3>
                <p style={{ color: 'var(--secondary)', lineHeight: '1.6' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer style={{ padding: '80px 24px 40px', background: 'var(--background)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className={styles.footerLogos}>
              <Image src="/logo-miphi-white.png" alt="MiPhi" width={300} height={100} priority />
              <span className={styles.footerX}>&times;</span>
              <Image src="/logo-hyper-white.png" alt="Hyper Cognitive" width={300} height={100} priority />
              <span className={styles.footerX}>&times;</span>
              <Image src="/logo-cubeai-merged.png" alt="CubeAI Solutions" width={300} height={100} priority />
            </div>
            <p className={styles.footerText} style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>
              CubeAI &bull; Powered by Phison &bull; AI Engineering Programs
            </p>
            <p className={styles.footerText} style={{ fontSize: '0.9rem', color: 'var(--secondary)', display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <span>aiDAPTIV+</span>
              <span>aiDAPTIV+ Prosuite</span>
              <span>CubeAI Dataset Generator</span>
              <span>CubeAI CLI</span>
            </p>
          </div>
          
          <div style={{ marginTop: '60px', fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.3)', textAlign: 'center' }}>
            &copy; 2026 CubeAI. All rights reserved.
          </div>
        </div>
      </footer>

      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setIsModalOpen(false)}>&times;</button>
            <div className={styles.modalHeader} style={{ paddingTop: '40px' }}>
              <h2 className={styles.modalTitle}>MIPHI AI PROGRAM</h2>
              <p className={styles.modalSubtitle}>Secure your seat in the MIPHI AI engineering cohort.</p>
            </div>
            <form className={styles.regForm} onSubmit={(e) => { e.preventDefault(); alert('Registration sent. Our engineers will reach out shortly.'); setIsModalOpen(false); }}>
              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
              <div className={styles.formGroup}>
                <label>Email Address</label>
                <input type="email" placeholder="john@company.ai" required />
              </div>
              <div className={styles.formGroup}>
                <label>LinkedIn Profile</label>
                <input type="url" placeholder="https://linkedin.com/in/..." required />
              </div>
              <div className={styles.formGroup}>
                <label>Select Your Track</label>
                <select required>
                  <option value="">Choose your path...</option>
                  <option value="1w">1-WEEK: Zero to Deployed</option>
                  <option value="1m">1-MONTH: Data Science to AI Eng</option>
                  <option value="3m">3-MONTH: Complete Engineering Master</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Your Current Role</label>
                <input type="text" placeholder="e.g. Frontend Developer, CS Student, etc." required />
              </div>
              <button type="submit" className={styles.btnPrimary} style={{ width: '100%', marginTop: '1rem' }}>Submit Application</button>
              <p style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: '1rem', color: 'var(--secondary)' }}>
                By submitting, you agree to our terms. Real hardware access is limited by seat availability.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
