import React, { useState } from 'react'
import Link from 'next/link'

const SiteNavigation = () => {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false)

  const closeNavigation = () => setIsNavigationOpen(false)

  return (
    <>
      <header className="site-navigation-header">
        <div className="site-header">
          <Link href="/">
            <a className="site-brand" aria-label="Inicio">
              <img
                loading="eager"
                decoding="async"
                alt="Logo del Grupo de Cohetería de la Universidad de León"
                src="/fotos ya usadas/maingcule-1500h.png"
                className="site-brand-logo"
              />
              <span className="site-brand-name">
                Grupo de cohetería de la Universidad de León
              </span>
            </a>
          </Link>
          <div className="site-navigation">
            <button
              type="button"
              className="site-nav-toggle"
              aria-label={isNavigationOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isNavigationOpen}
              aria-controls="site-nav-menu"
              onClick={() => setIsNavigationOpen((isOpen) => !isOpen)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            {isNavigationOpen && (
              <nav
                id="site-nav-menu"
                className="site-nav-menu"
                aria-label="Navegación principal"
              >
                <Link href="/">
                  <a className="site-nav-link" onClick={closeNavigation}>
                    Inicio
                  </a>
                </Link>
                <Link href="/nuestra-historia">
                  <a className="site-nav-link" onClick={closeNavigation}>
                    Nuestra historia
                  </a>
                </Link>
                <Link href="/nuestros-proyectos">
                  <a className="site-nav-link" onClick={closeNavigation}>
                    Nuestros proyectos
                  </a>
                </Link>
                <div className="site-nav-departments">
                  <Link href="/#departamentos">
                    <a
                      className="site-nav-link site-nav-departments-title"
                      onClick={closeNavigation}
                    >
                      Nuestros departamentos
                    </a>
                  </Link>
                  <div className="site-nav-submenu">
                    <Link href="/automatismos-y-control">
                      <a
                        className="site-nav-link site-nav-department-link"
                        onClick={closeNavigation}
                      >
                        Automatismos y Control
                      </a>
                    </Link>
                    <Link href="/propulsin">
                      <a
                        className="site-nav-link site-nav-department-link"
                        onClick={closeNavigation}
                      >
                        Propulsión
                      </a>
                    </Link>
                    <Link href="/fabricacin">
                      <a
                        className="site-nav-link site-nav-department-link"
                        onClick={closeNavigation}
                      >
                        Estructuras, Diseño y Fabricación
                      </a>
                    </Link>
                    <Link href="/simulaciones-aerodinmicas">
                      <a
                        className="site-nav-link site-nav-department-link"
                        onClick={closeNavigation}
                      >
                        Simulaciones Aerodinámicas
                      </a>
                    </Link>
                    <Link href="/marketing">
                      <a
                        className="site-nav-link site-nav-department-link"
                        onClick={closeNavigation}
                      >
                        Marketing
                      </a>
                    </Link>
                  </div>
                </div>
                <Link href="/para-unirse">
                  <a className="site-nav-link" onClick={closeNavigation}>
                    Únete a nuestra misión
                  </a>
                </Link>
              </nav>
            )}
          </div>
        </div>
      </header>
      <style jsx>
        {`
          .site-navigation-header {
            top: 0;
            width: 100%;
            display: flex;
            z-index: 1000;
            position: sticky;
            justify-content: center;
            background-color: #ffffff;
            box-shadow: 0 2px 14px rgba(0, 0, 0, 0.1);
          }
          .site-header {
            gap: clamp(12px, 2vw, 24px);
            width: 100%;
            max-width: 1440px;
            min-height: 76px;
            display: flex;
            box-sizing: border-box;
            padding: 8px clamp(16px, 4vw, 48px);
            align-items: center;
            justify-content: space-between;
          }
          .site-brand {
            gap: clamp(8px, 1.5vw, 16px);
            min-width: 0;
            display: flex;
            align-items: center;
            color: #111111;
            flex: 1 1 auto;
            text-decoration: none;
          }
          .site-brand-logo {
            display: block;
            width: clamp(42px, 5vw, 56px);
            height: clamp(42px, 5vw, 56px);
            flex-shrink: 0;
            object-fit: contain;
          }
          .site-brand-name {
            display: block;
            max-width: 680px;
            color: #111111;
            font-family: 'Montserrat';
            font-size: clamp(14px, 1.8vw, 22px);
            font-weight: 800;
            line-height: 1.2;
            text-transform: uppercase;
          }
          .site-navigation {
            position: relative;
            flex: 0 0 auto;
            margin-left: auto;
          }
          .site-nav-toggle {
            width: 44px;
            height: 44px;
            min-height: 44px;
            display: flex;
            padding: 8px;
            align-items: center;
            justify-content: center;
            border: 0;
            border-radius: 0;
            background: transparent;
            color: #000000;
            cursor: pointer;
          }
          .site-nav-toggle svg {
            width: 28px;
            height: 28px;
            fill: none;
            stroke: currentColor;
            stroke-linecap: round;
            stroke-width: 2.5;
          }
          .site-nav-menu {
            top: calc(100% + 10px);
            right: 0;
            z-index: 2000;
            gap: 4px;
            width: min(340px, calc(100vw - 32px));
            max-width: calc(100vw - 32px) !important;
            max-height: calc(100vh - 100px);
            display: flex;
            overflow-y: auto;
            position: absolute;
            box-sizing: border-box;
            padding: 12px;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 12px;
            background: #000000;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.28);
            flex-direction: column;
          }
          .site-nav-link {
            display: block;
            padding: 11px 12px;
            border-radius: 7px;
            color: #ffffff;
            font-family: 'Montserrat';
            font-size: 0.95rem;
            line-height: 1.35;
            text-decoration: none;
            transition: background-color 160ms ease;
          }
          .site-nav-link:hover,
          .site-nav-link:focus-visible {
            background: #e42728;
            color: #ffffff;
          }
          .site-nav-link:focus-visible {
            outline: 2px solid #ffffff;
            outline-offset: 2px;
          }
          .site-nav-toggle:hover {
            opacity: 0.65;
          }
          .site-nav-toggle:focus-visible {
            outline: 2px solid #e42728;
            outline-offset: 2px;
          }
          .site-nav-departments-title {
            font-weight: 800;
          }
          .site-nav-submenu {
            gap: 2px;
            display: flex;
            margin: 0 0 4px 12px;
            padding-left: 8px;
            border-left: 2px solid #e42728;
            flex-direction: column;
          }
          .site-nav-department-link {
            padding-left: 14px;
            font-size: 0.9rem;
          }
          @media (max-width: 991px) {
            .site-header {
              min-height: 68px;
              padding-right: 24px;
              padding-left: 24px;
            }
            .site-brand-logo {
              width: 48px;
              height: 48px;
            }
            .site-brand-name {
              font-size: clamp(14px, 2vw, 18px);
            }
          }
          @media (max-width: 767px) {
            .site-header {
              min-height: 64px;
              gap: 10px;
              padding: 8px 16px;
            }
            .site-brand-name {
              font-size: clamp(12px, 2.4vw, 16px);
            }
          }
          @media (max-width: 479px) {
            .site-header {
              gap: 8px;
              padding-right: 12px;
              padding-left: 12px;
            }
            .site-brand {
              gap: 7px;
            }
            .site-brand-logo {
              width: 38px;
              height: 38px;
            }
            .site-brand-name {
              font-size: clamp(10px, 3vw, 13px);
            }
          }
        `}
      </style>
    </>
  )
}

export default SiteNavigation
