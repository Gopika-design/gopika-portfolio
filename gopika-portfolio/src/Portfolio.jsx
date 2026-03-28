import { useState, useEffect, useRef } from "react";

const skills = {
  Languages: ["Python", "C++", "SQL"],
  "AI & ML": ["Machine Learning", "XGBoost", "YOLO", "OCR"],
  "Core Concepts": ["Data Structures & Algorithms", "Computer Vision", "NLP"],
  Tools: ["Git & GitHub", "Jupyter Notebook", "scikit-learn"],
};

const projects = [
  {
    id: "01",
    title: "Enhancing Comic Spoiler Detection",
    desc: "Developed a machine learning model to classify comic panels as spoiler or non-spoiler using a multimodal pipeline combining visual and textual features.",
    tags: ["Python", "XGBoost", "YOLO", "OCR"],
    metric: "84%",
    metricLabel: "Accuracy",
  },
];

const navLinks = ["About", "Skills", "Projects", "Education", "Contact"];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...navLinks.map(l => l.toLowerCase())];
    const sections = ids.map(id => document.getElementById(id));
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.35 }
    );
    sections.forEach(s => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#0a0a0f", color: "#e8e8f0", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,300&family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300;1,400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #5b4eff; border-radius: 99px; }

        body { background: #0a0a0f; }

        .nav-link {
          font-size: 0.78rem;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: #555;
          text-decoration: none;
          transition: color 0.25s;
          font-weight: 500;
        }
        .nav-link:hover { color: #ccc; }
        .nav-link.active { color: #a89dff; }

        .hero-display {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 300;
          font-size: clamp(3.8rem, 9vw, 8.5rem);
          line-height: 1.0;
          letter-spacing: -0.02em;
          color: #f0f0f8;
        }
        .hero-display em {
          font-style: italic;
          color: #a89dff;
        }

        .section-num {
          font-size: 0.68rem;
          letter-spacing: 0.22em;
          color: #5b4eff;
          text-transform: uppercase;
          font-weight: 700;
          display: block;
          margin-bottom: 14px;
        }
        .section-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: clamp(2rem, 5vw, 3.5rem);
          line-height: 1.1;
          color: #f0f0f8;
        }

        .skill-tag {
          display: inline-block;
          padding: 7px 18px;
          border: 1px solid #1e1e30;
          border-radius: 99px;
          font-size: 0.8rem;
          letter-spacing: 0.04em;
          color: #888;
          transition: all 0.25s;
          cursor: default;
          background: transparent;
        }
        .skill-tag:hover {
          border-color: #5b4eff;
          color: #a89dff;
          background: rgba(91,78,255,0.08);
        }

        .project-card {
          border: 1px solid #161625;
          border-radius: 18px;
          padding: 44px;
          background: #0d0d1a;
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s, transform 0.35s;
        }
        .project-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #5b4eff 40%, #a89dff 60%, transparent);
          opacity: 0;
          transition: opacity 0.35s;
        }
        .project-card:hover { border-color: #2a2a48; transform: translateY(-5px); }
        .project-card:hover::before { opacity: 1; }

        .metric-box {
          background: linear-gradient(135deg, rgba(91,78,255,0.14), rgba(168,157,255,0.04));
          border: 1px solid rgba(91,78,255,0.22);
          border-radius: 14px;
          padding: 24px 32px;
          text-align: center;
          flex-shrink: 0;
        }
        .metric-number {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: 3rem;
          color: #a89dff;
          line-height: 1;
        }

        .contact-input {
          width: 100%;
          padding: 14px 18px;
          background: #0d0d1a;
          border: 1px solid #1e1e30;
          border-radius: 10px;
          color: #e8e8f0;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.93rem;
          outline: none;
          transition: border-color 0.25s;
          resize: vertical;
        }
        .contact-input:focus { border-color: #5b4eff; }
        .contact-input::placeholder { color: #333; }

        .send-btn {
          background: linear-gradient(135deg, #5b4eff, #8b7fff);
          color: white;
          border: none;
          padding: 14px 38px;
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
          align-self: flex-start;
        }
        .send-btn:hover { opacity: 0.85; transform: translateY(-2px); }

        .contact-link {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px 22px;
          border: 1px solid #161625;
          border-radius: 12px;
          color: #888;
          text-decoration: none;
          transition: all 0.25s;
          font-size: 0.88rem;
        }
        .contact-link:hover {
          border-color: #3a3a70;
          color: #e8e8f0;
          background: rgba(91,78,255,0.06);
        }

        .contact-icon {
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 8px;
          background: rgba(91,78,255,0.12);
          font-size: 1rem;
          flex-shrink: 0;
        }

        .divider { border: none; border-top: 1px solid #111120; }

        .edu-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 36px 0;
          border-bottom: 1px solid #111120;
          gap: 20px;
          flex-wrap: wrap;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 20px;
          border: 1px solid #1e1e30;
          border-radius: 99px;
          font-size: 0.76rem;
          letter-spacing: 0.1em;
          color: #666;
          text-transform: uppercase;
          margin-bottom: 44px;
        }
        .badge-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #5b4eff;
          box-shadow: 0 0 10px #5b4eff;
          animation: pulse 2.5s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 10px #5b4eff; }
          50% { opacity: 0.6; box-shadow: 0 0 4px #5b4eff; }
        }

        @keyframes heroIn {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-animate { animation: heroIn 0.9s ease forwards; }
        .hero-animate-1 { animation: heroIn 0.9s ease 0.15s both; }
        .hero-animate-2 { animation: heroIn 0.9s ease 0.3s both; }
        .hero-animate-3 { animation: heroIn 0.9s ease 0.5s both; }
        .hero-animate-4 { animation: heroIn 0.9s ease 0.7s both; }

        .cta-primary {
          display: inline-block;
          padding: 14px 34px;
          background: linear-gradient(135deg, #5b4eff, #8b7fff);
          color: white;
          border-radius: 10px;
          text-decoration: none;
          font-size: 0.82rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 500;
          transition: opacity 0.2s, transform 0.2s;
        }
        .cta-primary:hover { opacity: 0.85; transform: translateY(-2px); }

        .cta-secondary {
          display: inline-block;
          padding: 14px 34px;
          border: 1px solid #222235;
          color: #666;
          border-radius: 10px;
          text-decoration: none;
          font-size: 0.82rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 500;
          transition: all 0.25s;
        }
        .cta-secondary:hover { border-color: #5b4eff; color: #a89dff; }

        .about-trait {
          padding: 20px 22px;
          border: 1px solid #141422;
          border-radius: 14px;
          background: #0d0d1a;
          transition: border-color 0.25s;
        }
        .about-trait:hover { border-color: #2a2a48; }

        .stat-block { min-width: 80px; }

        .mobile-menu {
          position: fixed;
          top: 64px; left: 0; right: 0; bottom: 0;
          background: rgba(10,10,15,0.98);
          backdrop-filter: blur(20px);
          z-index: 90;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 40px;
        }
        .mobile-nav-link {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.5rem;
          color: #555;
          text-decoration: none;
          font-weight: 300;
          transition: color 0.2s;
        }
        .mobile-nav-link:hover { color: #a89dff; }

        @media (max-width: 768px) {
          .project-card { padding: 28px 20px; }
          .edu-row { flex-direction: column; align-items: flex-start; }
          .two-col { grid-template-columns: 1fr !important; }
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
        @media (min-width: 769px) {
          .hamburger { display: none !important; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 clamp(20px, 5vw, 60px)",
        height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(10,10,15,0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid #111120" : "none",
        transition: "all 0.4s ease",
      }}>
        <a href="#hero" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 600, color: "#e8e8f0", textDecoration: "none", letterSpacing: "0.03em" }}>VG</a>

        {/* Desktop nav */}
        <div className="desktop-nav" style={{ display: "flex", gap: "36px" }}>
          {navLinks.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className={`nav-link${activeSection === link.toLowerCase() ? " active" : ""}`}
            >{link}</a>
          ))}
        </div>

        {/* Hamburger */}
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)}
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: "5px", padding: "4px" }}>
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: "block", width: "22px", height: "1.5px", background: "#888",
              transition: "all 0.3s",
              transform: menuOpen ? (i===0?"rotate(45deg) translate(5px,5px)": i===2?"rotate(-45deg) translate(5px,-5px)":"scaleX(0)") : "none",
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >{link}</a>
          ))}
        </div>
      )}

      {/* ── HERO ── */}
      <section id="hero" style={{
        minHeight: "100vh",
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "100px clamp(20px, 5vw, 60px) 80px",
        maxWidth: "1200px", margin: "0 auto",
        position: "relative",
      }}>
        {/* Bg blobs */}
        <div style={{ position:"absolute", top:"20%", right:"0", width:"600px", height:"600px", borderRadius:"50%", background:"radial-gradient(circle, rgba(91,78,255,0.1) 0%, transparent 65%)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:"20%", left:"-5%", width:"350px", height:"350px", borderRadius:"50%", background:"radial-gradient(circle, rgba(168,157,255,0.06) 0%, transparent 65%)", pointerEvents:"none" }} />

        <div className="hero-animate">
          <div className="hero-badge">
            <span className="badge-dot" />
            Open to Opportunities — 2025
          </div>
        </div>

        <h1 className="hero-display hero-animate-1">
          Vontela<br /><em>Gopika</em>
        </h1>

        <p className="hero-animate-2" style={{ marginTop: "28px", fontSize: "1.05rem", color: "#555", fontWeight: 300, letterSpacing: "0.05em", maxWidth: "460px", lineHeight: "1.8" }}>
          AI & ML Enthusiast · Problem Solver · Developer<br />
          Building intelligent systems that matter.
        </p>

        <div className="hero-animate-3" style={{ display: "flex", gap: "14px", marginTop: "44px", flexWrap: "wrap" }}>
          <a href="#projects" className="cta-primary">View Work</a>
          <a href="#contact" className="cta-secondary">Get in Touch</a>
        </div>

        <div className="hero-animate-4" style={{ display: "flex", gap: "56px", marginTop: "88px", flexWrap: "wrap" }}>
          {[["8.8", "CGPA", "B.Tech AIML"], ["84%", "Accuracy", "Top Project"], ["BVRIT", "College", "Hyderabad"]].map(([val, label, sub]) => (
            <div key={label} className="stat-block">
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.4rem", fontWeight: 600, color: "#a89dff", lineHeight: 1 }}>{val}</div>
              <div style={{ fontSize: "0.68rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#444", marginTop: "5px" }}>{label}</div>
              <div style={{ fontSize: "0.76rem", color: "#333", marginTop: "3px" }}>{sub}</div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "100px clamp(20px,5vw,60px)", maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <span className="section-num">01 — About</span>
          <h2 className="section-title">Who I Am</h2>
        </FadeIn>
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", marginTop: "52px" }}>
          <FadeIn delay={0.1}>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.9", color: "#777", fontWeight: 300 }}>
              I am a B.Tech student specialising in <span style={{ color: "#a89dff" }}>Artificial Intelligence and Machine Learning</span> at BV Raju Institute of Technology with a CGPA of 8.8.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.9", color: "#777", fontWeight: 300, marginTop: "20px" }}>
              Passionate about solving real-world problems using AI — from classical ML to deep learning and computer vision. I turn ideas into working models.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              {[["AI & ML", "Core passion"], ["Python", "Primary language"], ["Problem Solver", "By nature"], ["Continuous Learner", "Always growing"]].map(([t, s]) => (
                <div key={t} className="about-trait">
                  <div style={{ fontSize: "0.9rem", fontWeight: 500, color: "#c0c0d8" }}>{t}</div>
                  <div style={{ fontSize: "0.72rem", color: "#444", marginTop: "5px", letterSpacing: "0.07em" }}>{s}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <hr className="divider" />

      {/* ── SKILLS ── */}
      <section id="skills" style={{ padding: "100px clamp(20px,5vw,60px)", maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <span className="section-num">02 — Skills</span>
          <h2 className="section-title">Technical Arsenal</h2>
        </FadeIn>
        <div style={{ marginTop: "60px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "48px" }}>
          {Object.entries(skills).map(([cat, items], i) => (
            <FadeIn key={cat} delay={i * 0.08}>
              <div>
                <div style={{ fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#5b4eff", fontWeight: 700, marginBottom: "20px" }}>{cat}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {items.map(s => <span key={s} className="skill-tag">{s}</span>)}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: "100px clamp(20px,5vw,60px)", maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <span className="section-num">03 — Projects</span>
          <h2 className="section-title">What I've Built</h2>
        </FadeIn>
        <div style={{ marginTop: "60px", display: "flex", flexDirection: "column", gap: "24px" }}>
          {projects.map((p, i) => (
            <FadeIn key={p.id} delay={i * 0.1}>
              <div className="project-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "28px" }}>
                  <div style={{ flex: 1, minWidth: "260px" }}>
                    <div style={{ fontSize: "0.68rem", color: "#5b4eff", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, marginBottom: "18px" }}>Project {p.id}</div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: "2rem", color: "#f0f0f8", lineHeight: 1.2 }}>{p.title}</h3>
                    <p style={{ marginTop: "18px", fontSize: "0.92rem", lineHeight: "1.8", color: "#555", fontWeight: 300, maxWidth: "580px" }}>{p.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "26px" }}>
                      {p.tags.map(t => (
                        <span key={t} style={{ padding: "4px 14px", background: "rgba(91,78,255,0.1)", border: "1px solid rgba(91,78,255,0.2)", borderRadius: "99px", fontSize: "0.74rem", color: "#a89dff", letterSpacing: "0.07em" }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-number">{p.metric}</div>
                    <div style={{ fontSize: "0.68rem", color: "#555", marginTop: "8px", letterSpacing: "0.14em", textTransform: "uppercase" }}>{p.metricLabel}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* ── EDUCATION ── */}
      <section id="education" style={{ padding: "100px clamp(20px,5vw,60px)", maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <span className="section-num">04 — Education</span>
          <h2 className="section-title">Academic Journey</h2>
        </FadeIn>
        <div style={{ marginTop: "56px" }}>
          {[
            { period: "2023 — 2027", degree: "B.Tech in AI & Machine Learning", institution: "BV Raju Institute of Technology, Hyderabad", result: "CGPA: 8.8" },
            { period: "2021 — 2023", degree: "Intermediate (MPC)", institution: "Sri Chaitanya Junior College", result: null },
            { period: "2020 — 2021", degree: "Secondary School Certificate", institution: "Sri Chaitanya School", result: null },
          ].map((e, i) => (
            <FadeIn key={e.degree} delay={i * 0.1}>
              <div className="edu-row">
                <div>
                  <div style={{ fontSize: "0.68rem", color: "#5b4eff", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, marginBottom: "12px" }}>{e.period}</div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.7rem", fontWeight: 600, color: "#f0f0f8" }}>{e.degree}</div>
                  <div style={{ fontSize: "0.86rem", color: "#444", marginTop: "7px" }}>{e.institution}</div>
                </div>
                {e.result && (
                  <div style={{ padding: "10px 24px", border: "1px solid rgba(91,78,255,0.25)", borderRadius: "10px", fontSize: "0.86rem", color: "#a89dff", background: "rgba(91,78,255,0.08)", fontWeight: 500, whiteSpace: "nowrap" }}>{e.result}</div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "100px clamp(20px,5vw,60px)", maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <span className="section-num">05 — Contact</span>
          <h2 className="section-title">Let's Connect</h2>
          <p style={{ marginTop: "16px", fontSize: "1rem", color: "#444", fontWeight: 300, maxWidth: "460px", lineHeight: "1.8" }}>
            Open to opportunities, collaborations, or just a good conversation about AI and technology.
          </p>
        </FadeIn>

        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", marginTop: "60px" }}>
          <FadeIn delay={0.1}>
            {sent ? (
              <div style={{ padding: "52px 36px", border: "1px solid rgba(91,78,255,0.22)", borderRadius: "16px", textAlign: "center", background: "rgba(91,78,255,0.05)" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "18px", color: "#a89dff" }}>✦</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", color: "#a89dff" }}>Message Sent!</div>
                <div style={{ fontSize: "0.88rem", color: "#444", marginTop: "10px" }}>I'll get back to you soon.</div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <input className="contact-input" type="text" placeholder="Your Name" required value={formState.name} onChange={e => setFormState(s => ({ ...s, name: e.target.value }))} />
                <input className="contact-input" type="email" placeholder="Your Email" required value={formState.email} onChange={e => setFormState(s => ({ ...s, email: e.target.value }))} />
                <textarea className="contact-input" placeholder="Your Message" rows={5} required value={formState.message} onChange={e => setFormState(s => ({ ...s, message: e.target.value }))} />
                <button type="submit" className="send-btn">Send Message →</button>
              </form>
            )}
          </FadeIn>

          <FadeIn delay={0.2}>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                { href: "mailto:vontelagopika2006@gmail.com", icon: "✉", label: "Email", value: "vontelagopika2006@gmail.com" },
                { href: "tel:+919121340781", icon: "✆", label: "Phone", value: "+91 9121340781" },
                { href: "https://linkedin.com/in/vontelagopika", icon: "in", label: "LinkedIn", value: "linkedin.com/in/vontelagopika" },
              ].map(({ href, icon, label, value }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="contact-link">
                  <div className="contact-icon">{icon}</div>
                  <div>
                    <div style={{ fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#333", marginBottom: "4px" }}>{label}</div>
                    <div>{value}</div>
                  </div>
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid #111120", padding: "32px clamp(20px,5vw,60px)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "#2a2a40" }}>Vontela Gopika</span>
        <span style={{ fontSize: "0.72rem", color: "#2a2a40", letterSpacing: "0.1em" }}>© 2025 — All rights reserved</span>
      </footer>
    </div>
  );
}
