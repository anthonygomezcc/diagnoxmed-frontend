import { useState } from "react";

export default function ContactSection({ onNotify }) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onNotify(`¡Gracias ${nombre}! Tu consulta fue recibida.`);
    setNombre("");
    setCorreo("");
    setMensaje("");
  };

  return (
    <section id="contacto" className="section bg-petrol-dark">
      <div className="container split-two-col">
        <div className="contact-info">
          <h2>Envía tu consulta</h2>
          <p>
            ¿Deseas coordinar la lectura de estudios por imágenes o integrar la
            teleradiología en tu centro médico? Escríbeme mediante el formulario
            para ponernos en contacto.
          </p>
          <p>
            Si tienes dudas generales sobre el envío de archivos o la modalidad
            online, también puedes revisar las respuestas a las consultas más
            habituales.
          </p>
          <a href="#servicios" className="btn btn-outline-white">Preguntas frecuentes</a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nombre">Nombre *</label>
            <input
              type="text"
              id="nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="correo">Dirección de correo electrónico *</label>
            <input
              type="email"
              id="correo"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="mensaje">Mensaje *</label>
            <textarea
              id="mensaje"
              rows="5"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-cyan">Enviar formulario</button>
        </form>
      </div>
    </section>
  );
}
