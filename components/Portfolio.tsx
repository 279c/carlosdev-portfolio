
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

type Language = "en" | "fr";
type Theme = "dark" | "light";

const webSkills = [
  "HTML", "CSS", "JavaScript", "React", "Next.js",
  "TypeScript", "Node.js", "Python", "PHP",
];

const mobileSkills = [
  "Flutter", "Dart", "React Native", "Kotlin", "Swift", "Java",
];

const SOCIAL_LINKS = {
  github: "https://github.com/279c",
  linkedin: "",
};

const CONTACT_INFO = {
  email: "fleurantcarlos2.0@gmail.com",
  whatsapp: "+50932218208",
  phones: ["+50932218208", "+50934365022"],
};

// Ikon pou tout lyen ekstèn yo
function ExternalLinkIcon() {
  return (
    <svg
      className="external-link-icon"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{
        display: "inline-block",
        verticalAlign: "middle",
        flexShrink: 0,
      }}
    >
      <path d="M14 4h6v6" />
      <path d="M20 4 10 14" />
      <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
    </svg>
  );
}

const sectionIds = [
  "about", "skills", "projects", "services", "experience", "contact",
];

const translations = {
  en: {
    nav: ["About", "Skills", "Projects", "Services", "Experience", "Contact"],
    availability: "Available for opportunities",
    hello: "Hi, I'm",
    roles: ["Full-Stack Developer", "Web Developer", "Software Developer"],
    intro: "I build modern, responsive and useful digital experiences. Explore my skills and projects, or get in touch to discuss your next idea.",
    work: "Explore my work",
    contactMe: "Contact me",
    downloadCv: "Download CV",
    githubProfile: "View my GitHub",
    githubContact: "Visit my GitHub profile",
    aboutKicker: "A little about me",
    aboutTitle: "About Me",
    aboutText: "I am a developer focused on building thoughtful digital products and solving real problems with technology.",
    approach: "My approach",
    approachText: "I value clean interfaces, reliable functionality, responsive layouts and continuous learning.",
    looking: "What I'm looking for",
    lookingText: "Freelance projects, professional opportunities and collaborations where I can create value.",
    skillsKicker: "Tools I work with",
    skillsTitle: "Skills & Technologies",
    skillsText: "Technologies and tools I use for web and mobile development.",
    web: "Web Development",
    mobile: "Mobile App Development",
    projectsKicker: "Selected work",
    projectsTitle: "Featured Projects",
    projectsText: "A selection of my work. Replace the examples with your real projects and links.",
    projectOne: "CarlosDev Portfolio",
    projectOneText: "My personal portfolio to present my skills, services and work.",
    projectTwo: "Project coming soon",
    projectTwoText: "This space is ready for a real web application or client project.",
    projectThree: "Mobile project coming soon",
    projectThreeText: "This space is ready for an Android or iOS application.",
    projectFour: "Web application",
    projectFourText: "A space for another web development project.",
    projectFive: "Full-Stack application",
    projectFiveText: "A space for a full-stack application or client project.",
    projectSix: "Mobile application",
    projectSixText: "A space for another mobile application.",
    liveDemo: "Live Demo",
    sourceCode: "Source Code",
    seeMore: "See more projects",
    seeLess: "Show less",
    servicesKicker: "How I can help",
    servicesTitle: "Services",
    serviceOne: "Web Development",
    serviceOneText: "Responsive websites and modern web applications.",
    serviceTwo: "Full-Stack Solutions",
    serviceTwoText: "Frontend, backend and API integration.",
    serviceThree: "Mobile Development",
    serviceThreeText: "Cross-platform and native mobile app development.",
    statsTitle: "My Development Toolkit",
    webCount: "Web technologies",
    mobileCount: "Mobile technologies",
    languagesCount: "Portfolio languages",
    experienceKicker: "My journey",
    experienceTitle: "Experience & Education",
    experienceText: "Professional experience and education details will appear here once added.",
    experienceEmpty: "Add your real work experience, courses, certificates or education here.",
    testimonialsKicker: "Kind words",
    testimonialsTitle: "Testimonials",
    testimonialsEmpty: "Client and collaborator testimonials will appear here when available.",
    contactKicker: "Let's work together",
    contactTitle: "Have a project in mind?",
    contactText: "Tell me about your idea. I would be glad to hear from you.",
    name: "Your name",
    email: "Your email",
    message: "Your message",
    send: "Send message",
    sending: "Sending…",
    sent: "Your message was sent. Thank you!",
    formError: "The form could not be sent. Please email me directly.",
    direct: "Or contact me directly",
    footer: "Designed and built by Fleurant Carlos.",
    backTop: "Back to top",
  },

  fr: {
    nav: ["À propos", "Compétences", "Projets", "Services", "Parcours", "Contact"],
    availability: "Disponible pour de nouvelles opportunités",
    hello: "Bonjour, je suis",
    roles: ["Développeur Full-Stack", "Développeur Web", "Développeur logiciel"],
    intro: "Je crée des expériences numériques modernes, adaptatives et utiles. Découvrez mes compétences et mes projets, ou contactez-moi pour discuter de votre prochaine idée.",
    work: "Voir mes projets",
    contactMe: "Me contacter",
    downloadCv: "Télécharger mon CV",
    githubProfile: "Voir mon GitHub",
    githubContact: "Visiter mon profil GitHub",
    aboutKicker: "Un peu à propos de moi",
    aboutTitle: "À propos de moi",
    aboutText: "Je suis développeur et je me concentre sur la création de produits numériques réfléchis et la résolution de problèmes concrets grâce à la technologie.",
    approach: "Mon approche",
    approachText: "J'accorde de l'importance aux interfaces soignées, aux fonctionnalités fiables, aux mises en page adaptatives et à l'apprentissage continu.",
    looking: "Ce que je recherche",
    lookingText: "Des projets freelance, des opportunités professionnelles et des collaborations où je peux apporter de la valeur.",
    skillsKicker: "Mes outils de travail",
    skillsTitle: "Compétences et technologies",
    skillsText: "Technologies et outils utilisés pour le développement Web et mobile.",
    web: "Développement Web",
    mobile: "Développement mobile",
    projectsKicker: "Réalisations sélectionnées",
    projectsTitle: "Projets à la une",
    projectsText: "Une sélection de mes réalisations. Remplacez les exemples par vos vrais projets et leurs liens.",
    projectOne: "Portfolio CarlosDev",
    projectOneText: "Mon portfolio personnel pour présenter mes compétences, mes services et mes réalisations.",
    projectTwo: "Projet à venir",
    projectTwoText: "Cet espace est prêt pour une application Web ou un projet client réel.",
    projectThree: "Projet mobile à venir",
    projectThreeText: "Cet espace est prêt pour une application Android ou iOS.",
    projectFour: "Application Web",
    projectFourText: "Un espace pour présenter un autre projet de développement Web.",
    projectFive: "Application Full-Stack",
    projectFiveText: "Un espace pour présenter une application Full-Stack ou un projet client.",
    projectSix: "Application mobile",
    projectSixText: "Un espace pour présenter une autre application mobile.",
    liveDemo: "Démo en ligne",
    sourceCode: "Code source",
    seeMore: "Voir plus de projets",
    seeLess: "Voir moins",
    servicesKicker: "Comment je peux vous aider",
    servicesTitle: "Services",
    serviceOne: "Développement Web",
    serviceOneText: "Sites adaptatifs et applications Web modernes.",
    serviceTwo: "Solutions Full-Stack",
    serviceTwoText: "Frontend, backend et intégration d'API.",
    serviceThree: "Développement mobile",
    serviceThreeText: "Développement d'applications mobiles multiplateformes et natives.",
    statsTitle: "Mes outils de développement",
    webCount: "Technologies Web",
    mobileCount: "Technologies mobiles",
    languagesCount: "Langues du portfolio",
    experienceKicker: "Mon parcours",
    experienceTitle: "Expérience et formation",
    experienceText: "Les informations sur mon parcours professionnel et ma formation seront ajoutées ici.",
    experienceEmpty: "Ajoutez ici vos expériences réelles, formations, cours ou certificats.",
    testimonialsKicker: "Témoignages",
    testimonialsTitle: "Avis",
    testimonialsEmpty: "Les témoignages des clients et collaborateurs seront affichés ici lorsqu'ils seront disponibles.",
    contactKicker: "Travaillons ensemble",
    contactTitle: "Vous avez un projet en tête ?",
    contactText: "Parlez-moi de votre idée. Je serais ravi d'échanger avec vous.",
    name: "Votre nom",
    email: "Votre e-mail",
    message: "Votre message",
    send: "Envoyer le message",
    sending: "Envoi…",
    sent: "Votre message a été envoyé. Merci !",
    formError: "Le formulaire n'a pas pu être envoyé. Veuillez m'écrire directement.",
    direct: "Ou contactez-moi directement",
    footer: "Conçu et réalisé par Fleurant Carlos.",
    backTop: "Retour en haut",
  },
};

const projects = [
  {
    title: "CarlosDev Portfolio",
    description: "projectOneText",
    tags: ["Next.js", "React", "TypeScript", "CSS"],
    demo: "",
    github: "",
  },
  {
    title: "Project 02",
    description: "projectTwoText",
    tags: ["React", "Node.js"],
    demo: "",
    github: "",
  },
  {
    title: "Project 03",
    description: "projectThreeText",
    tags: ["Flutter", "Dart"],
    demo: "",
    github: "",
  },
  {
    title: "Project 04",
    description: "projectFourText",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "",
    github: "",
  },
  {
    title: "Project 05",
    description: "projectFiveText",
    tags: ["Next.js", "TypeScript", "Node.js"],
    demo: "",
    github: "",
  },
  {
    title: "Project 06",
    description: "projectSixText",
    tags: ["Flutter", "Dart"],
    demo: "",
    github: "",
  },
] as const;

export default function Portfolio() {
  const [language, setLanguage] = useState<Language>("fr");
  const [theme, setTheme] = useState<Theme>("dark");
  const [roleIndex, setRoleIndex] = useState(0);
  const [sending, setSending] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const t = translations[language];

  const visibleProjects = showAllProjects
    ? projects
    : projects.slice(0, 3);

  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`;

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem("carlosdev-theme");

      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      }
    } catch {
      // Le site continue de fonctionner même si localStorage est indisponible.
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      window.localStorage.setItem("carlosdev-theme", theme);
    } catch {
      // Le thème fonctionne toujours pendant la session.
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % t.roles.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [t.roles.length]);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 450);

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 800) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (sending) return;

    setSending(true);
    setFormMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      const result = (await response.json()) as {
        error?: string;
        ok?: boolean;
      };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Request failed");
      }

      form.reset();
      setFormMessage(t.sent);
    } catch {
      setFormMessage(t.formError);
    } finally {
      setSending(false);
    }
  }

  function toggleLanguage() {
    setLanguage((current) => (current === "en" ? "fr" : "en"));
    setRoleIndex(0);
  }

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <a
            className="logo"
            href="#home"
            aria-label="CarlosDev home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="logo-word">
              Carlos<span>Dev</span>.
            </span>
          </a>

          <nav
            id="main-navigation"
            className={`nav-menu ${menuOpen ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            <div className="nav-links">
              {t.nav.map((item, index) => (
                <a
                  key={sectionIds[index]}
                  href={`#${sectionIds[index]}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>

            <div className="header-controls">
              <button
                className="language-button icon-button"
                type="button"
                onClick={toggleLanguage}
                aria-label={
                  language === "en"
                    ? "Passer la langue en français"
                    : "Switch language to English"
                }
                title={language === "en" ? "Switch to French" : "Switch to English"}
              >
                {language === "en" ? "FR" : "EN"}
              </button>

              <button
                className="theme-button icon-button"
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Passer en mode clair"
                    : "Passer en mode sombre"
                }
                title={
                  theme === "dark"
                    ? "Passer en mode clair"
                    : "Passer en mode sombre"
                }
              >
                {theme === "dark" ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2 M12 20v2 M4.93 4.93l1.42 1.42 M17.65 17.65l1.42 1.42 M2 12h2 M20 12h2 M4.93 19.07l1.42-1.42 M17.65 6.35l1.42-1.42" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
                  </svg>
                )}
              </button>
            </div>
          </nav>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={
              menuOpen
                ? "Fermer le menu de navigation"
                : "Ouvrir le menu de navigation"
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy reveal">
            <div className="eyebrow">
              <span className="status-dot" />
              {t.availability}
            </div>

            <h1>
              {t.hello}
              <br />
              <span>Fleurant Carlos.</span>
            </h1>

            <h2 className="typing-role" aria-live="polite">
              {t.roles[roleIndex]}
              <span className="typing-cursor">|</span>
            </h2>

            <p className="lead">{t.intro}</p>

            <div className="actions">
              <a className="button primary" href="#projects">
                {t.work}
              </a>

              <a className="button secondary" href="#contact">
                {t.contactMe}
              </a>

              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="button github-button"
                style={{
                  backgroundColor: "#ffffff",
                  color: "#111827",
                  border: "1px solid #ffffff",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  fontWeight: 700,
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                  width="20"
                  height="20"
                  fill="currentColor"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.24-5.11 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>

                {t.githubProfile}
                <ExternalLinkIcon />
              </a>

              <a className="button secondary" href="/cv.pdf" download>
                {t.downloadCv} ↓
              </a>
            </div>

            <div className="hero-tech">
              {["React", "Next.js", "TypeScript", "Node.js"].map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          <div className="portrait-wrap reveal">
            <div className="portrait-glow" />

            <div className="portrait-frame">
              <Image
                src="/images/fleurant-carlos.jpg"
                alt="Portrait de Fleurant Carlos"
                fill
                priority
                sizes="(max-width: 700px) 78vw, 390px"
                className="portrait-image"
              />
            </div>

            <div className="portrait-caption">
              <span>CarlosDev.</span>
              <small>FULL-STACK DEVELOPER</small>
            </div>
          </div>
        </section>

        <section className="section container reveal" id="about">
          <div className="section-heading">
            <span className="kicker">{t.aboutKicker}</span>
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutText}</p>
          </div>

          <div className="two-cards">
            <article className="info-card">
              <span className="card-index">01 /</span>
              <h3>{t.approach}</h3>
              <p>{t.approachText}</p>
            </article>

            <article className="info-card">
              <span className="card-index">02 /</span>
              <h3>{t.looking}</h3>
              <p>{t.lookingText}</p>
            </article>
          </div>
        </section>

        <section className="section container reveal" id="skills">
          <div className="section-heading">
            <span className="kicker">{t.skillsKicker}</span>
            <h2>{t.skillsTitle}</h2>
            <p>{t.skillsText}</p>
          </div>

          <div className="skill-panel">
            <h3>{t.web}</h3>

            <div className="skill-list">
              {webSkills.map((skill) => (
                <span className="skill-chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>

            <div className="mobile-divider" />

            <h3>{t.mobile}</h3>

            <div className="skill-list">
              {mobileSkills.map((skill) => (
                <span className="skill-chip mobile-chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section container reveal" id="projects">
          <div className="section-heading">
            <span className="kicker">{t.projectsKicker}</span>
            <h2>{t.projectsTitle}</h2>
            <p>{t.projectsText}</p>
          </div>

          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className={`project-preview preview-${(index % 3) + 1}`}>
                  <span>
                    {index === 0 ? "CARLOSDEV" : `PROJECT 0${index + 1}`}
                  </span>
                  <strong>&lt;/&gt;</strong>
                </div>

                <div className="project-content">
                  <div className="project-top">
                    <span>0{index + 1}</span>
                    <span className="project-arrow">
                      <ExternalLinkIcon />
                    </span>
                  </div>

                  <h3>{project.title}</h3>
                  <p>{t[project.description]}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <small key={tag}>{tag}</small>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.liveDemo} <ExternalLinkIcon />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.sourceCode} <ExternalLinkIcon />
                      </a>
                    )}

                    {!project.demo && !project.github && index === 0 && (
                      <a href="#contact">
                        {t.contactMe} <ExternalLinkIcon />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {projects.length > 3 && (
            <div className="project-more">
              <button
                className="button secondary"
                type="button"
                onClick={() => setShowAllProjects((current) => !current)}
                aria-expanded={showAllProjects}
              >
                {showAllProjects ? t.seeLess : t.seeMore}
                <span aria-hidden="true">
                  {showAllProjects ? " ↑" : " ↓"}
                </span>
              </button>
            </div>
          )}
        </section>

        <section className="section container reveal" id="services">
          <div className="section-heading">
            <span className="kicker">{t.servicesKicker}</span>
            <h2>{t.servicesTitle}</h2>
          </div>

          <div className="service-grid">
            <article className="service-card">
              <span>01</span>
              <h3>{t.serviceOne}</h3>
              <p>{t.serviceOneText}</p>
            </article>

            <article className="service-card">
              <span>02</span>
              <h3>{t.serviceTwo}</h3>
              <p>{t.serviceTwoText}</p>
            </article>

            <article className="service-card">
              <span>03</span>
              <h3>{t.serviceThree}</h3>
              <p>{t.serviceThreeText}</p>
            </article>
          </div>
        </section>

        <section className="section container reveal" id="toolkit">
          <div className="section-heading">
            <span className="kicker">CarlosDev</span>
            <h2>{t.statsTitle}</h2>
          </div>

          <div className="stats-grid">
            <article className="stat-card">
              <strong>{webSkills.length}</strong>
              <span>{t.webCount}</span>
            </article>

            <article className="stat-card">
              <strong>{mobileSkills.length}</strong>
              <span>{t.mobileCount}</span>
            </article>

            <article className="stat-card">
              <strong>2</strong>
              <span>{t.languagesCount}</span>
            </article>
          </div>
        </section>

        <section className="section container reveal" id="experience">
          <div className="section-heading">
            <span className="kicker">{t.experienceKicker}</span>
            <h2>{t.experienceTitle}</h2>
            <p>{t.experienceText}</p>
          </div>

          <div className="empty-content">
            <span>＋</span>
            <p>{t.experienceEmpty}</p>
          </div>
        </section>

        <section className="section container reveal" id="testimonials">
          <div className="section-heading">
            <span className="kicker">{t.testimonialsKicker}</span>
            <h2>{t.testimonialsTitle}</h2>
          </div>

          <div className="empty-content">
            <span>“</span>
            <p>{t.testimonialsEmpty}</p>
          </div>
        </section>

        <section className="section container reveal" id="contact">
          <div className="contact-layout">
            <div className="contact-copy">
              <span className="kicker">{t.contactKicker}</span>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactText}</p>

              <div className="direct-contact">
                <strong>{t.direct}</strong>

                <a href={`mailto:${CONTACT_INFO.email}`}>
                  ✉️ Email: {CONTACT_INFO.email}
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  💬 WhatsApp: +509 32218208
                </a>

                <a href={`tel:${CONTACT_INFO.phones[0]}`}>
                  📞 Call: +509 32218208
                </a>

                <a href={`tel:${CONTACT_INFO.phones[1]}`}>
                  📞 Call: +509 34365022
                </a>

                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub: {t.githubContact} <ExternalLinkIcon />
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                {t.name}
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={80}
                />
              </label>

              <label>
                {t.email}
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                />
              </label>

              <label>
                {t.message}
                <textarea
                  name="message"
                  required
                  minLength={10}
                  maxLength={4000}
                  rows={5}
                />
              </label>

              <button
                className="button primary submit-button"
                type="submit"
                disabled={sending}
              >
                {sending ? t.sending : t.send}
              </button>

              {formMessage && (
                <p
                  className="form-message"
                  role="status"
                  aria-live="polite"
                >
                  {formMessage}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Fleurant Carlos</span>
          <span>{t.footer}</span>
          <a href="#home">{t.backTop} ↑</a>
        </div>
      </footer>

      {showTop && (
        <button
          className="back-to-top"
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          aria-label={t.backTop}
          title={t.backTop}
        >
          ↑
        </button>
      )}
    </>
  );
}
