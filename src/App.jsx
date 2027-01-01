import { FiArrowDown, FiArrowUp, FiArrowUpRight, FiCode, FiDatabase, FiGithub, FiLinkedin, FiMapPin, FiServer } from 'react-icons/fi'
import { SiDocker, SiJavascript, SiMongodb, SiNodedotjs, SiReact } from 'react-icons/si'
import ProjectsMain from './components/projectsSection/ProjectsMain'
import Contact from './components/Contact'
import Background from './components/Background'

function Hero() {
  return (
    <section id="home" aria-label="Introduction">
      <header>
        <a className="brand" href="#main"><img src="./mark.svg" alt="" width="34" height="34"/> Barkat Ali</a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#achievements">Achievements</a>
          <a href="#skills">Skills</a>
        </nav>
        <a className="outline" href="#contact">Get in touch <FiArrowUpRight /></a>
      </header>
      <div className="hero" id="intro" tabIndex={-1}>
        <div>
          <p className="location"><FiMapPin /> Swat, Pakistan</p>
          <h1>Barkat Ali<span>.</span></h1>
          <p className="role">Software developer</p>
          <p className="intro">I build backend services and full-stack applications. My research explores how distributed systems keep records trustworthy.</p>
          <div className="row actions">
            <a className="button" href="#projects">Explore work <FiArrowDown /></a>
            <a aria-label="GitHub profile" href="https://github.com/ali-cs6"><FiGithub /></a>
            <a aria-label="LinkedIn profile" href="https://www.linkedin.com/in/alicode6"><FiLinkedin /></a>
          </div>
        </div>
        <div className="portrait">
          <div className="orbit" />
          <div className="photo">
            <img src="./barkat.webp" width="800" height="800" fetchPriority="high" alt="Barkat Ali"/>
          </div>
          <span className="tile code"><FiCode /></span>
          <span className="tile data"><FiDatabase /></span>
          <span className="tile server"><FiServer /></span>
        </div>
      </div>
      <ul className="stack" aria-label="Primary technologies">
        <li><SiJavascript aria-hidden="true" />JavaScript</li>
        <li><SiNodedotjs aria-hidden="true" />Node.js</li>
        <li><SiMongodb aria-hidden="true" />MongoDB</li>
        <li><SiReact aria-hidden="true" />React</li>
        <li><SiDocker aria-hidden="true" />Docker</li>
        <li><FiServer />Hyperledger Fabric</li>
      </ul>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a href="#intro" className="skip">Skip to content</a>
      <main id="main">
        <Hero />
        <ProjectsMain />
        <Background />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} Barkat Ali <a href="#main">Back to top <FiArrowUp /></a></footer>
    </>
  )
}
