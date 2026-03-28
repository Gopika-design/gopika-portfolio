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
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...navLinks.map(l => l.toLowerCase())];
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean);
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.4 }
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#0a0a0f", color: "#e8e8f0", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700&family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        ::-webkit-scrollbar{width:3px;}
        ::-webkit-scrollbar-track{background:#0a0a0f;}
        ::-webkit-scrollbar-thumb{background:#5b4eff;border-radius:99px;}
        .nav-link{font-size:.8rem;letter-spacing:.12em;text-transform:uppercase;color:#888;text-decoration:none;transition:color .2s;font-weight:500;}
        .nav-link:hover,.nav-link.active{color:#e8e8f0;}
        .nav-link.active{color:#a89dff;}
        .hero-display{font-family:'Cormorant Garamond',serif;font-weight:300;font-size:clamp(3.5rem,9vw,8rem);line-height:1.0;letter-spacing:-.02em;color:#f0f0f8;}
        .hero-display em{font-style:italic;color:#a89dff;}
        .section-num{font-size:.7rem;letter-spacing:.2em;color:#5b4eff;text-transform:uppercase;font-weight:700;display:block;margin-bottom:12px;}
        .section-title{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:clamp(2rem,5vw,3.5rem);line-height:1.1;color:#f0f0f8;}
        .skill-tag{display:inline-block;padding:6px 16px;border:1px solid #2a2a3a;border-radius:99px;font-size:.8rem;letter-spacing:.04em;color:#aaa;transition:all .2s;cursor:default;}
        .skill-tag:hover{border-color:#5b4eff;color:#a89dff;background:rgba(91,78,255,.08);}
        .project-card{border:1px solid #1a1a2a;border-radius:16px;padding:40px;background:#0f0f1a;position:relative;overflow:hidden;transition:border-color .3s,transform .3s;}
        .project-card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,#5b4eff,transparent);opacity:0;transition:opacity .3s;}
        .project-card:hover{border-color:#2d2d50;transform:translateY(-4px);}
        .project-card:hover::before{opacity:1;}
        .metric-box{background:linear-gradient(135deg,rgba(91,78,255,.15),rgba(168,157,255,.05));border:1px solid rgba(91,78,255,.2);border-radius:12px;padding:20px 28px;text-align:center;}
        .metric-number{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:2.8rem;color:#a89dff;line-height:1;}
        .contact-input{width:100%;padding:14px 18px;background:#0f0f1a;border:1px solid #1e1e30;border-radius:10px;color:#e8e8f0;font-family:'DM Sans',sans-serif;font-size:.95rem;outline:none;transition:border-color .2s;}
        .contact-input:focus{border-color:#5b4eff;}
        .contact-input::placeholder{color:#444;}
        .send-btn{background:linear-gradient(135deg,#5b4eff,#8b7fff);color:white;border:none;padding:14px 36px;border-radius:10px;font-family:'DM Sans',sans-serif;font-size:.9rem;font-weight:500;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:opacity .2s,transform .2s;}
        .send-btn:hover{opacity:.88;transform:translateY(-1px);}
        .contact-link{display:flex;align-items:center;gap:12px;padding:16px 20px;border:1px solid #1a1a2a;border-radius:12px;color:#aaa;text-decoration:none;transition:all .2s;font-size:.88rem;}
        .contact-link:hover{border-color:#5b4eff;color:#e8e8f0;background:rgba(91,78,255,.06);}
        .divider{border:none;border-top:1px solid #1a1a2a;margin:0;}
        .edu-card{padding:32px 0;border-bottom:1px solid #131320;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;}
        .hero-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 18px;border:1px solid #2a2a3a;border-radius:99px;font-size:.78rem;letter-spacing:.08em;color:#888;text-transform:uppercase;}
        .hero-badge-dot{width:6px;height:6px;border-radius:50%;background:#5b4eff;box-shadow:0 0 8px #5b4eff;}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);}}
        @media(max-width:640px){.project-card{padding:24px;}.edu-card{flex-direction:column;}.two-col{grid-template-columns:1fr!important;}.contact-grid{grid-template-columns:1fr!important;}}
      `}</style>

      {/* NAV */}
      <nav style={{
        position:"fixed",top:0,left:0,right:0,zIndex:100,
        padding:"0 5vw",height:"64px",
        display:"flex",alignItems:"center",justifyContent:"space-between",
        background:scrolled?"rgba(10,10,15,0.92)":"transparent",
        backdropFilter:scrolled?"blur(16px)":"none",
        borderBottom:scrolled?"1px solid #1a1a2a":"none",
        transition:"all .4s ease",
      }}>
        <a href="#hero" style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.3rem",fontWeight:600,color:"#e8e8f0",textDecoration:"none",letterSpacing:".02em"}}>VG</a>
        <div style={{display:"flex",gap:"clamp(16px, 3vw, 36px)",flexWrap:"wrap"}}>
          {navLinks.map(link=>(
            <a key={link} href={`#${link.toLowerCase()}`} className={`nav-link${activeSection===link.toLowerCase()?" active":""}`}>{link}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" style={{minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",padding:"100px 5vw 60px",position:"relative",overflow:"hidden",maxWidth:"1200px",margin:"0 auto"}}>
        <div style={{position:"absolute",top:"20%",right:"-10%",width:"500px",height:"500px",borderRadius:"50%",background:"radial-gradient(circle,rgba(91,78,255,.12) 0%,transparent 70%)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",bottom:"15%",left:"-5%",width:"300px",height:"300px",borderRadius:"50%",background:"radial-gradient(circle,rgba(168,157,255,.07) 0%,transparent 70%)",pointerEvents:"none"}}/>
        <div style={{opacity:0,animation:"fadeInUp 0.8s ease 0.2s forwards"}}>
          <div className="hero-badge" style={{marginBottom:"40px"}}>
            <span className="hero-badge-dot"/>
            Open to opportunities
          </div>
          <h1 className="hero-display">Vontela<br/><em>Gopika</em></h1>
          <p style={{marginTop:"28px",fontSize:"1.05rem",color:"#666",fontWeight:300,letterSpacing:".04em",maxWidth:"420px",lineHeight:"1.7"}}>
            AI & ML Enthusiast · Problem Solver · Developer<br/>
            Building intelligent systems that matter.
          </p>
          <div style={{display:"flex",gap:"16px",marginTop:"48px",flexWrap:"wrap"}}>
            <a href="#projects" style={{padding:"13px 32px",background:"linear-gradient(135deg,#5b4eff,#8b7fff)",color:"white",borderRadius:"10px",textDecoration:"none",fontSize:".85rem",letterSpacing:".08em",textTransform:"uppercase",fontWeight:500}}>View Work</a>
            <a href="#contact" style={{padding:"13px 32px",border:"1px solid #2a2a3a",color:"#aaa",borderRadius:"10px",textDecoration:"none",fontSize:".85rem",letterSpacing:".08em",textTransform:"uppercase",fontWeight:500}}>Get in Touch</a>
          </div>
          <div style={{display:"flex",gap:"48px",marginTop:"80px",flexWrap:"wrap"}}>
            {[["8.8","CGPA","B.Tech AIML"],["84%","Accuracy","Top Project"],["BVRIT","College","Hyderabad"]].map(([val,label,sub])=>(
              <div key={label}>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"2.2rem",fontWeight:600,color:"#a89dff",lineHeight:1}}>{val}</div>
                <div style={{fontSize:".7rem",letterSpacing:".14em",textTransform:"uppercase",color:"#555",marginTop:"4px"}}>{label}</div>
                <div style={{fontSize:".78rem",color:"#444",marginTop:"2px"}}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider"/>

      {/* ABOUT */}
      <section id="about" style={{padding:"100px 5vw",maxWidth:"1200px",margin:"0 auto"}}>
        <FadeIn><span className="section-num">01 — About</span><h2 className="section-title">Who I Am</h2></FadeIn>
        <div className="two-col" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"60px",marginTop:"48px"}}>
          <FadeIn delay={0.1}>
            <p style={{fontSize:"1.05rem",lineHeight:"1.85",color:"#888",fontWeight:300}}>I am a B.Tech student specialising in <span style={{color:"#a89dff"}}>Artificial Intelligence and Machine Learning</span> at BV Raju Institute of Technology with a CGPA of 8.8.</p>
            <p style={{fontSize:"1.05rem",lineHeight:"1.85",color:"#888",fontWeight:300,marginTop:"20px"}}>Passionate about solving real-world problems using AI — from classical ML to deep learning and computer vision. Continuously learning, continuously building.</p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px"}}>
              {[["AI & ML","Core passion"],["Python","Primary language"],["Problem Solver","By nature"],["Continuous Learner","Always growing"]].map(([t,s])=>(
                <div key={t} style={{padding:"20px",border:"1px solid #1a1a2a",borderRadius:"12px",background:"#0f0f1a"}}>
                  <div style={{fontSize:".9rem",fontWeight:500,color:"#c8c8e0"}}>{t}</div>
                  <div style={{fontSize:".75rem",color:"#555",marginTop:"4px",letterSpacing:".06em"}}>{s}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <hr className="divider"/>

      {/* SKILLS */}
      <section id="skills" style={{padding:"100px 5vw",maxWidth:"1200px",margin:"0 auto"}}>
        <FadeIn><span className="section-num">02 — Skills</span><h2 className="section-title">Technical Arsenal</h2></FadeIn>
        <div style={{marginTop:"56px",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"40px"}}>
          {Object.entries(skills).map(([cat,items],i)=>(
            <FadeIn key={cat} delay={i*.08}>
              <div>
                <div style={{fontSize:".7rem",letterSpacing:".18em",textTransform:"uppercase",color:"#5b4eff",fontWeight:700,marginBottom:"20px"}}>{cat}</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:"10px"}}>
                  {items.map(s=><span key={s} className="skill-tag">{s}</span>)}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <hr className="divider"/>

      {/* PROJECTS */}
      <section id="projects" style={{padding:"100px 5vw",maxWidth:"1200px",margin:"0 auto"}}>
        <FadeIn><span className="section-num">03 — Projects</span><h2 className="section-title">What I've Built</h2></FadeIn>
        <div style={{marginTop:"56px",display:"grid",gap:"24px"}}>
          {projects.map((p,i)=>(
            <FadeIn key={p.id} delay={i*.1}>
              <div className="project-card">
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"24px"}}>
                  <div style={{flex:1,minWidth:"260px"}}>
                    <div style={{fontSize:".7rem",color:"#5b4eff",letterSpacing:".16em",textTransform:"uppercase",fontWeight:700,marginBottom:"16px"}}>Project {p.id}</div>
                    <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:"1.9rem",color:"#f0f0f8",lineHeight:1.2}}>{p.title}</h3>
                    <p style={{marginTop:"16px",fontSize:".92rem",lineHeight:"1.75",color:"#666",fontWeight:300,maxWidth:"560px"}}>{p.desc}</p>
                    <div style={{display:"flex",flexWrap:"wrap",gap:"8px",marginTop:"24px"}}>
                      {p.tags.map(t=>(
                        <span key={t} style={{padding:"4px 12px",background:"rgba(91,78,255,.12)",border:"1px solid rgba(91,78,255,.2)",borderRadius:"99px",fontSize:".75rem",color:"#a89dff",letterSpacing:".06em"}}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-number">{p.metric}</div>
                    <div style={{fontSize:".7rem",color:"#666",marginTop:"6px",letterSpacing:".12em",textTransform:"uppercase"}}>{p.metricLabel}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <hr className="divider"/>

      {/* EDUCATION */}
      <section id="education" style={{padding:"100px 5vw",maxWidth:"1200px",margin:"0 auto"}}>
        <FadeIn><span className="section-num">04 — Education</span><h2 className="section-title">Academic Journey</h2></FadeIn>
        <div style={{marginTop:"56px"}}>
          {[
            {period:"2023 — 2027",degree:"B.Tech in AI & Machine Learning",institution:"BV Raju Institute of Technology",result:"CGPA: 8.8"},
            {period:"2021 — 2023",degree:"Intermediate (MPC)",institution:"Sri Chaitanya Junior College",result:""},
            {period:"2020 — 2021",degree:"Secondary School Certificate",institution:"Sri Chaitanya School",result:""},
          ].map((e,i)=>(
            <FadeIn key={e.degree} delay={i*.1}>
              <div className="edu-card">
                <div>
                  <div style={{fontSize:".75rem",color:"#5b4eff",letterSpacing:".14em",textTransform:"uppercase",fontWeight:700,marginBottom:"10px"}}>{e.period}</div>
                  <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.5rem",fontWeight:600,color:"#f0f0f8"}}>{e.degree}</div>
                  <div style={{fontSize:".88rem",color:"#555",marginTop:"6px"}}>{e.institution}</div>
                </div>
                {e.result&&<div style={{padding:"10px 22px",border:"1px solid rgba(91,78,255,.25)",borderRadius:"10px",fontSize:".85rem",color:"#a89dff",background:"rgba(91,78,255,.08)",fontWeight:500,whiteSpace:"nowrap",alignSelf:"center"}}>{e.result}</div>}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <hr className="divider"/>

      {/* CONTACT */}
      <section id="contact" style={{padding:"100px 5vw",maxWidth:"1200px",margin:"0 auto"}}>
        <FadeIn>
          <span className="section-num">05 — Contact</span>
          <h2 className="section-title">Let's Connect</h2>
          <p style={{marginTop:"16px",fontSize:"1rem",color:"#555",fontWeight:300,maxWidth:"440px",lineHeight:"1.7"}}>Open to opportunities, collaborations, or just a good conversation about AI and technology.</p>
        </FadeIn>
        <div className="contact-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"60px",marginTop:"56px"}}>
          <FadeIn delay={0.1}>
            {sent?(
              <div style={{padding:"48px 32px",border:"1px solid rgba(91,78,255,.25)",borderRadius:"16px",textAlign:"center",background:"rgba(91,78,255,.06)"}}>
                <div style={{fontSize:"2.5rem",marginBottom:"16px"}}>✦</div>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.6rem",color:"#a89dff"}}>Message Sent!</div>
                <div style={{fontSize:".88rem",color:"#555",marginTop:"8px"}}>I'll get back to you soon.</div>
              </div>
            ):(
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                style={{display:"flex",flexDirection:"column",gap:"16px"}}
              >
                <input type="hidden" name="form-name" value="contact"/>
                <input className="contact-input" type="text" name="name" placeholder="Your Name" value={formState.name} onChange={e=>setFormState(s=>({...s,name:e.target.value}))} required/>
                <input className="contact-input" type="email" name="email" placeholder="Your Email" value={formState.email} onChange={e=>setFormState(s=>({...s,email:e.target.value}))} required/>
                <textarea className="contact-input" name="message" placeholder="Your Message" rows={5} value={formState.message} onChange={e=>setFormState(s=>({...s,message:e.target.value}))} required style={{resize:"vertical"}}/>
                <button type="submit" className="send-btn">Send Message →</button>
              </form>
            )}
          </FadeIn>
          <FadeIn delay={0.2}>
            <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
              <a href="mailto:vontelagopika2006@gmail.com" className="contact-link">
                <span style={{fontSize:"1.1rem"}}>✉</span>
                <div><div style={{fontSize:".7rem",letterSpacing:".12em",textTransform:"uppercase",color:"#444",marginBottom:"3px"}}>Email</div><div>vontelagopika2006@gmail.com</div></div>
              </a>
              <a href="tel:+919121340781" className="contact-link">
                <span style={{fontSize:"1.1rem"}}>✆</span>
                <div><div style={{fontSize:".7rem",letterSpacing:".12em",textTransform:"uppercase",color:"#444",marginBottom:"3px"}}>Phone</div><div>+91 9121340781</div></div>
              </a>
              <a href="https://linkedin.com/in/vontelagopika" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span style={{fontSize:"1.1rem",fontWeight:700}}>in</span>
                <div><div style={{fontSize:".7rem",letterSpacing:".12em",textTransform:"uppercase",color:"#444",marginBottom:"3px"}}>LinkedIn</div><div>linkedin.com/in/vontelagopika</div></div>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{borderTop:"1px solid #1a1a2a",padding:"32px 5vw",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"12px"}}>
        <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.1rem",color:"#333"}}>Vontela Gopika</span>
        <span style={{fontSize:".75rem",color:"#333",letterSpacing:".1em"}}>© 2025 — All rights reserved</span>
      </footer>
    </div>
  );
}
