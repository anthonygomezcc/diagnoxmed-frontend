export default function AboutSection() {
  return (
    <section id="sobre-mi" className="section bg-aqua">
      <div className="container split-two-col align-center">
        <div className="about-media">
          <img
            src="/images/about-huesos.jpg"
            alt="Evaluación médica detallada de radiografía ósea en pantalla"
          />
        </div>

        <div>
          <h2>Atención directa y criterio médico especializado</h2>
          <p>
            Detrás de DiagnoxMed.com hay una dedicación exclusiva al diagnóstico por
            imágenes online. Al trabajar sin intermediarios, cada estudio recibe una
            revisión minuciosa y un trato directo con el profesional solicitante.
          </p>
          <p>
            Conoce más sobre mi enfoque de trabajo y cómo colaboro a distancia con
            colegas y clínicas.
          </p>
          <a href="#contacto" className="btn btn-cyan">Sobre mí</a>
        </div>
      </div>
    </section>
  );
}
