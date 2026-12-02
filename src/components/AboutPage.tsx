import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-500.css';
import '@fontsource/plus-jakarta-sans/latin-600.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/plus-jakarta-sans/latin-800.css';
import { AuthMenu } from '../auth/AuthMenu';
import { PillNav } from './PillNav';
import { ProviderWhatsApp } from './ProviderWhatsApp';
import './AboutPage.css';

const home = import.meta.env.BASE_URL;
const about = `${home}nosotros`;
const monkey = `${home}avatar/plush-monkey.webp`;

const services = [
  { label: 'Sistemas con IA', copy: 'Creamos herramientas que entienden necesidades reales y ayudan a resolver tareas de forma más simple.', icon: '✳' },
  { label: 'Páginas web', copy: 'Diseñamos sitios profesionales, claros y seguros que transmiten lo mejor de cada marca.', icon: '◇' },
  { label: 'Videos con IA', copy: 'Damos forma a ideas visuales para explicar, presentar y conectar con las personas.', icon: '▶' },
  { label: 'Automatizaciones', copy: 'Conectamos procesos para ahorrar tiempo y hacer más fluida la experiencia de tus usuarios.', icon: '◎' },
];

export default function AboutPage() {
  return <div className="app hero about-page">
    <header className="landing-header"><a className="wordmark" href={home} aria-label="CreafIA, inicio">creaf<span>ia</span><i/></a><PillNav activeHref={about} items={[{ label: 'Inicio', href: home }, { label: 'Servicios' }, { label: 'Nosotros', href: about }]}/><AuthMenu/></header>
    <main className="about-hero">
      <div className="about-glow" aria-hidden="true"/>
      <div className="about-orb" aria-hidden="true"/>
      <div className="about-floor" aria-hidden="true"/>
      <div className="about-bubbles" aria-hidden="true"><i/><i/><i/><i/><i/></div>
      <div className="about-content">
        <span className="about-eyebrow"><i/> HOLA, SOMOS CREAFIA</span>
        <h1>Ideas que cobran<br/><span>vida digital.</span></h1>
        <p>Somos CreafIA. Creamos sistemas con inteligencia artificial, páginas web profesionales y seguras, videos con IA y automatizaciones que hacen más fácil el día a día.</p>
        <a className="about-primary" href="#como-ayudamos">Descubre lo que hacemos</a>
        <span className="about-note">Tecnología útil, diseño que conecta y experiencias que fluyen.</span>
      </div>
      <div className="about-character">
        <div className="about-character-halo" aria-hidden="true"/>
        <img src={monkey} alt="Monito de peluche de CreafIA saludando"/>
        <div className="about-float about-float-top"><span className="about-float-icon">✦</span><span>Ideas + tecnología<br/><strong>con propósito</strong></span></div>
        <div className="about-float about-float-bottom"><span className="about-float-dot"/><span>Creado contigo</span></div>
      </div>
      <a className="about-scroll" href="#como-ayudamos" aria-label="Descubre cómo te ayudamos"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="m7 12 9 9 9-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
    </main>
    <section className="about-story" id="como-ayudamos" aria-labelledby="about-story-title">
      <div className="about-story-heading"><span className="about-eyebrow"><i/> LO QUE CREAMOS</span><h2 id="about-story-title">Diseñamos, creamos<br/><span>y hacemos que fluya.</span></h2><p>Cada proyecto combina una buena idea con herramientas pensadas para las personas que las usarán.</p></div>
      <div className="about-steps">{services.map(service => <article className="about-step" key={service.label}><span className="about-step-icon" aria-hidden="true">{service.icon}</span><h3>{service.label}</h3><p>{service.copy}</p></article>)}</div>
      <div className="about-ending"><div><span className="about-eyebrow"><i/> UN PRODUCTO DE CREAFIA</span><h2>Conoce nuestro<br/><span>cotizador de eventos.</span></h2><p>El chat de CreafIA es un ejemplo de cómo usamos IA y automatización para ayudarte a comparar servicios para tu celebración.</p><a className="about-primary" href={home}>Explorar el cotizador</a></div><img src={monkey} alt="" loading="lazy"/></div>
    </section>
    <footer className="about-footer"><a className="wordmark" href={home} aria-label="CreafIA, inicio">creaf<span>ia</span><i/></a><span>Ideas que cobran vida digital.</span></footer>
    <ProviderWhatsApp/>
  </div>;
}
