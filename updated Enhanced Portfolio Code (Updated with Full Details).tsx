'use client'

import { useState, useEffect, useRef } from 'react'

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [countersStarted, setCountersStarted] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = ['home','about','expertise','experience','work','skills','testimonials','contact']
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id)
          break
        }
      }
      // trigger counters when hero stats visible
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect()
        if (rect.top < window.innerHeight && !countersStarted) {
          setCountersStarted(true)
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [countersStarted])

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Results' },
    { id: 'skills', label: 'Skills' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <main style={{ background: '#080808', color: '#fff', fontFamily: "'Inter', sans-serif", overflowX: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap');
        :root {
          --gold: #C9A84C;
          --gold-light: #E2C17A;
          --gold-dim: rgba(201,168,76,0.15);
          --dark: #080808;
          --card: #111111;
          --border: rgba(201,168,76,0.2);
          --gray: #888;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #080808; }

        .gold { color: var(--gold); }
        .nav-link {
          color: #aaa;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.03em;
          transition: color 0.2s;
          padding: 4px 0;
          border-bottom: 2px solid transparent;
        }
        .nav-link:hover, .nav-link.active { color: var(--gold); border-bottom-color: var(--gold); }

        .btn-gold {
          background: var(--gold);
          color: #000;
          padding: 12px 28px;
          border-radius: 6px;
          font-weight: 700;
          font-size: 14px;
          text-decoration: none;
          letter-spacing: 0.05em;
          display: inline-block;
          transition: background 0.2s, transform 0.2s;
        }
        .btn-gold:hover { background: var(--gold-light); transform: translateY(-1px); }

        .btn-outline {
          border: 2px solid var(--gold);
          color: var(--gold);
          padding: 12px 28px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
          display: inline-block;
          transition: background 0.2s, transform 0.2s;
        }
        .btn-outline:hover { background: var(--gold-dim); transform: translateY(-1px); }

        .section-label {
          color: var(--gold);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          margin-bottom: 8px;
          display: block;
        }
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 5vw, 48px);
          font-weight: 800;
          line-height: 1.15;
          margin-bottom: 16px;
        }

        .card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 16px;
          transition: border-color 0.3s, transform 0.3s;
        }
        .card:hover { border-color: rgba(201,168,76,0.5); transform: translateY(-2px); }

        .stat-bar { height: 6px; background: rgba(255,255,255,0.08); border-radius: 99px; overflow: hidden; }
        .stat-fill { height: 100%; background: linear-gradient(90deg, var(--gold), var(--gold-light)); border-radius: 99px; transition: width 1.2s ease; }

        .tag {
          background: var(--gold-dim);
          color: var(--gold);
          font-size: 11px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 99px;
          display: inline-block;
          letter-spacing: 0.04em;
        }

        .timeline-dot {
          width: 14px; height: 14px;
          background: var(--gold);
          border-radius: 50%;
          border: 3px solid #080808;
          box-shadow: 0 0 0 2px var(--gold);
          flex-shrink: 0;
          margin-top: 4px;
        }

        .metric {
          background: rgba(0,0,0,0.5);
          border-radius: 10px;
          padding: 16px;
          text-align: center;
        }
        .metric-val { font-size: 26px; font-weight: 800; color: var(--gold); line-height: 1; }
        .metric-label { font-size: 11px; color: #666; margin-top: 4px; font-weight: 500; }

        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .grid-2 { grid-template-columns: 1fr !important; }
          .grid-3 { grid-template-columns: 1fr !important; }
        }

        .hamburger { display: none; }
        @media (max-width: 768px) {
          .hamburger { display: flex; }
          .desktop-nav { display: none !important; }
          .mobile-menu {
            position: fixed; top: 70px; left: 0; right: 0;
            background: rgba(8,8,8,0.98);
            border-bottom: 1px solid var(--border);
            padding: 20px 24px;
            z-index: 998;
            flex-direction: column;
            gap: 16px;
          }
        }

        .cert-badge {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          border: 1px solid rgba(201,168,76,0.3);
          border-radius: 12px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .cert-icon {
          width: 48px; height: 48px;
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; flex-shrink: 0;
        }

        .hero-glow {
          position: absolute;
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .work-card-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 20px;
        }
        .company-logo {
          width: 48px; height: 48px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-weight: 800; font-size: 12px; flex-shrink: 0;
        }

        .skill-row {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 16px;
        }
        .skill-name { font-size: 13px; color: #ccc; width: 160px; flex-shrink: 0; }
        .skill-pct { font-size: 12px; color: var(--gold); font-weight: 700; width: 36px; text-align: right; flex-shrink: 0; }

        .testimonial-card {
          background: linear-gradient(135deg, #111 0%, #0d0d0d 100%);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 32px;
        }

        .stars { display: flex; gap: 3px; margin-bottom: 16px; }
        .star { color: var(--gold); font-size: 16px; }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 12px;
          text-decoration: none;
          color: #fff;
          transition: border-color 0.2s, transform 0.2s;
        }
        .contact-item:hover { border-color: var(--gold); transform: translateX(4px); }
        .contact-icon {
          width: 44px; height: 44px;
          background: var(--gold-dim);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: var(--gold); font-size: 18px; flex-shrink: 0;
        }

        .divider {
          width: 60px; height: 3px;
          background: linear-gradient(90deg, var(--gold), transparent);
          border-radius: 2px;
          margin: 16px 0 32px;
        }

        .remotegenies-section {
          background: linear-gradient(135deg, rgba(139,92,246,0.08) 0%, rgba(59,130,246,0.08) 100%);
          border: 1px solid rgba(139,92,246,0.25);
          border-radius: 16px;
          padding: 28px;
          margin-top: 32px;
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, width: '100%', zIndex: 999,
        background: scrolled ? 'rgba(8,8,8,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,168,76,0.15)' : 'none',
        transition: 'all 0.3s',
        padding: '0 24px',
        height: '70px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 800, color: 'var(--gold)', letterSpacing: '0.05em' }}>EA</span>

        <div className="desktop-nav" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {navLinks.map(l => (
            <a key={l.id} href={`#${l.id}`} className={`nav-link ${activeSection === l.id ? 'active' : ''}`}>{l.label}</a>
          ))}
          <a href="#contact" className="btn-gold" style={{ padding: '9px 20px', fontSize: 13 }}>Hire Me</a>
        </div>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gold)', fontSize: 22 }}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu" style={{ display: 'flex' }}>
          {navLinks.map(l => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setMenuOpen(false)}
              style={{ color: '#ccc', textDecoration: 'none', fontSize: 15, fontWeight: 500 }}>{l.label}</a>
          ))}
          <a href="#contact" className="btn-gold" style={{ textAlign: 'center', marginTop: 8 }}>Hire Me</a>
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 70, position: 'relative', overflow: 'hidden' }}>
        <div className="hero-glow" />
        {/* subtle grid background */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px', width: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }} className="grid-2">
            {/* Left */}
            <div>
              <span className="section-label" style={{ marginBottom: 16 }}>Director · Business Development · Marketing · Operations</span>

              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(48px, 7vw, 80px)', fontWeight: 800, lineHeight: 1.05, marginBottom: 24 }}>
                Edgar<br /><span style={{ color: 'var(--gold)' }}>Apable</span>
              </h1>

              <p style={{ color: '#888', fontSize: 17, lineHeight: 1.7, maxWidth: 480, marginBottom: 36 }}>
                I drive scalable growth for IT, Cybersecurity & SaaS companies through performance marketing,
                digital strategy, and operational excellence. Founder of <strong style={{ color: '#ccc' }}>Ox Digital Growth</strong>.
              </p>

              {/* Stats */}
              <div ref={heroRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 40 }}>
                {[
                  { val: '5+', label: 'Years Exp.' },
                  { val: '3.8x', label: 'Avg. ROAS' },
                  { val: '$45K+', label: 'Ad Spend' },
                  { val: '1.48K', label: 'Conversions' },
                ].map((s, i) => (
                  <div key={i} style={{ borderLeft: '2px solid var(--gold)', paddingLeft: 12 }}>
                    <p style={{ fontSize: 22, fontWeight: 800, color: 'var(--gold)' }}>{s.val}</p>
                    <p style={{ fontSize: 11, color: '#555', fontWeight: 500, marginTop: 2 }}>{s.label}</p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <a href="#work" className="btn-gold">View My Results</a>
                <a href="#contact" className="btn-outline">Work With Me</a>
              </div>
            </div>

            {/* Right — avatar placeholder with metrics */}
            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
              {/* Profile card */}
              <div style={{
                background: 'linear-gradient(135deg, #1a1400 0%, #111 100%)',
                border: '1px solid rgba(201,168,76,0.3)',
                borderRadius: 20,
                padding: 32,
                width: '100%',
                maxWidth: 360,
                textAlign: 'center',
              }}>
                {/* Initials avatar */}
                <div style={{
                  width: 100, height: 100,
                  background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                  fontSize: 36, fontWeight: 800, color: '#000',
                  fontFamily: "'Playfair Display', serif",
                }}>EA</div>
                <p style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>Edgar Apable</p>
                <p style={{ color: 'var(--gold)', fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', marginBottom: 20 }}>Director · Founder · Growth Marketer</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { icon: '📍', text: 'Philippines (Remote-Ready, AU/US TZ)' },
                    { icon: '✅', text: 'Open to New Opportunities' },
                    { icon: '🚀', text: 'IT · Cybersecurity · SaaS · BPO' },
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(201,168,76,0.06)', borderRadius: 8, padding: '10px 14px' }}>
                      <span style={{ fontSize: 14 }}>{item.icon}</span>
                      <span style={{ fontSize: 12, color: '#aaa', textAlign: 'left' }}>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating IQ badge */}
              <div style={{
                background: 'linear-gradient(135deg, #0d1b2a 0%, #1a1400 100%)',
                border: '1px solid rgba(201,168,76,0.35)',
                borderRadius: 12,
                padding: '14px 20px',
                width: '100%',
                maxWidth: 360,
                display: 'flex', alignItems: 'center', gap: 14,
              }}>
                <div style={{ fontSize: 28 }}>🧠</div>
                <div>
                  <p style={{ fontSize: 12, color: 'var(--gold)', fontWeight: 700, letterSpacing: '0.08em' }}>RiotIQ CERTIFICATE</p>
                  <p style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>Full Scale IQ 145 · Top Rank · Grade Score: 1</p>
                </div>
                <span style={{ marginLeft: 'auto', background: 'var(--gold)', color: '#000', fontSize: 10, fontWeight: 800, padding: '4px 8px', borderRadius: 6 }}>145</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: '100px 24px', background: 'linear-gradient(180deg, #080808 0%, #0d0d0d 100%)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <span className="section-label">About Me</span>
          <h2 className="section-title">The Person Behind<br />the Results</h2>
          <div className="divider" />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }} className="grid-2">
            <div>
              <p style={{ color: '#999', lineHeight: 1.85, fontSize: 15, marginBottom: 20 }}>
                I'm <strong style={{ color: '#fff' }}>Edgar Apable</strong> — Director of Business Development, Marketing & Operations
                at <strong style={{ color: 'var(--gold)' }}>Ciphre Tech</strong> and Founder & CEO of <strong style={{ color: 'var(--gold)' }}>Ox Digital Growth</strong>.
                I specialize in helping IT, Cybersecurity, and SaaS companies scale through digital marketing, lead generation, and operational excellence.
              </p>
              <p style={{ color: '#999', lineHeight: 1.85, fontSize: 15, marginBottom: 20 }}>
                With over 5 years of experience across TELUS, TTEC, Alorica, RemoteGenies, and 3S Offshoring,
                I've led integrated campaigns across Google Ads, Meta Ads, SEO, LinkedIn, and email marketing —
                consistently delivering measurable ROI and sustainable growth.
              </p>
              <p style={{ color: '#999', lineHeight: 1.85, fontSize: 15 }}>
                I combine strategic thinking with hands-on execution — coordinating cross-functional teams while
                maintaining a relentless focus on data-driven results. My approach blends creativity with analytics
                to turn challenges into opportunities.
              </p>

              {/* English proficiency */}
              <div style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(5,150,105,0.05))', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 10, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 18 }}>📝</span>
                  <div>
                    <p style={{ fontSize: 11, color: '#10b981', fontWeight: 700, letterSpacing: '0.08em' }}>ENGLISH TEST</p>
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>95% Overall Score · Excellent</p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { icon: '⚡', title: 'Focus', desc: 'Digital Growth, Performance Marketing & Operations' },
                { icon: '🏢', title: 'Industries', desc: 'IT, Cybersecurity, SaaS, BPO, Telecom' },
                { icon: '📍', title: 'Location', desc: 'Philippines (Remote-Ready, AU/US Timezone)' },
                { icon: '✅', title: 'Availability', desc: 'Open to New Opportunities & Partnerships' },
              ].map((c, i) => (
                <div key={i} className="card" style={{ padding: 24 }}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
                  <p style={{ fontWeight: 700, marginBottom: 6, fontSize: 14 }}>{c.title}</p>
                  <p style={{ color: '#666', fontSize: 13, lineHeight: 1.5 }}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" style={{ padding: '100px 24px', background: '#0d0d0d' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <span className="section-label">Expertise</span>
          <h2 className="section-title">What I Bring to the Table</h2>
          <div className="divider" />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[
              { icon: '📈', title: 'Performance Marketing', desc: 'Google Ads, Meta Ads, LinkedIn — data-driven campaigns with proven ROI' },
              { icon: '🎯', title: 'Growth Strategy', desc: 'Lead generation, funnel optimization, conversion rate improvement' },
              { icon: '🔍', title: 'SEO & Content', desc: 'Organic traffic growth, keyword strategy, 120%+ traffic improvements' },
              { icon: '🤝', title: 'Business Development', desc: 'Client acquisition, strategic partnerships, account management' },
              { icon: '⚙️', title: 'Operations', desc: 'Cross-functional team coordination, process optimization, scaling' },
              { icon: '📊', title: 'Analytics & Reporting', desc: 'GA4, Google Search Console, campaign performance dashboards' },
              { icon: '✉️', title: 'Email Marketing', desc: 'Drip campaigns, list segmentation, nurturing sequences' },
              { icon: '💼', title: 'SaaS & Tech', desc: 'IT, cybersecurity and software company growth strategies' },
            ].map((item, i) => (
              <div key={i} className="card" style={{ padding: 24 }}>
                <span style={{ fontSize: 32, display: 'block', marginBottom: 16 }}>{item.icon}</span>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, lineHeight: 1.3 }}>{item.title}</h3>
                <p style={{ color: '#666', fontSize: 13, lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: '100px 24px', background: '#080808' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <span className="section-label">Experience</span>
          <h2 className="section-title">Career Journey</h2>
          <div className="divider" />

          <div style={{ position: 'relative' }}>
            {/* Timeline line */}
            <div style={{ position: 'absolute', left: 6, top: 14, bottom: 0, width: 2, background: 'linear-gradient(180deg, var(--gold), transparent)', opacity: 0.3 }} className="hide-mobile" />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              {[
                {
                  company: 'Ox Digital Growth',
                  role: 'Founder & Chief Executive Officer',
                  period: 'Aug 2024 – Present',
                  logo: 'OX', logoBg: 'linear-gradient(135deg, var(--gold), #b8860b)',
                  logoColor: '#000',
                  desc: 'Founded and lead a marketing and operational partnership company specializing in digital marketing, business development, lead generation, and operational management for local and international clients. Execute campaigns across SEO, Google Ads, Meta Ads, social media, and email marketing.',
                  tags: ['Google Ads', 'Meta Ads', 'SEO', 'Lead Gen', 'Strategy'],
                },
                {
                  company: 'Ciphre Tech (Treadwell Group LLC)',
                  role: 'Director – Business Development, Marketing & Operations',
                  period: 'Oct 2023 – Present',
                  logo: 'CT', logoBg: 'linear-gradient(135deg, #1a1a2e, #16213e)',
                  logoColor: 'var(--gold)',
                  desc: 'Lead business growth, marketing management, and operational strategy for SaaS and cybersecurity solutions in the Australian market. Direct end-to-end campaign management including audits, strategy, funnel development, and scaling. Generated 1.48K conversions with 42.3% increase in leads.',
                  tags: ['SEO', 'SEM', 'Google Ads', 'Meta Ads', 'CRO', 'Lead Generation'],
                },
                {
                  company: 'TELUS',
                  role: 'Business Growth and Marketing Manager',
                  period: 'Sep 2022 – Jun 2026',
                  logo: 'T', logoBg: 'linear-gradient(135deg, #4c1d95, #5b21b6)',
                  logoColor: '#fff',
                  desc: 'Led B2B business growth through integrated digital marketing and performance-driven campaigns. Managed SEO, SEM, Google Ads, LinkedIn, email marketing, and brand campaigns. Delivered 3.2M+ impressions, 76.6K clicks, 4.1K conversions, and 3.8x ROAS.',
                  tags: ['Google Ads', 'LinkedIn', 'B2B', 'Paid Media', 'Brand Marketing'],
                },
                {
                  company: 'TTEC',
                  role: 'PPC & Lead Generation Specialist',
                  period: 'Mar 2022 – Sep 2022',
                  logo: 'TT', logoBg: 'linear-gradient(135deg, #1e3a5f, #0f2340)',
                  logoColor: '#fff',
                  desc: 'Managed B2B telecom campaigns targeting US-based clients. Applied performance marketing strategies including Google Ads optimization, conversion tracking, and KPI reporting. Achieved 2.6K leads, 47% lower CPL, and 13.44% conversion rate.',
                  tags: ['PPC', 'Lead Generation', 'Google Ads', 'B2B Telecom', 'KPI Reporting'],
                },
                {
                  company: 'Alorica',
                  role: 'Social Media Advertising Specialist',
                  period: 'Jan 2021 – Mar 2022',
                  logo: 'AL', logoBg: 'linear-gradient(135deg, #d97706, #92400e)',
                  logoColor: '#fff',
                  desc: 'Managed Meta Ads campaigns driving social media advertising performance. Achieved 5.6M+ reach, 92K engagements, 1.2K leads, and 2.85% CTR across multiple ad sets.',
                  tags: ['Meta Ads', 'Social Media', 'Lead Generation', 'CTR Optimization'],
                },
                {
                  company: '3S Offshoring and Outsourcing',
                  role: 'Marketing Business Development Manager',
                  period: 'Jan 2019 – Feb 2022',
                  logo: '3S', logoBg: 'linear-gradient(135deg, #065f46, #064e3b)',
                  logoColor: '#fff',
                  desc: 'Led digital marketing and business growth for international B2B clients. Managed integrated campaigns involving SEO, SEM, Google Ads, Meta Ads, LinkedIn, and email marketing. Achieved 85% organic traffic increase and 30+ keywords on Page 1.',
                  tags: ['SEO', 'Google Ads', 'Business Dev', 'International B2B', 'Local Search'],
                },
              ].map((exp, i) => (
                <div key={i} style={{ display: 'flex', gap: 24 }}>
                  <div className="timeline-dot hide-mobile" />
                  <div className="card" style={{ padding: 28, flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 16 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div style={{
                          width: 52, height: 52, borderRadius: 12,
                          background: exp.logoBg,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: exp.logoColor, fontWeight: 800, fontSize: 13, flexShrink: 0,
                          border: '1px solid rgba(255,255,255,0.1)',
                        }}>{exp.logo}</div>
                        <div>
                          <h3 style={{ fontWeight: 700, fontSize: 17 }}>{exp.company}</h3>
                          <p style={{ color: 'var(--gold)', fontSize: 13, fontWeight: 600, marginTop: 2 }}>{exp.role}</p>
                        </div>
                      </div>
                      <span style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 12px', fontSize: 12, color: '#888', whiteSpace: 'nowrap' }}>{exp.period}</span>
                    </div>
                    <p style={{ color: '#888', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{exp.desc}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {exp.tags.map((t, j) => <span key={j} className="tag">{t}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS / WORK */}
      <section id="work" style={{ padding: '100px 24px', background: '#0d0d0d' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <span className="section-label">Results</span>
          <h2 className="section-title">Campaign Performance & Impact</h2>
          <div className="divider" />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }} className="grid-2">
            {[
              {
                company: 'CiphreTech', sub: 'Digital Marketing & Lead Generation',
                logo: 'CT', logoBg: '#1a1a2e', logoColor: 'var(--gold)',
                metrics: [
                  { val: '12.6K', label: 'Clicks' },
                  { val: '1.48K', label: 'Conversions' },
                  { val: '6.91%', label: 'CTR' },
                  { val: '$21.45', label: 'Cost/Conv.' },
                ],
                highlights: ['1.48K Conversions Generated', '42.3% Increase in Leads', '35.7% Increase in Clicks', '18.4% Lower Cost per Conversion'],
              },
              {
                company: 'TELUS', sub: 'Paid Media & Campaign Optimization',
                logo: 'T', logoBg: '#4c1d95', logoColor: '#fff',
                metrics: [
                  { val: '3.2M+', label: 'Impressions' },
                  { val: '76.6K', label: 'Clicks' },
                  { val: '4.1K', label: 'Conversions' },
                  { val: '3.8x', label: 'ROAS' },
                ],
                highlights: ['3.2M+ Impressions Delivered', '76.6K Clicks Generated', '4.1K Conversions Achieved', '3.8X ROAS Achieved'],
              },
              {
                company: 'RemoteGenies', sub: 'SEO & Content Marketing',
                logo: 'RG', logoBg: 'linear-gradient(135deg, #5b21b6, #1d4ed8)', logoColor: '#fff',
                metrics: [
                  { val: '25.6K', label: 'Organic Traffic' },
                  { val: '1.8K', label: 'Organic Keywords' },
                  { val: '45', label: 'Top Keywords' },
                  { val: '2.3K', label: 'Backlinks' },
                ],
                highlights: ['120% Increase in Organic Traffic', 'Top 10 Rankings for 45+ Keywords', '65% Increase in Organic Leads', '2.3K+ Backlinks Generated'],
              },
              {
                company: 'TTEC', sub: 'PPC & Lead Generation',
                logo: 'TT', logoBg: '#1e3a5f', logoColor: '#fff',
                metrics: [
                  { val: '18.9K', label: 'Clicks' },
                  { val: '2.6K', label: 'Leads' },
                  { val: '$13.22', label: 'Cost/Conv.' },
                  { val: '13.64%', label: 'Conv. Rate' },
                ],
                highlights: ['2.6K Leads Generated', '47% Lower Cost per Lead', '3.2X Return on Ad Spend', '13.44% Conversion Rate'],
              },
              {
                company: 'Alorica', sub: 'Social Media Advertising',
                logo: 'AL', logoBg: '#d97706', logoColor: '#fff',
                metrics: [
                  { val: '5.6M', label: 'Reach' },
                  { val: '92K', label: 'Engagements' },
                  { val: '1.2K', label: 'Leads' },
                  { val: '2.85%', label: 'CTR' },
                ],
                highlights: ['5.6M+ Reach Achieved', '92K+ Engagements', '1.2K Leads Generated', '2.85% CTR Achieved'],
              },
              {
                company: '3S Offshoring & Outsourcing', sub: 'SEO & Local Search Optimization',
                logo: '3S', logoBg: '#065f46', logoColor: '#fff',
                metrics: [
                  { val: '14.2K', label: 'Organic Traffic' },
                  { val: '890', label: 'Organic Keywords' },
                  { val: '28', label: 'Top 3 Keywords' },
                  { val: '1.6K', label: 'Backlinks' },
                ],
                highlights: ['85% Increase in Organic Traffic', '30+ Keywords Ranked on Page 1', '70% Increase in Inquiries', '1.6K+ Quality Backlinks'],
              },
            ].map((w, i) => (
              <div key={i} className="card" style={{ padding: 28 }}>
                <div className="work-card-header">
                  <div className="company-logo" style={{ background: w.logoBg, color: w.logoColor }}>{w.logo}</div>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: 16 }}>{w.company}</h3>
                    <p style={{ color: 'var(--gold)', fontSize: 12, fontWeight: 600, marginTop: 2 }}>{w.sub}</p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginBottom: 20 }}>
                  {w.metrics.map((m, j) => (
                    <div key={j} className="metric">
                      <p className="metric-val">{m.val}</p>
                      <p className="metric-label">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {w.highlights.map((h, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: 'var(--gold)', fontSize: 12 }}>✓</span>
                      <span style={{ color: '#aaa', fontSize: 13 }}>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* RemoteGenies Platform Experience */}
          <div className="remotegenies-section" style={{ marginTop: 48 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 280 }}>
                <span className="section-label">Platform Experience</span>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, marginBottom: 12 }}>RemoteGenies® — Client & Genie Perspective</h3>
                <p style={{ color: '#888', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
                  Hands-on experience with RemoteGenies® as both a marketing specialist and active client. Led SEO and content marketing campaigns
                  achieving 120% organic traffic growth, while also onboarding, managing virtual assistants, and optimizing platform utilization
                  for maximum efficiency.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['Platform Onboarding', 'VA Management', 'SEO Strategy', 'Content Marketing', 'Organic Growth', 'Task Management'].map((t, i) => (
                    <span key={i} className="tag" style={{ background: 'rgba(139,92,246,0.12)', color: '#a78bfa' }}>{t}</span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, minWidth: 200 }}>
                {[
                  { val: '120%', label: 'Traffic Growth' },
                  { val: '65%', label: 'Lead Increase' },
                  { val: '45+', label: 'Top Keywords' },
                  { val: '2.3K', label: 'Backlinks' },
                ].map((m, i) => (
                  <div key={i} className="metric">
                    <p className="metric-val" style={{ color: '#a78bfa' }}>{m.val}</p>
                    <p className="metric-label">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: '100px 24px', background: '#080808' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <span className="section-label">Skills</span>
          <h2 className="section-title">Technical Proficiency</h2>
          <div className="divider" />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }} className="grid-2">
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--gold)', marginBottom: 24, letterSpacing: '0.05em' }}>MARKETING & ADVERTISING</h3>
              {[
                { name: 'Google Ads (Search, Display, PMax)', pct: 95 },
                { name: 'Meta Ads (Facebook & Instagram)', pct: 92 },
                { name: 'SEO & Content Strategy', pct: 90 },
                { name: 'LinkedIn Marketing', pct: 85 },
                { name: 'Email Marketing & Automation', pct: 88 },
                { name: 'Conversion Rate Optimization', pct: 87 },
              ].map((s, i) => (
                <div key={i} className="skill-row">
                  <span className="skill-name">{s.name}</span>
                  <div className="stat-bar" style={{ flex: 1 }}>
                    <div className="stat-fill" style={{ width: `${s.pct}%` }} />
                  </div>
                  <span className="skill-pct">{s.pct}%</span>
                </div>
              ))}
            </div>

            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--gold)', marginBottom: 24, letterSpacing: '0.05em' }}>TOOLS & ANALYTICS</h3>
              {[
                { name: 'Google Analytics 4 & Search Console', pct: 92 },
                { name: 'Google Tag Manager', pct: 88 },
                { name: 'Semrush / Ahrefs / Moz', pct: 90 },
                { name: 'HubSpot / CRM Systems', pct: 82 },
                { name: 'Canva / Design Tools', pct: 85 },
                { name: 'Project Management (Asana, Trello)', pct: 88 },
              ].map((s, i) => (
                <div key={i} className="skill-row">
                  <span className="skill-name">{s.name}</span>
                  <div className="stat-bar" style={{ flex: 1 }}>
                    <div className="stat-fill" style={{ width: `${s.pct}%` }} />
                  </div>
                  <span className="skill-pct">{s.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certs */}
          <div style={{ marginTop: 60 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--gold)', marginBottom: 24, letterSpacing: '0.05em' }}>CERTIFICATIONS & ASSESSMENTS</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
              {[
                { icon: '🧠', title: 'RiotIQ High IQ Certificate', detail: 'Full Scale IQ 145 · Top Rank (Grade Score: 1) · May 26, 2024', color: '#f59e0b' },
                { icon: '📝', title: 'English Proficiency Test', detail: '95% Overall Score · Grammar, Vocabulary, Reading, Listening, Writing all 95%', color: '#10b981' },
                { icon: '📊', title: 'Google Ads Certified', detail: 'Search, Display, Performance Max & Shopping Campaigns', color: '#3b82f6' },
                { icon: '🔍', title: 'SEO Specialist', detail: 'Advanced SEO strategy, technical optimization & content marketing', color: 'var(--gold)' },
              ].map((c, i) => (
                <div key={i} className="cert-badge">
                  <div className="cert-icon" style={{ background: 'none', border: `1px solid ${c.color}`, color: c.color, fontSize: 22 }}>{c.icon}</div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 14, color: '#fff' }}>{c.title}</p>
                    <p style={{ fontSize: 12, color: '#777', marginTop: 4, lineHeight: 1.4 }}>{c.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" style={{ padding: '100px 24px', background: '#0d0d0d' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Leaders Say</h2>
          <div className="divider" />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }} className="grid-2">
            <div className="testimonial-card">
              <div className="stars">{[...Array(5)].map((_, i) => <span key={i} className="star">★</span>)}</div>
              <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.8, marginBottom: 24, fontStyle: 'italic' }}>
                "I had the privilege of working with Edgar Apable at Ciphre Tech under Treadwell Group LLC. As Director,
                he led marketing, SEO, content, business development, and operations, coordinating cross-functional teams
                with precision. Edgar combines strategic thinking with hands-on execution, driving growth, market visibility,
                and operational alignment. Highly recommended for leadership roles in SaaS and cybersecurity."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, var(--gold), #b8860b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#000', fontSize: 14 }}>SC</div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14 }}>Satish Chand</p>
                  <p style={{ color: 'var(--gold)', fontSize: 12, marginTop: 2 }}>Senior IT Consultant | Group IT Manager, Ciphre Tech</p>
                </div>
              </div>
            </div>

            <div className="testimonial-card" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0d1117 100%)', border: '1px solid rgba(201,168,76,0.25)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <span style={{ fontSize: 18 }}>✉️</span>
                <span style={{ color: 'var(--gold)', fontSize: 12, fontWeight: 700, letterSpacing: '0.08em' }}>EMAIL ACKNOWLEDGMENT</span>
              </div>
              <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.8, marginBottom: 24, fontStyle: 'italic' }}>
                "Edgar has poured his effort, integrity, and dedication into building this business with us. His work
                doesn't feel like a task — it feels like a mission he has chosen to take on wholeheartedly. He brings
                a calm but powerful energy that strengthens the entire team. His resilience, empathy, and relentless drive
                have become central pillars in our growth. Simply put: Edgar makes this team stronger. I'm grateful
                to have him by my side as we continue to build Ciphre Tech."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #1e3a5f, #0f2340)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#fff', fontSize: 14 }}>GC</div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14 }}>Gary Connors</p>
                  <p style={{ color: 'var(--gold)', fontSize: 12, marginTop: 2 }}>Business Development Manager, Ciphre Tech</p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Meet Collaboration badge */}
          <div style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: '24px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            flexWrap: 'wrap',
          }}>
            <div style={{ fontSize: 36 }}>🤝</div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Active Cross-Team Collaboration</p>
              <p style={{ color: '#666', fontSize: 13, lineHeight: 1.5 }}>
                Regularly leads strategy sessions and stakeholder meetings across time zones — experienced in coordinating
                with AU-based clients, developers, and marketing teams via Google Meet, Slack, and remote tools.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Google Meet', 'Slack', 'Remote Teams', 'Cross-timezone'].map((t, i) => (
                <span key={i} className="tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: '100px 24px', background: '#080808', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 800, height: 400, background: 'radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Let's Build Something<br /><span style={{ color: 'var(--gold)' }}>Great Together</span></h2>
          <div className="divider" style={{ margin: '16px auto 32px' }} />

          <p style={{ color: '#777', fontSize: 15, lineHeight: 1.7, marginBottom: 48, maxWidth: 540, margin: '0 auto 48px' }}>
            Ready to scale your digital presence? Whether you need performance marketing,
            growth strategy, or a dedicated partner — I'm here to help.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 480, margin: '0 auto 40px' }}>
            <a href="mailto:apablee@gmail.com" className="contact-item">
              <div className="contact-icon">📧</div>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontWeight: 600, fontSize: 14 }}>Email Me</p>
                <p style={{ color: '#666', fontSize: 13, marginTop: 2 }}>apablee@gmail.com · je.apable31@gmail.com</p>
              </div>
              <span style={{ marginLeft: 'auto', color: 'var(--gold)' }}>→</span>
            </a>

            <a href="https://www.linkedin.com/in/edgar-apable-94a6b0294/" target="_blank" rel="noopener noreferrer" className="contact-item">
              <div className="contact-icon" style={{ background: 'rgba(10,102,194,0.15)', color: '#0a66c2' }}>in</div>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontWeight: 600, fontSize: 14 }}>LinkedIn</p>
                <p style={{ color: '#666', fontSize: 13, marginTop: 2 }}>linkedin.com/in/edgar-apable-94a6b0294</p>
              </div>
              <span style={{ marginLeft: 'auto', color: 'var(--gold)' }}>→</span>
            </a>

            <a href="https://wa.me/639679968632" target="_blank" rel="noopener noreferrer" className="contact-item">
              <div className="contact-icon" style={{ background: 'rgba(37,211,102,0.1)', color: '#25d366' }}>💬</div>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontWeight: 600, fontSize: 14 }}>WhatsApp</p>
                <p style={{ color: '#666', fontSize: 13, marginTop: 2 }}>+63 967 996 8632</p>
              </div>
              <span style={{ marginLeft: 'auto', color: 'var(--gold)' }}>→</span>
            </a>
          </div>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="mailto:apablee@gmail.com" className="btn-gold">Send a Message</a>
            <a href="https://www.linkedin.com/in/edgar-apable-94a6b0294/" target="_blank" rel="noopener noreferrer" className="btn-outline">Connect on LinkedIn</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid rgba(201,168,76,0.12)', padding: '32px 24px', background: '#050505' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 800, color: 'var(--gold)' }}>EA</span>
            <p style={{ color: '#444', fontSize: 12, marginTop: 4 }}>© 2025 Edgar Apable · Director, Growth Marketer & Founder</p>
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            <a href="https://www.linkedin.com/in/edgar-apable-94a6b0294/" target="_blank" rel="noopener noreferrer" style={{ color: '#555', fontSize: 13, textDecoration: 'none', transition: 'color 0.2s' }}>LinkedIn</a>
            <a href="mailto:apablee@gmail.com" style={{ color: '#555', fontSize: 13, textDecoration: 'none' }}>Email</a>
            <a href="https://wa.me/639679968632" target="_blank" rel="noopener noreferrer" style={{ color: '#555', fontSize: 13, textDecoration: 'none' }}>WhatsApp</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
