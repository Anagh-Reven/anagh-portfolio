import React from "react";
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import "./App.css";

const projects = [
  {
    title: "ResumeLens AI",
    live: "https://resumelens-ai-one.vercel.app",
    tech: ["Python", "Flask", "React", "PyPDF2", "Tesseract OCR", "OpenRouter"],
    description:
      "A deployed resume-to-job comparison platform with PDF extraction, OCR fallback, skill and keyword analysis, AI-assisted scoring, and practical resume improvement suggestions.",
  },
  {
    title: "Stock Vision",
    live: "https://stock-vision-ruby.vercel.app",
    tech: [
      "Python",
      "Flask",
      "JavaScript",
      "scikit-learn",
      "NumPy",
      "yfinance",
      "Chart.js",
    ],
    description:
      "A deployed stock-market analytics dashboard featuring historical charts, moving averages and linear-regression forecasts, with MAPE backtesting, caching and API rate limiting.",
  },
  {
    title: "RumourKiller",
    live: "https://rumourkiller.vercel.app",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "GDELT",
      "Google News RSS",
      "OpenRouter",
      "Ollama",
    ],
    description:
      "A deployed claim-verification application combining news and fact-check retrieval, source deduplication, relevance scoring and LLM-generated verdicts with rule-based fallback.",
  },
];

const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "Java", "C", "C++", "JavaScript", "SQL"],
  },
  {
    title: "Frontend And backend Development",
    skills: ["React", "HTML", "CSS","Flask", "FastAPI"],
  },
  
  {
    title: "AI / ML",
    skills: [
      "Generative AI",
      "Agentic AI",
      "Prompt Engineering",
      "LLMs",
      "scikit-learn",
    ],
  },
];

const certificates = [
  {
    title: "Introduction to Generative AI",
    issuer: "Simplilearn SkillUp • Powered by Google Cloud",
    date: "September 14, 2026",
    text:
      "Developed understanding of generative artificial intelligence principles, concepts and practical applications.",
    file: "/certificates/generative-ai.pdf",
    credentialLabel: "Certificate ID",
    credentialId: "10731068",
    secondaryCredentialLabel: null,
    secondaryCredentialId: null,
    verification: null,
  },
  {
    title: "Getting Started with Agentic AI",
    issuer: "Great Learning",
    date: "September 14, 2026",
    text:
      "Developed knowledge of Agentic AI concepts, intelligent agents, autonomous workflows and AI-driven decision systems.",
    file: "/certificates/agentic-ai.pdf",
    credentialLabel: "Verification Link",
    credentialId: "https://www.mygreatlearning.com/certificate/CKKKJFRI",
    secondaryCredentialLabel: null,
    secondaryCredentialId: null,
    verification:
      "https://www.mygreatlearning.com/certificate/CKKKJFRI",
  },
  {
    title: "Commonwealth Bank Software Engineering Job Simulation",
    issuer: "Commonwealth Bank × Forage",
    date: "December 19, 2026",
    text:
      "Extended a C#/.NET goal model, built a React/Redux emoji picker, saved icon changes through an API request, and wrote an xUnit test for user-specific goal retrieval.",
    file: "/certificates/commonwealth-bank-software-engineering.pdf",
    credentialLabel: "Enrollment Verification ID",
    credentialId: "6b2629528c7ea0bed13bd08f",
    secondaryCredentialLabel: null,
    secondaryCredentialId: null,
    verification:
      "https://www.theforage.com/completion-certificates/2sNmYuurxgpFYawco/xv8eSGu7nksKNiCQj_2sNmYuurxgpFYawco_6aa3db7d707c12e17f82f04b_1797664110932_completion_certificate.pdf",
  },
  {
    title: "Tata GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata × Forage",
    date: "September 11, 2026",
    text:
      "Exploratory data analysis and risk profiling, AI-based delinquency prediction, business reporting, data storytelling and AI-driven collections strategy.",
    file: "/certificates/tata-genai.pdf",
    credentialLabel: "User Verification ID",
    credentialId: "6aa3db7d707c12e17f82f04b",
    secondaryCredentialLabel: "Enrollment Verification ID",
    secondaryCredentialId: "6aa3dc17166082799d42b5da",
    verification: null,
  },
];

function App() {
  const openProject = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="app">
      <nav className="navbar">
        <a className="logo" href="#home">
          Anagh Tiwari<span>.</span>
        </a>

        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        {/* HERO */}

        <section id="home" className="hero">
          <div className="heroGlow glowOne"></div>
          <div className="heroGlow glowTwo"></div>

          <div className="heroContent">
            <div className="specializationLine">
              <span></span>
              Artificial Intelligence and Machine Learning Specialization
            </div>

            <h1 className="heroName">
              Hi, I'm <span>Anagh Tiwari.</span>
            </h1>

            <h1 className="heroStatement">
              I build <span>AI-powered products</span> that turn ideas into
              working software.
            </h1>

            <p className="heroIntro">
              I'm a Computer Science and Engineering student specializing in
              Artificial Intelligence and Machine Learning at Graphic Era Hill
              University, Dehradun. I enjoy working across AI, machine learning,
              software development, backend systems and modern frontend
              technologies to turn technical ideas into complete applications.
              My work includes deployed products in resume intelligence, stock
              analytics and AI-powered information verification.
            </p>

            <div className="heroButtons">
              <a href="#projects" className="primaryButton">
                View my projects
                <ArrowUpRight size={17} />
              </a>

              <a href="#contact" className="outlineButton">
                Contact me
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT */}

        <section id="about" className="section">
          <SectionTitle number="01" title="About Me" />

          <div className="aboutLayout">
            <div className="aboutMain">
              <p className="largeParagraph">
                I am a Computer Science student who prefers learning technology
                by building real applications rather than limiting myself to
                theory.
              </p>

              <p>
                My primary areas of interest are Artificial Intelligence,
                Machine Learning and full-stack software development. I enjoy
                understanding how intelligent systems work, designing the
                backend logic behind applications, and then connecting that
                intelligence to usable interfaces.
              </p>

              <p>
                Through my projects I have worked with Python, React, Flask,
                FastAPI, machine-learning libraries, LLM APIs, OCR, financial
                market data and information-retrieval systems. I have also
                deployed my projects so they can be used outside my local
                development environment.
              </p>

              <p>
                Alongside technical development, I have worked as a
                Project-Based Learning team leader across four semesters. That
                experience involved coordinating team members, assigning work,
                tracking progress, contributing code, taking responsibility for
                backend development, preparing reports and leading project
                presentations.
              </p>

              <p>
                I am continuing to strengthen my understanding of Generative AI,
                Agentic AI, LLMs and practical machine-learning systems while
                looking for opportunities where I can contribute to meaningful
                software and continue growing as a developer.
              </p>
            </div>

            <aside className="aboutSide">
              <div className="infoCard">
                <span>FOCUS</span>
                <strong>AI / ML</strong>
                <p>
                  Generative AI, Agentic AI and Prompt Engineering.
                </p>
              </div>

              <div className="infoCard">
                <span>DEVELOPMENT</span>
                <strong>Software & Full Stack Development</strong>
                <p>
                  Modern software, frontend interfaces and Python backend
                  development.
                </p>
              </div>

              <div className="infoCard">
                <span>APPROACH</span>
                <strong>Build & Deploy</strong>
                <p>
                  Turning concepts into usable and deployed applications.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* EDUCATION */}

        <section id="education" className="section">
          <SectionTitle number="02" title="Education" />

          <div className="educationGrid">
            <article className="educationCard mainEducation">
              <GraduationCap size={28} />

              <div>
                <span className="date">2023 — 2027</span>

                <h3>
                  B.Tech in Computer Science & Engineering
                </h3>

                <h4>
                  Artificial Intelligence & Machine Learning Specialisation
                </h4>

                <p>Graphic Era Hill University, Dehradun</p>

                <small>Final Year • Semester VII</small>
              </div>
            </article>

            <article className="educationCard">
              <GraduationCap size={25} />

              <div>
                <span className="date">Completed 2023</span>

                <h3>Class XII</h3>

                <p>RPS Public School</p>

                <small>Dharuhera, Haryana</small>
              </div>
            </article>
          </div>
        </section>

        {/* PROJECTS */}

        <section id="projects" className="section">
          <SectionTitle number="03" title="Projects" />

          <p className="sectionIntro">
            These are projects I designed, developed and deployed. Click the
            project thumbnail to open the live application.
          </p>

          <div className="projects">
            {projects.map((project, index) => (
              <article className="projectCard" key={project.title}>
                <div className="projectLabel">
                  PROJECT <strong>{index + 1  }</strong>
                </div>
                
                <div
                  className="projectPreview"
                  role="link"
                  tabIndex={0}
                  onClick={() => openProject(project.live)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") openProject(project.live);
                  }}
                >
                  <iframe
                    src={project.live}
                    title={`${project.title} preview`}
                    loading="lazy"
                  ></iframe>

                  <div className="previewOverlay">
                    <span>
                      Open Live Project
                      <ExternalLink size={17} />
                    </span>
                  </div>
                </div>

                <div className="projectContent">
                  <div className="projectHeading">
                    <div className="liveBadge">
                      <i></i>
                      LIVE PROJECT
                    </div>
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="techTags">
                    {project.tech.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="projectLink"
                  >
                    Visit Live Demo
                    <ExternalLink size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}

        <section id="skills" className="section">
          <SectionTitle number="04" title="Technical Skills" />

          <div className="skillsGrid">
            {skillGroups.map((group) => (
              <div className="skillCard" key={group.title}>
                <Code2 size={22} />

                <h3>{group.title}</h3>

                <div className="skills">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}

        <section id="experience" className="section">
          <SectionTitle number="05" title="Experience & Leadership" />

          <div className="experienceList">
            <article className="experienceCard">
              <div className="experienceIcon">
                <BriefcaseBusiness />
              </div>

              <div className="experienceContent">
                <div className="experienceTop">
                  <div>
                    <h3>Commonwealth Bank Software Engineering</h3>
                    <p>Job Simulation • Forage</p>
                  </div>

                  <span>Dec 2026</span>
                </div>

                <ul>
                  <li>
                    Added optional goal icons to the C#/.NET backend and built
                    a React/Redux emoji picker to edit them.
                  </li>
                  <li>
                    Connected icon changes to an Axios PUT request and wrote an
                    xUnit test for user-specific goal retrieval.
                  </li>
                </ul>
              </div>
            </article>

            <article className="experienceCard">
              <div className="experienceIcon">
                <BriefcaseBusiness />
              </div>

              <div className="experienceContent">
                <div className="experienceTop">
                  <div>
                    <h3>Tata GenAI Powered Data Analytics</h3>
                    <p>Job Simulation • Forage</p>
                  </div>

                  <span>Aug — Sep 2026</span>
                </div>

                <ul>
                  <li>
                    Reviewed customer data for quality issues and delinquency
                    risk indicators.
                  </li>
                  <li>
                    Prepared an exploratory data analysis report and conceptual
                    predictive modelling plan.
                  </li>
                  <li>
                    Developed a business report and AI-powered collections
                    strategy presentation.
                  </li>
                  <li>
                    Considered responsible AI safeguards and human oversight.
                  </li>
                </ul>
              </div>
            </article>

            <article className="experienceCard">
              <div className="experienceIcon">
                <BriefcaseBusiness />
              </div>

              <div className="experienceContent">
                <div className="experienceTop">
                  <div>
                    <h3>Project-Based Learning (PBL) Team Leader</h3>
                    <p>Graphic Era Hill University</p>
                  </div>

                  <span>Semesters III — VI</span>
                </div>

                <ul>
                  <li>
                    Led a four-member team across four semesters of
                    Project-Based Learning.
                  </li>
                  <li>
                    Assigned tasks, tracked progress and led backend
                    development.
                  </li>
                  <li>
                    Contributed directly to project code and technical
                    implementation.
                  </li>
                  <li>
                    Prepared reports and led presentations from synopsis through
                    final project delivery.
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        {/* CERTIFICATES */}
        <section id="certificates" className="section">
          <SectionTitle number="06" title="Certificates & Highlights" />

          <div className="certificateGrid">
            {certificates.map((certificate, index) => (
              <article className="certificateCard" key={certificate.title}>
                <div className="certificateTop">
                  <Award size={25} />
                  <span>0{index + 1}</span>
                </div>

                <h3>{certificate.title}</h3>

                <h4>{certificate.issuer}</h4>

                <p className="certificateDescription">
                  {certificate.text}
                </p>

                <small className="certificateDate">
                  {certificate.date}
                </small>

                <a
                  href={certificate.file}
                  target="_blank"
                  rel="noreferrer"
                  className="certificatePreview"
                >
                  <iframe
                    src={`${certificate.file}#toolbar=0&navpanes=0&scrollbar=0`}
                    title={`${certificate.title} Certificate`}
                    className="certificatePreviewFrame"
                  />

                  <div className="certificatePreviewOverlay">
                    <span>
                      View Certificate
                      <ExternalLink size={16} />
                    </span>
                  </div>
                </a>

                <div className="credentialBox">
                  <span>{certificate.credentialLabel}</span>

                  <strong>
                    {certificate.credentialId}
                  </strong>

                  {certificate.secondaryCredentialId && (
                    <>
                      <span className="secondaryCredentialLabel">
                        {certificate.secondaryCredentialLabel}
                      </span>

                      <strong>
                        {certificate.secondaryCredentialId}
                      </strong>
                    </>
                  )}
                </div>

                <div className="certificateActions">
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Certificate
                    <ExternalLink size={14} />
                  </a>

                  {certificate.verification && (
                    <a
                      href={certificate.verification}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Verify Credential
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}

        <section id="contact" className="section contactSection">
          <p className="contactEyebrow">LET'S CONNECT</p>

          <h2>Want to build something interesting?</h2>

          <p className="contactIntro">
            I'm interested in software development, AI/ML and full-stack
            opportunities where I can contribute to real products, solve
            meaningful problems and continue developing my technical skills.
          </p>

          <div className="contactGrid">
            <a href="mailto:anaghtiwari180@gmail.com">
              <Mail />
              <div>
                <span>Email</span>
                <strong>anaghtiwari180@gmail.com</strong>
              </div>
            </a>

            <a
              href="https://github.com/Anagh-Reven"
              target="_blank"
              rel="noreferrer"
            >
              <Github />
              <div>
                <span>GitHub</span>
                <strong>Anagh-Reven</strong>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/anagh-tiwari-42495b359"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin />
              <div>
                <span>LinkedIn</span>
                <strong>Anagh Tiwari</strong>
              </div>
            </a>

            <a href="tel:+917425976725">
              <Phone />
              <div>
                <span>Phone</span>
                <strong>+91 74259 76725</strong>
              </div>
            </a>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 Anagh Tiwari</span>
        <span>AI / ML • Software Development • Full Stack Development</span>
      </footer>
    </div>
  );
}

function SectionTitle({ number, title }) {
  return (
    <div className="sectionTitle">
      <span>{number}</span>
      <h2>{title}</h2>
      <div></div>
    </div>
  );
}

export default App;


