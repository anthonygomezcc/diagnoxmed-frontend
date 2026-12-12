export default function Header({ cartCount }) {
  return (
    <header id="inicio" className="site-header">
      <div className="container header-stacked">
        <a href="#inicio" className="brand-logo" aria-label="DiagnoxMed.com Inicio">
          <svg
            width="54"
            height="46"
            viewBox="0 0 110 92"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="42" y="4" width="22" height="84" rx="2" fill="#46535e" />
            <rect x="12" y="34" width="82" height="22" rx="2" fill="#46535e" />
            <path
              d="M14 22H36C50 22 59 31 59 46C59 61 50 70 36 70H14V22ZM25 32V60H35C43 60 48 55 48 46C48 37 43 32 35 32H25Z"
              fill="#58a6c3"
              stroke="#ffffff"
              strokeWidth="3"
            />
            <path
              d="M52 70V22H64L76 45L88 22H100V70H89V40L76 63L63 40V70H52Z"
              fill="#58a6c3"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
          <span className="brand-text">DiagnoxMed.com</span>
        </a>

        <nav aria-label="Navegación principal">
          <ul className="nav-list">
            <li><a href="#inicio" className="nav-link active">Inicio</a></li>
            <li><a href="#servicios" className="nav-link">Servicios de Teleradiología</a></li>
            <li><a href="#manuales" className="nav-link">Manuales</a></li>
            <li><a href="#sobre-mi" className="nav-link">Sobre Mí</a></li>
            <li><a href="#servicios" className="nav-link">Casos Clínicos</a></li>
            <li><a href="#contacto" className="nav-link">Preguntas Frecuentes</a></li>
            <li>
              <a href="#carrito" className="btn btn-cyan btn-sm">
                Carrito ({cartCount})
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
