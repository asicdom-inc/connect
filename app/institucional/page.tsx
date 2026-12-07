const phases = [
  { number: "01", name: "Fundamentación", years: "2012–2015" },
  { number: "02", name: "Consolidación normativa", years: "2016–2020" },
  { number: "03", name: "Digitalización e integración", years: "2021–2025" },
  { number: "04", name: "Sostenibilidad y liderazgo internacional", years: "2026–2030" },
];

const strategicAxes = [
  "Representación, incidencia y defensa profesional",
  "Desarrollo profesional, empresarial y empleo especializado",
  "Plataforma ASICDOM de Consultoría y Licitaciones",
  "Conocimiento, formación, investigación e innovación",
  "Calidad, ética, evaluación y excelencia",
  "Infraestructura, ambiente, energía y cambio climático",
  "Información, datos y observatorios",
  "Internacionalización",
  "Comunicación y posicionamiento",
  "Gobernanza, transparencia y sostenibilidad institucional",
];

const sources = [
  {
    number: "01",
    title: "Estatutos Sociales ASICDOM",
    detail: "Edición de diciembre de 2012. Aprobados por la Asamblea General en 2012 y reconocidos por el Estado dominicano en 2013.",
    status: "Documento constitutivo oficial",
  },
  {
    number: "02",
    title: "Plan Estratégico Institucional 2012–2030",
    detail: "Marco aprobado que establece la visión, misión, valores, fases de desarrollo y objetivos estratégicos de ASICDOM.",
    status: "Documento de planificación aprobado",
  },
  {
    number: "03",
    title: "Matriz DAEC 2012–2030",
    detail: "Matriz de arquitectura orgánica, acuerdos y producción documental; identifica 43 organismos y unidades.",
    status: "Planificación y organización documental",
  },
  {
    number: "04",
    title: "Normativa y control documental",
    detail: "Corpus integrado por Estatutos, Normas, Reglamentos, Directivas, Resoluciones, procedimientos, manuales, formularios e informes.",
    status: "Marco de organización y control documental",
  },
  {
    number: "05",
    title: "Catálogo de Servicios ASICDOM",
    detail: "Catálogo institucional de servicios ofrecidos en los diferentes portales, con sus áreas de actividad, registros y procedimientos.",
    status: "Catálogo de servicios institucionales",
  },
];

const documentTypes = [
  "Actas de Asamblea",
  "Resoluciones",
  "Normas ASICDOM",
  "Reglamentos ASICDOM",
  "Directivas ASICDOM",
  "Procedimientos y manuales",
  "Formularios y registros",
  "Informes y matrices",
];

const documentStatuses = [
  {
    name: "Publicado y aprobado",
    detail: "Disposición oficial aprobada por el órgano institucional competente y respaldada por sus certificaciones y registros correspondientes.",
  },
  {
    name: "Registrado históricamente",
    detail: "Documento cuya existencia consta en inventarios o índices institucionales y cuyo original se conserva con su rúbrica original.",
  },
  {
    name: "En preparación",
    detail: "Documento en elaboración o revisión, pendiente de completar su correspondiente proceso de aprobación.",
  },
  {
    name: "Proyectado",
    detail: "Producto contemplado en la planificación institucional que todavía no se presenta como documento aprobado.",
  },
];

export default function InstitutionalPage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="ASICDOM, inicio">
          <span className="brand-mark">A</span>
          <span>ASICDOM<small>Ingeniería · Consultoría · Desarrollo</small></span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#identidad">Identidad</a>
          <a href="#estrategia">Estrategia</a>
          <a href="#biblioteca">Biblioteca</a>
          <a href="#gobernanza">Trazabilidad</a>
        </nav>
      </header>

      <section className="hero" id="identidad">
        <div className="hero-content">
          <p className="eyebrow">Asociación de Ingeniería y Consultoría Dominicana, Inc.</p>
          <h1>Conocimiento que articula.<br /><span>Oportunidades que conectan.</span></h1>
          <p className="hero-copy">
            ASICDOM fortalece el ecosistema de ingeniería, consultoría y profesiones relacionadas mediante representación, registros, formación, conocimiento técnico, estándares, buenas prácticas y cooperación.
          </p>
          <a className="button" href="#estrategia">Conoce nuestra estrategia <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-note">
          <span className="note-label">PROPÓSITO INSTITUCIONAL</span>
          <p>Crear oportunidades profesionales mediante la organización del conocimiento y del mercado de consultoría.</p>
        </div>
      </section>

      <section className="section chain-section" aria-labelledby="chain-title">
        <div className="section-heading">
          <p className="eyebrow">Una ruta de crecimiento</p>
          <h2 id="chain-title">De la capacidad profesional al impacto internacional</h2>
        </div>
        <div className="chain" aria-label="Cadena de articulación institucional">
          {["Profesional", "Registro", "Formación", "Evaluación de competencias", "Consultoría", "Licitación", "Proyecto", "Empleo", "Experiencia", "Internacionalización"].map((item, index) => (
            <span className="chain-item" key={item}>
              {item}{index < 9 && <span className="chain-arrow" aria-hidden="true">→</span>}
            </span>
          ))}
        </div>
      </section>

      <section className="section strategy-section" id="estrategia">
        <div className="section-heading">
          <p className="eyebrow">Plan Estratégico Institucional aprobado</p>
          <h2>Visión 2012–2030</h2>
          <p>Cuatro fases que reflejan la evolución institucional y proyectan a ASICDOM hacia la sostenibilidad y el liderazgo internacional.</p>
        </div>
        <div className="phase-grid">
          {phases.map((phase) => (
            <article className="phase-card" key={phase.number}>
              <span className="phase-number">FASE {phase.number}</span>
              <h3>{phase.name}</h3>
              <p>{phase.years}</p>
            </article>
          ))}
        </div>
        <div className="axes-block">
          <div className="section-heading compact-heading">
            <p className="eyebrow">Proyección 2027–2030</p>
            <h2>Diez ejes estratégicos</h2>
          </div>
          <ol className="axes-list">
            {strategicAxes.map((axis, index) => (
              <li key={axis}><span>{String(index + 1).padStart(2, "0")}</span>{axis}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section library-section" id="biblioteca">
        <div className="section-heading">
          <p className="eyebrow">Memoria y conocimiento</p>
          <h2>Biblioteca y repositorio institucional</h2>
          <p>Fuentes oficiales que documentan la identidad, planificación, organización y servicios de ASICDOM.</p>
        </div>
        <div className="source-grid">
          {sources.map((source) => (
            <article className="source-card" key={source.number}>
              <span className="source-number">FUENTE {source.number}</span>
              <h3>{source.title}</h3>
              <p>{source.detail}</p>
              <span className="source-status">{source.status}</span>
            </article>
          ))}
        </div>
        <div className="documents-panel">
          <div>
            <p className="eyebrow">Corpus ASICDOM</p>
            <h3>Tipos documentales</h3>
            <p className="documents-intro">Cada ficha documental permite consultar, según corresponda, identificación, órgano emisor, código, fecha y estado de publicación.</p>
          </div>
          <ol className="document-list">
            {documentTypes.map((type, index) => <li key={type}><span>{String(index + 1).padStart(2, "0")}</span>{type}</li>)}
          </ol>
        </div>
        <p className="official-note">Los documentos publicados son disposiciones oficiales de ASICDOM, aprobadas por los órganos competentes y respaldadas por sus certificaciones y registros correspondientes.</p>
      </section>

      <section className="section governance-section" id="gobernanza">
        <div className="section-heading">
          <p className="eyebrow">Gobernanza documental</p>
          <h2>Estados y trazabilidad</h2>
          <p>La clasificación refleja el estado de cada documento dentro de su proceso institucional.</p>
        </div>
        <div className="status-grid">
          {documentStatuses.map((status, index) => (
            <article className="status-card" key={status.name}>
              <span className={`status-dot status-dot-${index + 1}`} aria-hidden="true" />
              <h3>{status.name}</h3>
              <p>{status.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="/">
          <span className="brand-mark">A</span>
          <span>ASICDOM<small>Asociación de Ingeniería y Consultoría Dominicana, Inc.</small></span>
        </a>
        <p>Conocimiento, instituciones y oportunidades conectadas.</p>
      </footer>
    </main>
  );
}
