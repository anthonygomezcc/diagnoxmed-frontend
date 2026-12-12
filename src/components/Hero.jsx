export default function Hero() {
  return (
    <section className="hero-split">
      <div className="hero-left">
        <div className="hero-left-inner">
          <span className="hero-kicker">DIAGNÓSTICO POR IMÁGENES ONLINE</span>
          <h1>Precisión médica en teleradiología para tu práctica clínica</h1>
          <p>
            En DiagnoxMed.com brindamos interpretación especializada de estudios
            radiológicos a distancia. Apoyamos a médicos y centros de salud con
            informes claros, confiables y entregados de forma cien por ciento digital.
          </p>
          <a href="#servicios" className="btn btn-cyan">Explorar servicios</a>
        </div>
      </div>

      <div className="hero-right">
        <div className="clinical-visual">
          <img
            src="/images/hero-craneo.avif"
            alt="Especialista analizando resonancia magnética de cráneo en estación de teleradiología"
          />
        </div>
      </div>
    </section>
  );
}
