import { useState, useEffect } from "react";

export default function PreviewModal({ manual, onClose, onAddToCart }) {
  const [pageIndex, setPageIndex] = useState(0);

  // Reinicia a la página 1 cada vez que se abre un manual distinto
  useEffect(() => {
    setPageIndex(0);
  }, [manual]);

  // Permite cerrar el modal con la tecla Escape
  useEffect(() => {
    if (!manual) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [manual, onClose]);

  if (!manual || !manual.samplePages) return null;

  const pages = manual.samplePages;
  const currentPage = pages[pageIndex];
  const formatearPesos = (monto) => "$ " + monto.toLocaleString("es-AR") + " ARS";

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-card modal-card-wide"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="modal-kicker">VISTA PREVIA GRATUITA</span>
            <h3 id="preview-modal-title">{manual.title}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Cerrar vista previa"
          >
            ×
          </button>
        </div>

        {/* Pestañas de navegación entre páginas de muestra */}
        <div className="preview-tabs" role="tablist">
          {pages.map((page, index) => (
            <button
              key={page.pageNumber}
              type="button"
              role="tab"
              aria-selected={pageIndex === index}
              className={`preview-tab-btn ${pageIndex === index ? "active" : ""}`}
              onClick={() => setPageIndex(index)}
            >
              Muestra {page.pageNumber}
            </button>
          ))}
        </div>

        {/* Hoja simulada del PDF */}
        <div className="sample-sheet">
          <div className="sample-sheet-meta">
            <span>{currentPage.chapterLabel}</span>
            <span>Pág. de muestra {pageIndex + 1} de {pages.length}</span>
          </div>

          <h4>{currentPage.heading}</h4>

          {currentPage.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}

          <div className="sample-clinical-box">
            <strong>Punto clave DiagnoxMed:</strong> {currentPage.clinicalTip}
          </div>
        </div>

        {/* Pie del modal con controles de página y botón de compra */}
        <div className="modal-footer">
          <div className="preview-nav-controls">
            <button
              type="button"
              className="btn btn-outline-dark btn-sm"
              disabled={pageIndex === 0}
              onClick={() => setPageIndex((prev) => prev - 1)}
            >
              ← Anterior
            </button>
            <button
              type="button"
              className="btn btn-outline-dark btn-sm"
              disabled={pageIndex === pages.length - 1}
              onClick={() => setPageIndex((prev) => prev + 1)}
            >
              Siguiente →
            </button>
          </div>

          <button
            type="button"
            className="btn btn-cyan"
            onClick={() => {
              onAddToCart(manual);
              onClose();
            }}
          >
            Agregar al carrito ({formatearPesos(manual.price)})
          </button>
        </div>
      </div>
    </div>
  );
}
