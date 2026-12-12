export default function ManualsStore({
  catalog,
  cart,
  onOpenPreview,
  onAddToCart,
  onChangeQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
}) {
  const formatearPesos = (monto) => "$ " + monto.toLocaleString("es-AR") + " ARS";

  const totalPesos = cart.reduce(
    (acum, item) => acum + item.price * item.quantity,
    0
  );

  return (
    <section id="manuales" className="section bg-light-gray">
      <div className="container">
        <div className="section-header">
          <h2>Manuales digitales en diagnóstico por imágenes</h2>
          <p className="section-subtitle">
            Material educativo práctico con descarga inmediata en formato PDF
            después de confirmar tu pago.
          </p>
        </div>

        <div className="store-layout">
          {/* COLUMNA IZQUIERDA: CATÁLOGO */}
          <div className="catalog-column">
            {catalog.map((manual) => (
              <article key={manual.id} className="product-showcase">
                <div className="product-badge">{manual.badge}</div>
                <h3>{manual.title}</h3>
                <p>{manual.description}</p>

                <details className="product-index" open>
                  <summary>
                    Ver índice completo ({manual.chapters.length} capítulos)
                  </summary>
                  <ul>
                    {manual.chapters.map((cap) => (
                      <li key={cap.numero}>
                        <strong>{cap.numero}:</strong> {cap.titulo}
                      </li>
                    ))}
                  </ul>
                </details>

                <div className="product-buy-row">
                  <div>
                    <span className="price-label">Precio final (ARS)</span>
                    <p className="product-price">{formatearPesos(manual.price)}</p>
                  </div>

                  <div className="product-actions-group">
                    <button
                      type="button"
                      className="btn btn-outline-dark"
                      onClick={() => onOpenPreview(manual)}
                    >
                      Ver páginas de muestra
                    </button>

                    <button
                      type="button"
                      className="btn btn-cyan"
                      onClick={() => onAddToCart(manual)}
                    >
                      Agregar al carrito
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* COLUMNA DERECHA: CARRITO DE COMPRAS */}
          <aside id="carrito" className="cart-panel">
            <div className="cart-panel-header">
              <h3>Tu Carrito de Compras</h3>
              <button
                type="button"
                className="btn-link-clear"
                onClick={onClearCart}
              >
                Vaciar
              </button>
            </div>

            <div className="cart-items-list">
              {cart.length === 0 ? (
                <p className="cart-empty-msg">
                  Todavía no agregaste manuales a tu carrito.
                </p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div>
                      <p className="cart-item-title">{item.title}</p>
                      <p className="cart-item-price">
                        {formatearPesos(item.price)} x {item.quantity}
                      </p>
                    </div>
                    <div className="cart-item-actions">
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label="Restar unidad"
                        onClick={() => onChangeQuantity(item.id, -1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label="Sumar unidad"
                        onClick={() => onChangeQuantity(item.id, 1)}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => onRemoveItem(item.id)}
                      >
                        Quitar
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="cart-total-row">
              <span>Total a pagar:</span>
              <strong>{formatearPesos(totalPesos)}</strong>
            </div>

            <button
              type="button"
              className="btn btn-cyan btn-full"
              onClick={onCheckout}
            >
              Finalizar compra con Mercado Pago
            </button>
            <p className="cart-secure-note">
              Pago seguro en pesos argentinos. Acceso inmediato al PDF tras acreditarse el pago.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
