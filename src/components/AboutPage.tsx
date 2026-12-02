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

const steps = [
  { label: 'Cuéntanos tu idea', copy: 'Dinos qué celebras, cuántas personas asistirán y cuánto quieres invertir.', icon: '✦' },
  { label: 'Comparamos opciones', copy: 'Revisamos los servicios registrados que encajan con lo que necesitas.', icon: '◎' },
  { label: 'Elige con calma', copy: 'Mira las propuestas y solicita ayuda para coordinar la que prefieras.', icon: '♡' },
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
        <h1>Tu idea merece<br/><span>un gran evento.</span></h1>
        <p>CreafIA te ayuda a encontrar opciones para tu celebración sin pasar horas buscando. Nos cuentas lo que necesitas y comparamos servicios registrados según tu evento y presupuesto.</p>
        <a className="about-primary" href={home}>Empezar a cotizar</a>
        <span className="about-note">Un servicio o varios. Tú eliges por dónde comenzar.</span>
      </div>
      <div className="about-character">
        <div className="about-character-halo" aria-hidden="true"/>
        <img src={monkey} alt="Monito de peluche de CreafIA saludando"/>
        <div className="about-float about-float-top"><span className="about-float-icon">✦</span><span>Tu idea merece<br/><strong>un gran comienzo</strong></span></div>
        <div className="about-float about-float-bottom"><span className="about-float-dot"/><span>Aquí, contigo</span></div>
      </div>
      <a className="about-scroll" href="#como-ayudamos" aria-label="Descubre cómo te ayudamos"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="m7 12 9 9 9-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
    </main>
    <section className="about-story" id="como-ayudamos" aria-labelledby="about-story-title">
      <div className="about-story-heading"><span className="about-eyebrow"><i/> ASÍ TE ACOMPAÑAMOS</span><h2 id="about-story-title">Menos vueltas.<br/><span>Más momentos para disfrutar.</span></h2><p>Queremos que comparar servicios sea una parte sencilla de organizar tu evento.</p></div>
      <div className="about-steps">{steps.map(step => <article className="about-step" key={step.label}><span className="about-step-icon" aria-hidden="true">{step.icon}</span><h3>{step.label}</h3><p>{step.copy}</p></article>)}</div>
      <div className="about-ending"><div><span className="about-eyebrow"><i/> EMPIEZA CUANDO QUIERAS</span><h2>Hagamos espacio para<br/><span>lo que importa.</span></h2><p>Cuéntanos qué estás planeando y empezamos a comparar juntos.</p><a className="about-primary" href={home}>Ir a CreafIA</a></div><img src={monkey} alt="" loading="lazy"/></div>
    </section>
    <footer className="about-footer"><a className="wordmark" href={home} aria-label="CreafIA, inicio">creaf<span>ia</span><i/></a><span>Cotiza tus momentos.</span></footer>
    <ProviderWhatsApp/>
  </div>;
}
