export default function TestimonialsSection() {
  return (
    <section id="opiniones" className="section bg-white">
      <div className="container">
        <h2>Lo que opinan otros profesionales</h2>

        <div className="testimonials-grid">
          <blockquote className="testimonial-item">
            <p>
              «Contar con informes radiológicos detallados de manera remota nos
              permitió agilizar la atención de nuestros pacientes. La comunicación
              directa hace toda la diferencia en casos complejos.»
            </p>
            <footer>— Dr. Alejandro</footer>
          </blockquote>

          <blockquote className="testimonial-item">
            <p>
              «La plataforma online es muy práctica y la claridad diagnóstica de
              cada informe nos brinda gran tranquilidad en la consulta diaria. Un
              apoyo fundamental para nuestra clínica.»
            </p>
            <footer>— Dra. Valeria</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
