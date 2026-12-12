import { useState, useEffect } from "react";
import { CATALOGO } from "./data/catalogo";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ServicesGrid from "./components/ServicesGrid";
import ManualsStore from "./components/ManualsStore";
import AboutSection from "./components/AboutSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import PreviewModal from "./components/PreviewModal";
import CheckoutModal from "./components/CheckoutModal";

const STORAGE_KEY = "diagnoxmed_cart_v1";

export default function App() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [toastMessage, setToastMessage] = useState("");
  const [previewManual, setPreviewManual] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const mostrarAviso = (mensaje, duracion = 3500) => {
    setToastMessage(mensaje);
    setTimeout(() => {
      setToastMessage("");
    }, duracion);
  };

  // Detecta el retorno desde Mercado Pago (?pago=exito | pendiente | error)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const estadoPago = params.get("pago");

    if (!estadoPago) return;

    if (estadoPago === "exito") {
      setCart([]);
      localStorage.removeItem(STORAGE_KEY);
      mostrarAviso(
        "¡Pago acreditado! Revisá tu bandeja de entrada para descargar tu manual PDF.",
        6000
      );
    } else if (estadoPago === "pendiente") {
      mostrarAviso(
        "Tu pago está pendiente de confirmación. Apenas se acredite recibirás el PDF por correo.",
        6000
      );
    } else if (estadoPago === "error") {
      mostrarAviso("El pago no pudo completarse. Podés intentarlo nuevamente.", 5000);
    }

    // Limpia el parámetro de la barra de direcciones
    window.history.replaceState({}, "", window.location.pathname);
  }, []);

  const agregarAlCarrito = (manual) => {
    setCart((prevCart) => {
      const existe = prevCart.find((item) => item.id === manual.id);
      if (existe) {
        return prevCart.map((item) =>
          item.id === manual.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prevCart,
        {
          id: manual.id,
          title: manual.title,
          price: manual.price,
          quantity: 1,
        },
      ];
    });
    mostrarAviso(`Agregaste "${manual.title}" al carrito.`);
  };

  const cambiarCantidad = (id, cambio) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + cambio } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const eliminarProducto = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    mostrarAviso("Producto eliminado del carrito.");
  };

  const vaciarCarrito = () => {
    if (cart.length === 0) return;
    setCart([]);
    mostrarAviso("Se vació el carrito.");
  };

  const abrirCheckout = () => {
    if (cart.length === 0) {
      mostrarAviso("Agregá al menos un manual antes de finalizar la compra.");
      return;
    }
    setIsCheckoutOpen(true);
  };

  const totalArticulos = cart.reduce((acum, item) => acum + item.quantity, 0);
  const totalPesos = cart.reduce(
    (acum, item) => acum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Header cartCount={totalArticulos} />
      <main>
        <Hero />
        <ServicesGrid />
        <ManualsStore
          catalog={CATALOGO}
          cart={cart}
          onOpenPreview={(manual) => setPreviewManual(manual)}
          onAddToCart={agregarAlCarrito}
          onChangeQuantity={cambiarCantidad}
          onRemoveItem={eliminarProducto}
          onClearCart={vaciarCarrito}
          onCheckout={abrirCheckout}
        />
        <AboutSection />
        <TestimonialsSection />
        <ContactSection onNotify={mostrarAviso} />
      </main>
      <Footer />

      <PreviewModal
        manual={previewManual}
        onClose={() => setPreviewManual(null)}
        onAddToCart={agregarAlCarrito}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        cart={cart}
        total={totalPesos}
        onClose={() => setIsCheckoutOpen(false)}
      />

      <div
        className={`toast ${toastMessage ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </>
  );
}
