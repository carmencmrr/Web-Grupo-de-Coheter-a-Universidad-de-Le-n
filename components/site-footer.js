import React from 'react'

const SiteFooter = () => (
  <footer className="site-footer" aria-label="Contacto y redes sociales">
    <div className="site-footer__content">
      <a className="site-footer__brand" href="/" aria-label="Inicio">
        <img
          src="/fotos ya usadas/marcagctransparente1-300h.png"
          alt="Grupo de Cohetería de la Universidad de León"
        />
      </a>

      <div className="site-footer__details">
        <section className="site-footer__section">
          <h2>Contacto</h2>
          <div className="site-footer__section-content site-footer__contact">
            <a
              className="site-footer__link site-footer__email"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=grupodecoheteriaule@gmail.com"
              target="_blank"
              rel="noreferrer noopener"
            >
              grupodecoheteriaule@gmail.com
            </a>
          </div>
        </section>

        <section className="site-footer__section">
          <h2>Dirección</h2>
          <address className="site-footer__section-content">
            Escuela de Ingenierías Industrial, Informática y Aeroespacial,
            Campus Vegazana, 24007, León, España
          </address>
        </section>

        <section className="site-footer__section">
          <h2>Síguenos</h2>
          <div className="site-footer__section-content site-footer__socials">
            <a
              className="site-footer__link site-footer__social-link"
              href="https://www.instagram.com/gc_ule?igsh=aHVsMWh3YXVsOTU1"
              target="_blank"
              rel="noreferrer noopener"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="site-footer__social-icon"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="18" cy="6" r="1" fill="currentColor" />
              </svg>
              <span>gc_ule</span>
            </a>
            <a
              className="site-footer__link site-footer__social-link"
              href="https://www.linkedin.com/company/grupo-coheteria/"
              target="_blank"
              rel="noreferrer noopener"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="site-footer__social-icon"
              >
                <path
                  fill="currentColor"
                  d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.55 9h3.56v11.452H3.55z"
                />
              </svg>
              <span>gcule</span>
            </a>
          </div>
        </section>
      </div>
    </div>
    <style jsx>{`
      .site-footer {
        box-sizing: border-box;
        width: calc(100% - clamp(24px, 8vw, 96px));
        max-width: 1200px;
        margin: clamp(1rem, 2vw, 1.5rem) auto;
        padding: clamp(0.75rem, 1.5vw, 1.25rem);
        border: 1px solid #e42728;
        border-radius: 8px;
        background: #fff;
        color: #242424;
        font-family: 'Montserrat', sans-serif;
      }

      .site-footer__content {
        display: grid;
        grid-template-columns: minmax(140px, 220px) minmax(0, 1fr);
        align-items: start;
        gap: clamp(0.75rem, 1.5vw, 1.25rem);
      }

      .site-footer__details {
        display: flex;
        min-width: 0;
        flex-direction: column;
      }

      .site-footer__brand {
        display: block;
        width: 100%;
      }

      .site-footer__brand img {
        display: block;
        width: 100%;
        max-height: 84px;
        object-fit: contain;
      }

      .site-footer__section {
        display: grid;
        min-width: 0;
        grid-template-columns: minmax(100px, 130px) minmax(0, 1fr);
        align-items: center;
        gap: clamp(0.25rem, 0.75vw, 0.5rem);
        padding: 0.45rem 0;
        border-bottom: 1px solid rgba(228, 39, 40, 0.2);
        line-height: 1.4;
      }

      .site-footer__section:last-child {
        padding-bottom: 0;
        border-bottom: 0;
      }

      .site-footer__section h2 {
        margin: 0;
        color: #e42728;
        font-size: 1rem;
      }

      .site-footer__section-content {
        min-width: 0;
        margin: 0;
        overflow-wrap: anywhere;
      }

      .site-footer__link {
        color: inherit;
        overflow-wrap: anywhere;
        text-decoration: none;
      }

      .site-footer__email:hover,
      .site-footer__email:focus-visible,
      .site-footer__social-link:hover,
      .site-footer__social-link:focus-visible {
        font-weight: 700;
      }

      .site-footer__contact,
      .site-footer__socials {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.35rem clamp(0.75rem, 2vw, 1.25rem);
      }

      .site-footer__socials {
        column-gap: clamp(1.5rem, 3vw, 2rem);
        row-gap: 0.5rem;
      }

      .site-footer__social-link {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
      }

      .site-footer__social-icon {
        width: 1.25rem;
        height: 1.25rem;
        flex: 0 0 auto;
      }

      .site-footer__section address {
        font-style: normal;
      }

      @media (max-width: 700px) {
        .site-footer__content {
          grid-template-columns: minmax(120px, 180px) minmax(0, 1fr);
          gap: 0.75rem;
        }

        .site-footer__section {
          grid-template-columns: minmax(85px, 105px) minmax(0, 1fr);
          gap: 0.25rem;
        }

        .site-footer__contact {
          align-items: flex-start;
          flex-direction: column;
          gap: 0.35rem;
        }
      }

      @media (max-width: 520px) {
        .site-footer {
          width: calc(100% - 24px);
          margin: 1rem auto;
          padding: 0.75rem;
        }

        .site-footer__content {
          grid-template-columns: minmax(0, 1fr);
        }

        .site-footer__brand {
          max-width: 200px;
          margin: 0 auto;
        }

        .site-footer__section {
          grid-template-columns: minmax(0, 1fr);
          gap: 0.125rem;
          align-items: start;
        }

        .site-footer__contact {
          align-items: flex-start;
        }
      }
    `}</style>
  </footer>
)

export default SiteFooter
