
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { createClient } from "../lib/supabase/client";

type Language = "en" | "fr";
type Theme = "dark" | "light";

type TranslationKey = keyof typeof translations.fr;

type PortfolioSettings = {
  full_name: string | null;
  title_en: string | null;
  title_fr: string | null;
  intro_en: string | null;
  intro_fr: string | null;
  about_en: string | null;
  about_fr: string | null;
  approach_en: string | null;
  approach_fr: string | null;
  looking_for_en: string | null;
  looking_for_fr: string | null;
  profile_image: string | null;
  cv_url: string | null;
  available_for_work: boolean | null;
  email: string | null;
  whatsapp: string | null;
  phone_numbers: string[] | null;
  github_url: string | null;
  linkedin_url: string | null;
};

type DatabaseProject = {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  project_url: string | null;
  github_url: string | null;
  technologies: string[];
};

type DatabaseSkill = {
  id: string;
  name: string;
  category: string;
  level: number | null;
};

type DatabaseService = {
  id: string;
  title: string;
  description: string;
};

type DatabaseExperience = {
  id: string;
  company: string;
  position: string;
  description: string | null;
  start_date: string | null;
  end_date: string | null;
  is_current: boolean;
};

type DatabaseTestimonial = {
  id: string;
  client_name: string;
  client_role: string | null;
  content: string;
  avatar_url: string | null;
};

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

const fallbackProjects = [
  {
    title: "CarlosDev Portfolio",
    descriptionKey: "projectOneText",
    tags: ["Next.js", "React", "TypeScript", "CSS"],
    demo: "",
    github: "",
  },
  {
    title: "Project 02",
    descriptionKey: "projectTwoText",
    tags: ["React", "Node.js"],
    demo: "",
    github: "",
  },
  {
    title: "Project 03",
    descriptionKey: "projectThreeText",
    tags: ["Flutter", "Dart"],
    demo: "",
    github: "",
  },
  {
    title: "Project 04",
    descriptionKey: "projectFourText",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "",
    github: "",
  },
  {
    title: "Project 05",
    descriptionKey: "projectFiveText",
    tags: ["Next.js", "TypeScript", "Node.js"],
    demo: "",
    github: "",
  },
  {
    title: "Project 06",
    descriptionKey: "projectSixText",
    tags: ["Flutter", "Dart"],
    demo: "",
    github: "",
  },
] satisfies {
  title: string;
  descriptionKey: TranslationKey;
  tags: string[];
  demo: string;
  github: string;
}[];

const fallbackServices = [
  {
    titleKey: "serviceOne" as const,
    descriptionKey: "serviceOneText" as const,
  },
  {
    titleKey: "serviceTwo" as const,
    descriptionKey: "serviceTwoText" as const,
  },
  {
    titleKey: "serviceThree" as const,
    descriptionKey: "serviceThreeText" as const,
  },
];

function formatDate(date: string | null, language: Language) {
  if (!date) return "";

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) return date;

  return new Intl.DateTimeFormat(
    language === "fr" ? "fr-FR" : "en-US",
    {
      month: "short",
      year: "numeric",
    }
  ).format(parsedDate);
}

export default function Portfolio() {
  const [language, setLanguage] = useState<Language>("fr");
  const [theme, setTheme] = useState<Theme>("dark");
  const [roleIndex, setRoleIndex] = useState(0);
  const [sending, setSending] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const [settings, setSettings] = useState<PortfolioSettings | null>(null);
  const [databaseProjects, setDatabaseProjects] = useState<DatabaseProject[]>([]);
  const [databaseSkills, setDatabaseSkills] = useState<DatabaseSkill[]>([]);
  const [databaseServices, setDatabaseServices] = useState<DatabaseService[]>([]);
  const [experiences, setExperiences] = useState<DatabaseExperience[]>([]);
  const [testimonials, setTestimonials] = useState<DatabaseTestimonial[]>([]);

  const [dataLoaded, setDataLoaded] = useState(false);

  const t = translations[language];

  // Chaje enfòmasyon piblik yo nan Supabase.
  useEffect(() => {
    let active = true;

    async function loadPortfolio() {
      try {
        const supabase = createClient();

        const [
          settingsResult,
          projectsResult,
          skillsResult,
          servicesResult,
          experiencesResult,
          testimonialsResult,
        ] = await Promise.all([
          supabase
            .from("portfolio_settings")
            .select("*")
            .limit(1)
            .maybeSingle(),

          supabase
            .from("projects")
            .select("*")
            .eq("published", true)
            .order("sort_order", { ascending: true }),

          supabase
            .from("skills")
            .select("*")
            .eq("published", true)
            .order("sort_order", { ascending: true }),

          supabase
            .from("services")
            .select("*")
            .eq("published", true)
            .order("sort_order", { ascending: true }),

          supabase
            .from("experiences")
            .select("*")
            .eq("published", true)
            .order("sort_order", { ascending: true }),

          supabase
            .from("testimonials")
            .select("*")
            .eq("published", true)
            .order("sort_order", { ascending: true }),
        ]);

        if (!active) return;

        if (settingsResult.data) {
          setSettings(settingsResult.data as PortfolioSettings);
        }

        if (!projectsResult.error && projectsResult.data) {
          setDatabaseProjects(projectsResult.data as DatabaseProject[]);
        }

        if (!skillsResult.error && skillsResult.data) {
          setDatabaseSkills(skillsResult.data as DatabaseSkill[]);
        }

        if (!servicesResult.error && servicesResult.data) {
          setDatabaseServices(servicesResult.data as DatabaseService[]);
        }

        if (!experiencesResult.error && experiencesResult.data) {
          setExperiences(experiencesResult.data as DatabaseExperience[]);
        }

        if (!testimonialsResult.error && testimonialsResult.data) {
          setTestimonials(testimonialsResult.data as DatabaseTestimonial[]);
        }
      } catch {
        // Si Supabase pa disponib, sit la kontinye ak done pa defo yo.
      } finally {
        if (active) setDataLoaded(true);
      }
    }

    loadPortfolio();

    return () => {
      active = false;
    };
  }, []);

  const fullName = settings?.full_name?.trim() || "Fleurant Carlos";

  const roleFromSettings =
    language === "fr" ? settings?.title_fr : settings?.title_en;

  const roles = roleFromSettings?.trim()
    ? [roleFromSettings.trim()]
    : t.roles;

  const intro =
    (language === "fr" ? settings?.intro_fr : settings?.intro_en)?.trim() ||
    t.intro;

  const aboutText =
    (language === "fr" ? settings?.about_fr : settings?.about_en)?.trim() ||
    t.aboutText;

  const approachText =
    (language === "fr" ? settings?.approach_fr : settings?.approach_en)?.trim() ||
    t.approachText;

  const lookingText =
    (language === "fr"
      ? settings?.looking_for_fr
      : settings?.looking_for_en)?.trim() || t.lookingText;

  const profileImage =
    settings?.profile_image?.trim() || "/images/fleurant-carlos.jpg";

  const cvUrl = settings?.cv_url?.trim() || "/cv.pdf";

  const isAvailable = settings?.available_for_work ?? true;

  const email = settings?.email?.trim() || CONTACT_INFO.email;

  const whatsapp = settings?.whatsapp?.trim() || CONTACT_INFO.whatsapp;

  const phones =
    settings?.phone_numbers?.filter((phone) => phone.trim().length > 0) ??
    CONTACT_INFO.phones;

  const githubUrl =
    settings?.github_url?.trim() || SOCIAL_LINKS.github;

  const linkedinUrl =
    settings?.linkedin_url?.trim() || SOCIAL_LINKS.linkedin;

  const whatsappLink = `https://wa.me/${whatsapp.replace(/\D/g, "")}`;

  const displayedProjects = databaseProjects.length > 0
    ? databaseProjects.map((project) => ({
        title: project.title,
        description: project.description,
        descriptionKey: null as TranslationKey | null,
        tags: project.technologies ?? [],
        demo: project.project_url || "",
        github: project.github_url || "",
        image: project.image_url,
      }))
    : fallbackProjects.map((project) => ({
        title: project.title,
        description: null as string | null,
        descriptionKey: project.descriptionKey,
        tags: project.tags,
        demo: project.demo,
        github: project.github,
        image: null as string | null,
      }));

  const visibleProjects = showAllProjects
    ? displayedProjects
    : displayedProjects.slice(0, 3);

  const webSkillsFromDatabase = databaseSkills.filter((skill) => {
    const category = skill.category.toLowerCase();
    return (
      category.includes("web") ||
      category.includes("frontend") ||
      category.includes("backend") ||
      category.includes("programming")
    );
  });

  const mobileSkillsFromDatabase = databaseSkills.filter((skill) => {
    const category = skill.category.toLowerCase();
    return (
      category.includes("mobile") ||
      category.includes("app") ||
      category.includes("android") ||
      category.includes("ios")
    );
  });

  const displayedWebSkills =
    databaseSkills.length > 0
      ? webSkillsFromDatabase.map((skill) => skill.name)
      : webSkills;

  const displayedMobileSkills =
    databaseSkills.length > 0
      ? mobileSkillsFromDatabase.map((skill) => skill.name)
      : mobileSkills;

  const displayedServices = databaseServices.length > 0
    ? databaseServices.map((service) => ({
        title: service.title,
        description: service.description,
      }))
    : fallbackServices.map((service) => ({
        title: t[service.titleKey],
        description: t[service.descriptionKey],
      }));

  useEffect(() => {
    setRoleIndex(0);
  }, [language]);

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
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [roles.length]);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 450);

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Obsèvatè sa a pran an kont eleman ki ajoute apre done Supabase fin chaje.
  useEffect(() => {
    document.documentElement.classList.add("js");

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
  }, [dataLoaded]);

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
              {isAvailable
                ? t.availability
                : language === "fr"
                  ? "Actuellement indisponible"
                  : "Currently unavailable"}
            </div>

            <h1>
              {t.hello}
              <br />
              <span>{fullName}.</span>
            </h1>

            <h2 className="typing-role" aria-live="polite">
              {roles[roleIndex % roles.length]}
              <span className="typing-cursor">|</span>
            </h2>

            <p className="lead">{intro}</p>

            <div className="actions">
              <a className="button primary" href="#projects">
                {t.work}
              </a>

              <a className="button secondary" href="#contact">
                {t.contactMe}
              </a>

              {githubUrl && (
                <a
                  href={githubUrl}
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
              )}

              <a className="button secondary" href={cvUrl} download>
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
                src={profileImage}
                alt={`Portrait de ${fullName}`}
                fill
                priority
                unoptimized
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
            <p>{aboutText}</p>
          </div>

          <div className="two-cards">
            <article className="info-card">
              <span className="card-index">01 /</span>
              <h3>{t.approach}</h3>
              <p>{approachText}</p>
            </article>

            <article className="info-card">
              <span className="card-index">02 /</span>
              <h3>{t.looking}</h3>
              <p>{lookingText}</p>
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
              {displayedWebSkills.map((skill) => (
                <span className="skill-chip" key={skill}>
                  {skill}
                </span>
              ))}
              {displayedWebSkills.length === 0 && (
                <p>{language === "fr" ? "Aucune compétence Web publiée." : "No published web skills."}</p>
              )}
            </div>

            <div className="mobile-divider" />

            <h3>{t.mobile}</h3>

            <div className="skill-list">
              {displayedMobileSkills.map((skill) => (
                <span className="skill-chip mobile-chip" key={skill}>
                  {skill}
                </span>
              ))}
              {displayedMobileSkills.length === 0 && (
                <p>{language === "fr" ? "Aucune compétence mobile publiée." : "No published mobile skills."}</p>
              )}
            </div>
          </div>
        </section>

        <section className="section container reveal" id="projects">
          <div className="section-heading">
            <span className="kicker">{t.projectsKicker}</span>
            <h2>{t.projectsTitle}</h2>
            <p>{t.projectsText}</p>
          </div>

          {displayedProjects.length > 0 ? (
            <div className="project-grid">
              {visibleProjects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div
                    className={`project-preview preview-${(index % 3) + 1}`}
                    style={
                      project.image
                        ? {
                            backgroundImage: `url("${project.image}")`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                          }
                        : undefined
                    }
                  >
                    {!project.image && (
                      <>
                        <span>
                          {index === 0 ? "CARLOSDEV" : `PROJECT 0${index + 1}`}
                        </span>
                        <strong>&lt;/&gt;</strong>
                      </>
                    )}
                  </div>

                  <div className="project-content">
                    <div className="project-top">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span className="project-arrow">
                        <ExternalLinkIcon />
                      </span>
                    </div>

                    <h3>{project.title}</h3>
                    <p>
                      {project.description ??
                        (project.descriptionKey
                          ? t[project.descriptionKey]
                          : "")}
                    </p>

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
          ) : (
            <div className="empty-content">
              <span>＋</span>
              <p>{language === "fr" ? "Aucun projet publié pour le moment." : "No projects published yet."}</p>
            </div>
          )}

          {displayedProjects.length > 3 && (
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
            {displayedServices.map((service, index) => (
              <article className="service-card" key={`${service.title}-${index}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section container reveal" id="toolkit">
          <div className="section-heading">
            <span className="kicker">CarlosDev</span>
            <h2>{t.statsTitle}</h2>
          </div>

          <div className="stats-grid">
            <article className="stat-card">
              <strong>{displayedWebSkills.length}</strong>
              <span>{t.webCount}</span>
            </article>

            <article className="stat-card">
              <strong>{displayedMobileSkills.length}</strong>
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

          {experiences.length > 0 ? (
            <div className="two-cards">
              {experiences.map((experience) => (
                <article className="info-card" key={experience.id}>
                  <span className="card-index">
                    {formatDate(experience.start_date, language)}
                    {" — "}
                    {experience.is_current
                      ? language === "fr" ? "Présent" : "Present"
                      : formatDate(experience.end_date, language)}
                  </span>
                  <h3>{experience.position}</h3>
                  <p><strong>{experience.company}</strong></p>
                  {experience.description && <p>{experience.description}</p>}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-content">
              <span>＋</span>
              <p>{t.experienceEmpty}</p>
            </div>
          )}
        </section>

        <section className="section container reveal" id="testimonials">
          <div className="section-heading">
            <span className="kicker">{t.testimonialsKicker}</span>
            <h2>{t.testimonialsTitle}</h2>
          </div>

          {testimonials.length > 0 ? (
            <div className="two-cards">
              {testimonials.map((testimonial) => (
                <article className="info-card" key={testimonial.id}>
                  <span className="card-index">“</span>
                  <p>{testimonial.content}</p>
                  <h3>{testimonial.client_name}</h3>
                  {testimonial.client_role && <p>{testimonial.client_role}</p>}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-content">
              <span>“</span>
              <p>{t.testimonialsEmpty}</p>
            </div>
          )}
        </section>

        <section className="section container reveal" id="contact">
          <div className="contact-layout">
            <div className="contact-copy">
              <span className="kicker">{t.contactKicker}</span>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactText}</p>

              <div className="direct-contact">
                <strong>{t.direct}</strong>

                <a href={`mailto:${email}`}>
                  ✉️ Email: {email}
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  💬 WhatsApp: {whatsapp}
                </a>

                {phones.map((phone) => (
                  <a href={`tel:${phone}`} key={phone}>
                    📞 Call: {phone}
                  </a>
                ))}

                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub: {t.githubContact} <ExternalLinkIcon />
                  </a>
                )}

                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn <ExternalLinkIcon />
                  </a>
                )}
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
          <span>© {new Date().getFullYear()} {fullName}</span>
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
