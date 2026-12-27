import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { asset } from './assets'

const SystemScene = lazy(() => import('./components/SystemScene'))

const projects = [
  {
    number: '01',
    title: 'Assistant RAG UEFA',
    category: 'IA générative · Projet personnel',
    image: asset('assistant-rag-uefa.jpg'),
    description: "J’ai créé un assistant qui répond à des questions sur la Ligue des champions à partir d’un PDF de l’UEFA. Il retrouve les passages pertinents dans ChromaDB et les transmet à Zephyr 7B, quantifié en 4 bits pour limiter l’usage de la mémoire GPU.",
    url: 'https://github.com/Mbarki0/Private_ucl_rag',
    demo: 'https://github.com/Mbarki0/Private_ucl_rag#uefa-champions-league-rag-assistant',
    tags: ['LangChain', 'Zephyr-7B', 'ChromaDB', 'Gradio'],
  },
  {
    number: '02',
    title: 'SDIS 31 · Process Mining',
    category: 'Data Science & ML · Stage R&D',
    image: asset('sdis-process-mining.jpg'),
    description: "Modèles génératifs PyTorch pour simuler des données d'intervention, audit de 53 467 lignes réelles et co-développement d'un outil de Process Mining.",
    url: 'https://github.com/Mbarki0/Interactive-Emergency-Response-Dashboard-Haute-Garonne',
    linkLabel: 'Voir le tableau de bord',
    tags: ['PyTorch', 'Data Quality', '500k lignes', 'Process Mining'],
  },
  {
    number: '03',
    title: 'API REST Java',
    category: 'Génie logiciel · Projet M1',
    image: asset('api-rest-java.jpg'),
    description: "Projet en binôme : j’étais responsable du service hôtel et du cycle de vie des réservations, de leur création à leur annulation. Le service expose une API REST en Java et utilise JPA et H2 pour la persistance.",
    url: 'https://github.com/Mbarki0/TP3_REST_MBARKI_MESTI',
    tags: ['Java', 'REST', 'JPA / H2', 'Maven'],
  },
  {
    number: '04',
    title: 'Chat multi-utilisateurs',
    category: 'Systèmes distribués · UPPA',
    image: asset('chat-multi-utilisateur.jpg'),
    description: "Messagerie temps réel sous Linux. Un serveur TCP multithreadé en C distribue les messages, tandis qu’un service Java RMI distinct gère les comptes.",
    url: 'https://github.com/Mbarki0/chat-system-rmi-sockets',
    tags: ['Java / C', 'TCP', 'Java RMI', 'Linux'],
  },
  {
    number: '05',
    title: 'CartoRecherche',
    category: 'Recherche sémantique · Université Toulouse III',
    image: asset('carto-recherche.jpg'),
    description: "Plateforme distribuée pour cartographier et rechercher des activités scientifiques. Dans ce projet d’équipe, j’ai contribué au développement full-stack et conçu l’indexation et la recherche par similarité sur PostgreSQL.",
    tags: ['Python', 'PHP', 'Vector Search', 'Data'],
  },
  {
    number: '06',
    title: 'Visualisation DMN',
    category: 'Application web · UPPA',
    image: asset('visualisation-dmn.jpg'),
    description: "Application web permettant de visualiser et d'explorer des modèles décisionnels DMN directement dans le navigateur.",
    tags: ['TypeScript', 'HTML / CSS', 'DMN', 'UML'],
  },
]

const skills = [
  { code: 'LANG', title: 'Software', items: 'Java · Python · TypeScript · PHP · SQL' },
  { code: 'ARCH', title: 'Architecture', items: 'SOLID · Design Patterns · REST · OpenAPI' },
  { code: 'DIST', title: 'Distributed', items: 'TCP/IP · WebSockets · Multithreading' },
  { code: 'GEN', title: 'Generative AI', items: 'RAG · LangChain · PyTorch · LLM locaux' },
  { code: 'DATA', title: 'Data', items: 'PostgreSQL · MySQL · ChromaDB · Pandas' },
  { code: 'OPS', title: 'Engineering', items: 'Linux · Docker · Git · CI/CD · Maven' },
]

const experiences = [
  { date: '2026 — 2027', org: 'Université de Montpellier', title: 'Master Informatique · Génie Logiciel', current: true },
  { date: '05 — 08 / 2025', org: 'SDIS 31 × IRIT · Toulouse', title: 'Stage Ingénieur R&D · Data Science & ML' },
  { date: '2024 — 2026', org: 'Université Toulouse III', title: 'Master Informatique · IAFA' },
  { date: '2022 — 2024', org: 'UPPA · Pau', title: 'Licence Informatique' },
  { date: '04 — 06 / 2022', org: 'CHU Mohammed VI · Oujda', title: 'Stage Développeur Full-Stack' },
  { date: '2020 — 2022', org: 'EST Oujda · Maroc', title: 'DUT Informatique · Développement des applications informatiques' },
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

const navigation = [
  ['home', 'Accueil'], ['about', 'Profil'], ['work', 'Projets'],
  ['experience', 'Parcours'], ['contact', 'Contact'],
]

function ThemeToggle({ theme, onToggle }) {
  const nextTheme = theme === 'light' ? 'sombre' : 'clair'
  return (
    <button className="theme-toggle" type="button" aria-label={`Activer le mode ${nextTheme}`} onClick={onToggle}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {theme === 'light'
          ? <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1a9 9 0 1 0 10.25 10.25Z" />
          : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42" /></>}
      </svg>
      <span>{theme === 'light' ? 'Sombre' : 'Clair'}</span>
    </button>
  )
}

function SceneFallback() {
  return <img className="scene-fallback" src={asset('hero-system.jpg')} alt="" />
}

class SceneBoundary extends Component {
  state = { unavailable: false }

  static getDerivedStateFromError() {
    return { unavailable: true }
  }

  render() {
    return this.state.unavailable ? <SceneFallback /> : this.props.children
  }
}

function ProjectImage({ project }) {
  const image = <img src={project.image} alt={project.url ? '' : `Visuel du projet ${project.title}`} loading="lazy" />
  if (!project.url) return <div className="project-image">{image}</div>

  const label = project.linkLabel ?? 'Voir le code'
  return (
    <a className="project-image project-link" href={project.url} aria-label={`${label} — ${project.title}`}>
      {image}
      <span className="project-overlay"><span>{label}</span><i aria-hidden="true">↗</i></span>
    </a>
  )
}

function Logo() {
  return (
    <a className="logo-lockup" href="#home" aria-label="Accueil — Mohammed M'BARKI">
      <span className="logo-tile"><img src={asset('logo.png')} alt="Logo personnel MBK" /></span>
      <span className="logo-copy">Mohammed M'BARKI<small>Software Systems Engineer</small></span>
    </a>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const [explicitTheme, setExplicitTheme] = useState(false)
  const menuButton = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#f6f7ff' : '#050816'
  }, [theme])

  useEffect(() => {
    if (explicitTheme) return
    try {
      if (['light', 'dark'].includes(localStorage.getItem('portfolio-theme'))) return
    } catch { /* The system setting still works when storage is blocked. */ }
    const preference = matchMedia('(prefers-color-scheme: light)')
    const applyPreference = () => setTheme(preference.matches ? 'light' : 'dark')
    preference.addEventListener('change', applyPreference)
    return () => preference.removeEventListener('change', applyPreference)
  }, [explicitTheme])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setExplicitTheme(true)
    setTheme(next)
    try { localStorage.setItem('portfolio-theme', next) } catch { /* The theme is still set for this page. */ }
  }

  useEffect(() => {
    const onScroll = () => {
      const sections = [...document.querySelectorAll('section[id]')]
      const marker = window.innerHeight * 0.4
      const current = sections.reverse().find(section => section.getBoundingClientRect().top <= marker)
      if (current) setActive(current.id)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  function handleMenuKey(event) {
    if (!menuOpen) return
    if (event.key === 'Escape') {
      closeMenu()
      menuButton.current.focus()
    }
    if (event.key === 'Tab' && !event.shiftKey && event.target === menuButton.current) {
      event.preventDefault()
      document.querySelector('#navigation a')?.focus()
    }
  }

  return (
    <div className="app">
      <a className="skip-link" href="#content">Aller au contenu</a>
      <div className="page-noise" aria-hidden="true" />
      <header className="navbar" onKeyDown={handleMenuKey}>
        <Logo />
        <nav id="navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Navigation principale">
          {navigation.map(([id, label], index) => (
            <a key={id} href={`#${id}`} onClick={closeMenu} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined}>
              <span aria-hidden="true">0{index + 1}</span>{label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <a className="nav-cta" href={asset('CV_Mohammed_MBARKI.pdf')} download>CV <span aria-hidden="true">↓</span></a>
          <button ref={menuButton} className="menu-button" type="button" onClick={() => setMenuOpen(value => !value)} aria-expanded={menuOpen} aria-controls="navigation" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}>
            <i /><i />
          </button>
        </div>
      </header>

      <main id="content" tabIndex={-1}>
        <section className="hero" id="home">
          <div className="hero-backdrop" aria-hidden="true" style={{ backgroundImage: `url('${asset('hero-system.jpg')}')` }} />
          <div className="hero-copy">
            <motion.p className="hero-kicker" initial={reduceMotion ? false : { opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}>
              <span /> Génie logiciel · API · IA générative
            </motion.p>
            <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
              Construire des<br /><em>systèmes intelligents</em><br />qui fonctionnent.
            </motion.h1>
            <motion.p className="hero-intro" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
              Je suis <strong>Mohammed M'BARKI</strong>, étudiant en Master Génie Logiciel. Je conçois des architectures robustes à la rencontre du logiciel, des données et de l'intelligence artificielle.
            </motion.p>
            <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
              <a className="button primary" href="#work">Découvrir mes projets <span>↘</span></a>
              <a className="button ghost" href="#contact">Me contacter <span>→</span></a>
            </motion.div>
            <div className="availability"><i /> Disponible pour un stage en 2027 · puis alternance</div>
          </div>
          <motion.div className="hero-canvas" initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.2 }} aria-hidden="true">
            {reduceMotion ? <SceneFallback /> : (
              <SceneBoundary>
                <Suspense fallback={<div className="scene-loader"><i /><span>Initialisation du système 3D</span></div>}>
                  <SystemScene theme={theme} fallback={<SceneFallback />} />
                </Suspense>
              </SceneBoundary>
            )}
            <div className="canvas-label top">MBK / INTELLIGENT SYSTEMS</div>
            {!reduceMotion && <div className="canvas-label bottom">Déplacez le curseur pour explorer</div>}
          </motion.div>
          <a className="scroll-indicator" href="#about"><span>Scroll</span><i /></a>
        </section>

        <section className="about section" id="about">
          <div className="section-orbit orbit-one" aria-hidden="true" />
          <Reveal className="section-heading">
            <p><span>01.</span> Profil</p>
            <h2>Un développeur qui pense<br /><em>architecture complète.</em></h2>
          </Reveal>
          <div className="about-grid">
            <Reveal className="about-copy">
              <p className="lead">Mon parcours traverse le développement full-stack, l'ingénierie des données et la recherche appliquée.</p>
              <p>Je transforme cette polyvalence en une spécialité : intégrer l'IA dans des produits logiciels solides, lisibles et exploitables. Une bonne idée ne devient utile que lorsqu'elle repose sur une architecture claire.</p>
              <div className="metrics">
                <div><strong>500k</strong><span>lignes simulées</span></div>
                <div><strong>6+</strong><span>projets techniques</span></div>
                <div><strong>3</strong><span>domaines réunis</span></div>
              </div>
            </Reveal>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <Reveal className="skill-card" key={skill.code} delay={index * 0.06}>
                  <span>{skill.code}</span><div className="skill-icon">{index + 1}</div><h3>{skill.title}</h3><p>{skill.items}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="work section" id="work">
          <Reveal className="section-heading work-heading">
            <p><span>02.</span> Projets sélectionnés</p>
            <h2>Des projets conçus<br />comme des <em>systèmes.</em></h2>
          </Reveal>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article className={`project-card project-${index + 1}`} key={project.title} initial={reduceMotion ? false : { opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, delay: (index % 2) * 0.1 }}>
                <ProjectImage project={project} />
                <div className="project-meta"><span>{project.number}</span><p>{project.category}</p></div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                {project.demo && <a className="project-demo" href={project.demo}>Démo vidéo <span aria-hidden="true">↗</span></a>}
                <ul>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="experience-visual" aria-hidden="true"><div className="core-sphere"><span>MBK</span></div><i className="ring r1" /><i className="ring r2" /><i className="ring r3" /></div>
          <Reveal className="section-heading">
            <p><span>03.</span> Parcours</p>
            <h2>Apprendre. Construire.<br /><em>Connecter.</em></h2>
          </Reveal>
          <div className="timeline">
            {experiences.map((item, index) => (
              <Reveal className="timeline-row" key={item.date} delay={index * 0.05}>
                <time>{item.date}</time><i className={item.current ? 'current' : ''} /><div><span>{item.org}</span><h3>{item.title}</h3></div>
              </Reveal>
            ))}
          </div>
          <Reveal className="certifications">
            <span>Certifications / 2026</span>
            <p>Generative AI Applications with RAG & LangChain</p>
            <p>Python for Data Science, AI & Development · IBM</p>
          </Reveal>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-stars" aria-hidden="true" />
          <Reveal className="contact-content">
            <p className="contact-kicker">04. Démarrer une conversation</p>
            <h2>Un projet complexe ?<br /><em>Construisons-le ensemble.</em></h2>
            <p>Je recherche un stage en ingénierie logicielle, API ou IA générative à partir de 2027, avec l'objectif de poursuivre en alternance.</p>
            <a className="email-button" href="mailto:mohammedmbarki960@gmail.com"><span>mohammedmbarki960@gmail.com</span><i>↗</i></a>
            <div className="socials">
              <a href="https://www.linkedin.com/in/mohammed-m-barki-248005204/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://github.com/Mbarki0" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={asset('CV_Mohammed_MBARKI.pdf')} download>CV PDF ↓</a>
            </div>
          </Reveal>
          <footer><Logo /><p>© 2026 · Mohammed M'BARKI</p><a href="#home">Retour en haut ↑</a></footer>
        </section>
      </main>
    </div>
  )
}
