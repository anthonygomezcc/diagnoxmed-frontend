export default function ServicesGrid() {
  return (
    <section id="servicios" className="section bg-white">
      <div className="container">
        <div className="section-header">
          <h2>Soluciones digitales en diagnóstico por imágenes</h2>
          <p className="section-subtitle">
            Integramos atención personalizada y lectura remota de estudios para
            respaldar tus decisiones médicas con rigor clínico.
          </p>
        </div>

        <div className="cards-grid">
          {/* TARJETA 1 */}
          <article className="info-card">
            <div className="card-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </div>
            <h3>Lectura a distancia</h3>
            <p>
              Evaluación detallada de estudios por imágenes enviados en línea con
              informes estructurados.
            </p>
            <a href="#contacto" className="btn btn-outline-dark">Ver servicios</a>
          </article>

          {/* TARJETA 2 */}
          <article className="info-card">
            <div className="card-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="15" x2="15" y2="15" />
              </svg>
            </div>
            <h3>Casos de estudio</h3>
            <p>
              Muestra de diagnósticos e interpretaciones representativas del trabajo
              radiológico diario.
            </p>
            <a href="#contacto" className="btn btn-outline-dark">Ver casos clínicos</a>
          </article>

          {/* TARJETA 3 */}
          <article className="info-card">
            <div className="card-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <h3>Manuales</h3>
            <p>
              De gran utilidad para especialistas en imágenes, médicos
              residentes o tecnólogos médicos en imágenes.
            </p>
            <a href="#manuales" className="btn btn-outline-dark">Ver manuales</a>
          </article>

          {/* TARJETA 4 */}
          <article className="info-card">
            <div className="card-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                <line x1="9" y1="12" x2="15" y2="12" />
                <line x1="9" y1="16" x2="15" y2="16" />
              </svg>
            </div>
            <h3>Planes a medida</h3>
            <p>
              Modalidades de trabajo flexibles tanto para consultas puntuales como
              para centros médicos.
            </p>
            <a href="#contacto" className="btn btn-outline-dark">Consultar tarifas</a>
          </article>
        </div>
      </div>
    </section>
  );
}
