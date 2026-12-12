import { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function CheckoutModal({ isOpen, cart, total, onClose }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [role, setRole] = useState("Médico especialista en imágenes");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError("");
    setIsLoading(false);

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !isLoading) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isLoading, onClose]);

  if (!isOpen) return null;

  const formatearPesos = (monto) => "$ " + monto.toLocaleString("es-AR") + " ARS";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanConfirm = confirmEmail.trim().toLowerCase();

    if (cleanName.length < 3) {
      setError("Ingresá tu nombre y apellido completos.");
      return;
    }

    if (cleanEmail !== cleanConfirm) {
      setError("Los correos electrónicos no coinciden. Verificalo para asegurar la entrega del PDF.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/create-preference`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          buyer: {
            fullName: cleanName,
            email: cleanEmail,
            role,
          },
          items: cart.map((item) => ({
            id: item.id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo iniciar el pago con Mercado Pago.");
      }

      // Redirige al checkout oficial de Mercado Pago
      window.location.href = data.init_point;
    } catch (err) {
      setError(err.message || "Error de conexión con el servidor de pagos.");
      setIsLoading(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={() => !isLoading && onClose()}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-kicker">CHECKOUT DIGITAL • MERCADO PAGO</span>
            <h3 id="checkout-modal-title">Datos para la entrega del PDF</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            disabled={isLoading}
            aria-label="Cerrar checkout"
          >
            ×
          </button>
        </div>

        <div className="checkout-summary-box">
          {cart.map((item) => (
            <div key={item.id} className="checkout-summary-line">
              <span>
                {item.title} <strong>× {item.quantity}</strong>
              </span>
              <span>{formatearPesos(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="checkout-summary-total">
            <span>Total a abonar:</span>
            <strong>{formatearPesos(total)}</strong>
          </div>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-field">
            <label htmlFor="buyer-name">Nombre y apellido *</label>
            <input
              type="text"
              id="buyer-name"
              placeholder="Ej. Dra. Sofía Martínez"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>

          <div className="checkout-field">
            <label htmlFor="buyer-email">Correo electrónico para recibir el PDF *</label>
            <input
              type="email"
              id="buyer-email"
              placeholder="nombre@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>

          <div className="checkout-field">
            <label htmlFor="buyer-email-confirm">Confirmá tu correo electrónico *</label>
            <input
              type="email"
              id="buyer-email-confirm"
              placeholder="Repetí tu correo electrónico"
              value={confirmEmail}
              onChange={(e) => setConfirmEmail(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>

          <div className="checkout-field">
            <label htmlFor="buyer-role">Perfil profesional</label>
            <select
              id="buyer-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              disabled={isLoading}
            >
              <option value="Médico especialista en imágenes">Médico especialista en imágenes</option>
              <option value="Médico residente / concurrente">Médico residente / concurrente</option>
              <option value="Tecnólogo médico en imágenes">Tecnólogo médico en imágenes</option>
              <option value="Médico clínico / otra especialidad">Médico clínico / otra especialidad</option>
              <option value="Estudiante de medicina">Estudiante de medicina</option>
            </select>
          </div>

          {error && <p className="checkout-error-msg">{error}</p>}

          <button type="submit" className="btn btn-cyan btn-full" disabled={isLoading}>
            {isLoading
              ? "Conectando con Mercado Pago..."
              : `Pagar con Mercado Pago (${formatearPesos(total)})`}
          </button>
        </form>
      </div>
    </div>
  );
}
