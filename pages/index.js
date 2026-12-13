import React, { useRef, useState } from 'react'
import Link from 'next/link'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const galleryRows = [
  [
    {
      src: '/fotos panel fila 1/copia%20de%20premio%20innova-1500w.jpg',
      alt: 'Equipo de cohetería con un premio',
    },
    {
      src: '/fotos panel fila 1/img_1812-1-1500w.jpg',
      alt: 'Actividad del Grupo de Cohetería',
    },
    {
      src: '/fotos panel fila 1/img_1868-1-1500w.jpg',
      alt: 'Miembros del equipo trabajando en un proyecto',
    },
    {
      src: '/fotos panel fila 1/img_3920-1500w.jpg',
      alt: 'Actividad del equipo en la universidad',
    },
    {
      src: '/fotos panel fila 1/img-20250625-wa0001-1500w.jpg',
      alt: 'Miembros del equipo durante una actividad',
    },
    {
      src: '/fotos panel fila 1/whatsapp%20image%202025-05-19%20at%2009.59.35-1500w.jpg',
      alt: 'Miembros del Grupo de Cohetería',
    },
    {
      src: '/fotos%20carrusel/launch-team-outdoors.jpg',
      alt: 'Equipo de cohetería reunido en el campo de lanzamiento',
    },
    {
      src: '/fotos panel fila 1/19112025-1747503866203-1500w.jpg',
      alt: 'Miembros del equipo en un evento',
    },
    {
      src: '/fotos panel fila 1/copia%20de%20img_1520(1)-1500w.jpg',
      alt: 'Preparativos de un proyecto de cohetería',
    },
    {
      src: '/fotos panel fila 1/copia%20de%20img_9263-1-1500w.jpg',
      alt: 'Trabajo del equipo en un proyecto',
    },
    {
      src: '/fotos panel fila 1/copia%20de%20instaastro1-1500w.png',
      alt: 'Miembros del equipo en una actividad universitaria',
    },
    {
      src: '/fotos panel fila 1/copia%20de%20portadalanzamiento2-1500w.png',
      alt: 'Lanzamiento de un cohete',
    },
    {
      src: '/fotos panel fila 1/copia%20de%20portadalanzamientoeditadacolor-1500w.png',
      alt: 'Proyecto de lanzamiento del Grupo de Cohetería',
    },
    {
      src: '/fotos%20carrusel/team-photo-event.jpg',
      alt: 'Foto de grupo del equipo en un evento universitario',
    },
  ],
  [
    {
      src: '/fotos%20ya%20usadas/instaastro6-1500w.png',
      alt: 'Proyecto del Grupo de Cohetería',
    },
    {
      src: '/fotos%20ya%20usadas/instaastro5-1500w.png',
      alt: 'Actividad del equipo de cohetería',
    },
    {
      src: '/fotos%20ya%20usadas/WhatsApp%20Image%202026-11-08%20at%2016.46.58.jpeg',
      alt: 'Equipo de cohetería reunido en el campo',
    },
    {
      src: '/fotos%20ya%20usadas/gedc0155-1500w.jpg',
      alt: 'Actividad del Grupo de Cohetería',
    },
    {
      src: '/fotos%20ya%20usadas/img_4686-1500w.jpeg',
      alt: 'Miembros del equipo en un evento',
    },
    {
      src: '/fotos%20ya%20usadas/img_4699-1500w.jpeg',
      alt: 'Proyecto de cohetería del equipo',
    },
    {
      src: '/fotos%20ya%20usadas/instaastro2-1500w.png',
      alt: 'Proyecto universitario de cohetería',
    },
    {
      src: '/fotos%20carrusel/launch-preparation.jpg',
      alt: 'Preparación de un cohete antes del lanzamiento',
    },
    {
      src: '/fotos%20carrusel/university-outreach-stand.jpg',
      alt: 'Stand del Grupo de Cohetería en la Universidad de León',
    },
    {
      src: '/fotos%20carrusel/science-event-radio.jpg',
      alt: 'Miembros del equipo participando en un evento de divulgación',
    },
    {
      src: '/fotos%20carrusel/science-fair-stand.jpg',
      alt: 'El equipo presenta su proyecto en una feria',
    },
    {
      src: '/fotos%20carrusel/team-merchandise.jpg',
      alt: 'Camisetas del Grupo de Cohetería',
    },
    {
      src: '/fotos%20carrusel/rocket-exhibition.jpg',
      alt: 'Exposición de un cohete del equipo',
    },
    {
      src: '/fotos%20ya%20usadas/fotoprincipal.png',
      alt: 'Equipo y cohete en una exposición universitaria',
    },
  ],
]

const Home = (props) => {
  const translate = useTranslations()
  const [isMonthly, setIsMonthly] = useState(true)
  const [activeTab, setActiveTab] = useState(0)
  const galleryTrackRefs = useRef([])

  const moveGallery = (rowIndex, direction) => {
    const row = galleryTrackRefs.current[rowIndex]
    if (!row) return

    const groups = Array.from(row.children)
    const firstImage = groups[0]?.querySelector('img')
    if (!firstImage) return

    const imageWidth = parseFloat(window.getComputedStyle(firstImage).width)
    const gap = parseFloat(window.getComputedStyle(groups[0]).columnGap) || 0
    const stepDistance = imageWidth + gap

    groups.forEach((group) => {
      const animation = group
        .getAnimations()
        .find((item) => item.animationName === 'scroll-x')
      if (!animation) return

      const duration = animation.effect.getTiming().duration
      if (typeof duration !== 'number' || duration <= 0) return

      const isReversed =
        window.getComputedStyle(group).animationDirection === 'reverse'
      const timeDirection = direction * (isReversed ? -1 : 1)
      const animationDistance = group.getBoundingClientRect().width + gap
      const timeStep = duration * (stepDistance / animationDistance)
      const currentTime = Number(animation.currentTime) || 0

      animation.currentTime =
        ((currentTime + timeDirection * timeStep) % duration + duration) %
        duration
    })
  }

  return (
    <>
      <div className="home-container10">
        <Head>
          <title>Grupo Cohetería Universidad de León</title>
          <meta
            property="og:title"
            content="Grupo Cohetería Universidad de León"
          />
          <meta property="og:type" content="website" />
          <meta
            name="twitter:title"
            content="Grupo Cohetería Universidad de León"
          />
          <link
            rel="canonical"
            href="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/"
          />
          <meta
            property="og:url"
            content="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/"
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html:
                '{"@context":"https://schema.org","@type":"Organization","@id":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app/#organization","name":"Grupo Cohetería Universidad de León","url":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app","sameAs":["https://www.instagram.com/gc_ule?igsh=aHVsMWh3YXVsOTU1","https://www.linkedin.com/company/grupo-coheteria/"]}',
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html:
                '{"@context":"https://schema.org","@type":"WebSite","@id":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app/#website","name":"Grupo Cohetería Universidad de León","url":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app","publisher":{"@id":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app/#organization"}}',
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                '@id':
                  'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/#webpage',
                url: 'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/',
                name: 'Grupo Cohetería Universidad de León',
                isPartOf: {
                  '@id':
                    'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/#website',
                },
              }).replace(/</g, '\\u003c'),
            }}
          />
        </Head>
        <section
          id="tq-main"
          className="home-thq-hero-propulsion-elm hero-propulsion"
        >
          <div className="hero-propulsion__content">
            <img
              loading="lazy"
              decoding="async"
              alt="image"
              src="/fotos ya usadas/maingcule-1500h.png"
              className="home-image1"
            />
            <p className="home-thq-hero-propulsionsubtitle-elm hero-propulsion__subtitle">
              <span
                dangerouslySetInnerHTML={{
                  __html: translate.raw('HeroPropulsion__subtitle_QVTaqz'),
                }}
              ></span>
            </p>
            <div className="hero-propulsion__cta-group">
              <Link href="/nuestros-proyectos">
                <a
                  data-thq-link-box="true"
                  className="home-link10 hero-propulsion__btn--primary hero-propulsion__btn"
                >
                  <span className="home-text13">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_EaVP42'),
                      }}
                    ></span>
                  </span>
                </a>
              </Link>
              <Link href="/nuestra-historia">
                <a
                  data-thq-link-box="true"
                  className="home-link11 hero-propulsion__btn hero-propulsion__btn--secondary"
                >
                  <span className="home-text14">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_rSrYh4'),
                      }}
                    ></span>
                  </span>
                </a>
              </Link>
            </div>
          </div>
          <div className="home-thq-hero-propulsionscroll-indicator-elm hero-propulsion__scroll-indicator"></div>
        </section>
        <section className="home-thq-rd-section-elm rd-section">
          <div className="rd-section__container">
            <div className="rd-section__content">
              <h2 className="rd-section__title home-section-heading">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('RdSection__title_2PvBel'),
                  }}
                ></span>
              </h2>
              <div className="rd-section__bento">
                <div className="home-thq-rd-sectionbento-item-elm1 rd-section__bento-item--large rd-section__bento-item">
                  <div className="rd-section__bento-inner">
                    <h3 className="home-text15">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_X44_Qp'),
                        }}
                      ></span>
                    </h3>
                    <p className="home-text16">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_ACDBzz'),
                        }}
                      ></span>
                    </p>
                    <p className="home-text17">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_329_vi'),
                        }}
                      ></span>
                    </p>
                    <p className="home-text18">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_g3UrGc'),
                        }}
                      ></span>
                    </p>
                  </div>
                  <div className="home-container15">
                    <img
                      loading="lazy"
                      decoding="async"
                      alt="image"
                      src="/fotos ya usadas/escudo-escuela-leon_logo%20(1)-200h.png"
                      className="home-image2"
                    />
                    <img
                      loading="lazy"
                      decoding="async"
                      alt="image"
                      src="/fotos ya usadas/escudo-txtderecha-200h.png"
                      className="home-image3"
                    />
                  </div>
                </div>
                <div className="rd-section__bento-item">
                  <div className="rd-section__bento-inner">
                    <h3 className="home-text19">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_kjy-fY'),
                        }}
                      ></span>
                    </h3>
                    <p className="home-text20">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_kVHj06'),
                        }}
                      ></span>
                    </p>
                  </div>
                </div>
                <div className="rd-section__bento-item">
                  <div className="rd-section__bento-inner">
                    <h3 className="home-text21">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_tIvsOz'),
                        }}
                      ></span>
                    </h3>
                    <p className="home-text22">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_S3oS3M'),
                        }}
                      ></span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          className="home-thq-team-section-elm team-section home-thq-team-stats-elm"
          aria-label="Estadísticas del equipo"
        >
          <div className="team-section__container">
            <div className="team-section__stats">
              <div className="team-section__stat">
                <div className="team-section__stat-num">
                  <span className="home-text24">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_Gq8kR9'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="team-section__stat-label">
                  <span className="home-text25">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_OdF0cd'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div className="team-section__stat">
                <div className="team-section__stat-num">
                  <span className="home-text26">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_YC_RQt'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="team-section__stat-label">
                  <span className="home-text27">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_E5Xb24'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div className="team-section__stat">
                <div className="team-section__stat-num">
                  <span className="home-text28">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_qJ_25A'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="team-section__stat-label">
                  <span className="home-text29">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_mK41op'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="home-thq-pricing23-sobre-nosotros-elm thq-section-padding">
          <div className="home-thq-header78-elm">
            <div className="home-thq-content-elm18">
              {galleryRows.map((photos, rowIndex) => (
                <div
                  key={`gallery-row-${rowIndex}`}
                  className="home-gallery-carousel"
                >
                  <button
                    type="button"
                    className="home-gallery-control home-gallery-control--previous"
                    aria-label={`Foto anterior de la fila ${rowIndex + 1}`}
                    onClick={() => moveGallery(rowIndex, -1)}
                  >
                    <span aria-hidden="true">‹</span>
                  </button>
                  <div
                    ref={(element) => {
                      galleryTrackRefs.current[rowIndex] = element
                    }}
                    className={`home-thq-row-container-elm${rowIndex + 1} thq-mask-image-horizontal thq-animated-group-container-horizontal`}
                  >
                    {[0, 1].map((groupIndex) => (
                      <div
                        key={`gallery-row-${rowIndex}-group-${groupIndex}`}
                        className={
                          rowIndex === 0
                            ? 'thq-animated-group-horizontal'
                            : 'thq-animated-group-horizontal-reverse'
                        }
                        aria-hidden={groupIndex === 1}
                      >
                        {photos.map((photo) => (
                          <img
                            key={`${photo.src}-${groupIndex}`}
                            loading={groupIndex === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            alt={groupIndex === 1 ? '' : photo.alt}
                            src={photo.src}
                            className="home-gallery-image thq-img-scale thq-img-ratio-1-1"
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="home-gallery-control home-gallery-control--next"
                    aria-label={`Foto siguiente de la fila ${rowIndex + 1}`}
                    onClick={() => moveGallery(rowIndex, 1)}
                  >
                    <span aria-hidden="true">›</span>
                  </button>
                </div>
              ))}
            </div>
            <div>
              <div className="home-container17">
                <Script
                  html={`<style>
  @keyframes scroll-x {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(calc(-100% - var(--dl-layout-space-unit)));
    }
  }

  @keyframes scroll-y {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(calc(-100% - 16px));
    }
  }
</style>
`}
                ></Script>
              </div>
            </div>
          </div>
        </div>
        <div
          id="departamentos"
          className="home-thq-team8-elm thq-section-padding"
        >
          <div className="home-thq-max-width-elm1 thq-section-max-width">
            <div className="home-thq-section-title-elm">
              <div className="home-thq-content-elm19">
                <h2 className="home-thq-text-elm10 thq-heading-2 home-section-heading">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_0pvHfL'),
                    }}
                  ></span>
                </h2>
              </div>
            </div>
            <div className="home-thq-content-elm20">
              <div className="home-thq-content-elm21">
                <Link href="/automatismos-y-control">
                  <a data-thq-link-wrapper="true" className="department-card-link">
                      <img
                        loading="lazy"
                        decoding="async"
                        alt="Logo de Automatismos y Control"
                        src="/departamentos/automatismos.png"
                        className="department-card-logo"
                      />
                      <div className="department-card-copy">
                        <h3 className="department-card-title">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_QmxRbV'),
                            }}
                          ></span>
                        </h3>
                        <p className="department-card-description">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_R8PYqe'),
                            }}
                          ></span>
                        </p>
                      </div>
                      <span className="department-card-cta">
                        Ver departamento <span aria-hidden="true">→</span>
                      </span>
                  </a>
                </Link>
                <Link href="/propulsin">
                  <a data-thq-link-wrapper="true" className="department-card-link">
                      <img
                        loading="lazy"
                        decoding="async"
                        alt="Logo de Propulsión"
                        src="/departamentos/propulsion.png"
                        className="department-card-logo"
                      />
                      <div className="department-card-copy">
                        <h3 className="department-card-title">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_K--X96'),
                            }}
                          ></span>
                        </h3>
                        <p className="department-card-description">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_bPnjLe'),
                            }}
                          ></span>
                        </p>
                      </div>
                      <span className="department-card-cta">
                        Ver departamento <span aria-hidden="true">→</span>
                      </span>
                  </a>
                </Link>
                <Link href="/fabricacin">
                  <a data-thq-link-wrapper="true" className="department-card-link">
                      <img
                        loading="lazy"
                        decoding="async"
                        alt="Logo de Estructuras, Diseño y Fabricación"
                        src="/departamentos/fabricacion.png"
                        className="department-card-logo"
                      />
                      <div className="department-card-copy">
                        <h3 className="department-card-title">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_OOnG-S'),
                            }}
                          ></span>
                        </h3>
                        <p className="department-card-description">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_WYJaGo'),
                            }}
                          ></span>
                        </p>
                      </div>
                      <span className="department-card-cta">
                        Ver departamento <span aria-hidden="true">→</span>
                      </span>
                  </a>
                </Link>
                <Link href="/simulaciones-aerodinmicas">
                  <a
                    data-thq-link-wrapper="true"
                    className="department-card-link department-card-link--bottom-left"
                  >
                      <img
                        loading="lazy"
                        decoding="async"
                        alt="Logo de Simulaciones Aerodinámicas"
                        src="/departamentos/simulaciones.png"
                        className="department-card-logo"
                      />
                      <div className="department-card-copy">
                        <h3 className="department-card-title">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_KqFbwc'),
                            }}
                          ></span>
                        </h3>
                        <p className="department-card-description">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_NKPY_a'),
                            }}
                          ></span>
                        </p>
                      </div>
                      <span className="department-card-cta">
                        Ver departamento <span aria-hidden="true">→</span>
                      </span>
                  </a>
                </Link>
                <Link href="/marketing">
                  <a
                    data-thq-link-wrapper="true"
                    className="department-card-link department-card-link--bottom-right"
                  >
                      <img
                        loading="lazy"
                        decoding="async"
                        alt="Logo de Marketing"
                        src="/departamentos/marketing.png"
                        className="department-card-logo"
                      />
                      <div className="department-card-copy">
                        <h3 className="department-card-title">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_WifUp1'),
                            }}
                          ></span>
                        </h3>
                        <p className="department-card-description">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_hU-7-_'),
                            }}
                          ></span>
                        </p>
                      </div>
                      <span className="department-card-cta">
                        Ver departamento <span aria-hidden="true">→</span>
                      </span>
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="home-thq-container-patrocinadores-elm thq-section-padding">
          <div className="home-thq-max-width-elm2 thq-section-max-width">
            <h2 className="home-text23 thq-heading-2 home-section-heading">
              <span
                dangerouslySetInnerHTML={{
                  __html: translate.raw('text_Q6qCzU'),
                }}
              ></span>
            </h2>
          </div>
          <div className="home-container18">
            <div className="thq-animated-group-horizontal">
              <img
                loading="lazy"
                decoding="async"
                alt="Logo de la empresa A"
                src="/miguelez-1500w.png"
                className="home-thq-logo1-elm1 thq-img-ratio-16-9"
              />
              <img
                loading="lazy"
                decoding="async"
                alt="Logo de la empresa B"
                src="/ats%20global%20corporate%20logo_high%20resolution%20for%20large%20prints%201_page-0001-1500w.jpg"
                className="home-thq-logo2-elm1 thq-img-ratio-16-9"
              />
              <img
                loading="lazy"
                decoding="async"
                alt="image"
                src="/fotos ya usadas/escudo-escuela-leon_logo%20(1)-200h.png"
                className="home-image4"
              />
              <img
                loading="lazy"
                decoding="async"
                alt="Logo de la empresa D"
                src="/logotipo-universidad-de-leon-01-1500w.jpg"
                className="home-thq-logo4-elm1 thq-img-ratio-16-9"
              />
              <img
                loading="lazy"
                decoding="async"
                alt="Logo de la empresa A"
                src="/1200px-altair_logo%20(1)-1500w.png"
                className="home-thq-logo1-elm2 thq-img-ratio-16-9"
              />
            </div>
            <div className="thq-animated-group-horizontal">
              <img
                loading="lazy"
                decoding="async"
                alt="Logo de la empresa B"
                src="/logo_bmc_original-1500w.png"
                className="home-thq-logo2-elm2 thq-img-ratio-16-9"
              />
              <img
                loading="lazy"
                decoding="async"
                alt="Logo de la empresa C"
                src="/042002025-exlo-25208-1500w.jpeg"
                className="home-thq-logo3-elm thq-img-ratio-16-9"
              />
              <img
                loading="lazy"
                decoding="async"
                alt="Logo de la empresa D"
                src="/altium-vector-logo-1500w.png"
                className="home-thq-logo4-elm2 thq-img-ratio-16-9"
              />
              <img
                loading="lazy"
                decoding="async"
                alt="Logo de la empresa E"
                src="/jlcpcb_logo-1500w.png"
                className="home-thq-logo5-elm thq-img-ratio-16-9"
              />
              <img
                loading="lazy"
                decoding="async"
                alt="Logo de la empresa F"
                src="/siemens_ag_logo.svg-1500w.png"
                className="home-thq-logo6-elm thq-img-ratio-16-9"
              />
            </div>
          </div>
          <div>
            <div className="home-container22">
              <Script
                html={`<style>
  @keyframes scroll-x {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(calc(-100% - var(--dl-layout-space-unit)));
    }
  }

  @keyframes scroll-y {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(calc(-100% - 16px));
    }
  }
</style>
`}
              ></Script>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .home-container10 {
            width: 100%;
            display: flex;
            min-height: 100vh;
            align-items: center;
            flex-direction: column;
            background-color: var(--dl-color-theme-neutral-light);
          }
          .home-thq-navbar-interactive-elm {
            width: auto;
            height: auto;
            display: flex;
            z-index: 100;
            max-width: var(--dl-layout-size-maxwidth);
            align-items: center;
            padding-top: var(--dl-layout-space-oneandhalfunits);
            padding-left: var(--dl-layout-space-threeunits);
            padding-right: 39px;
            padding-bottom: var(--dl-layout-space-oneandhalfunits);
            justify-content: space-between;
          }
          .home-thq-image1-elm1 {
            width: auto;
            height: auto;
            max-width: var(--dl-layout-size-medium);
            max-height: var(--dl-layout-size-medium);
          }
          .home-text10 {
            width: auto;
            font-size: 28px;
            text-align: left;
            font-family: 'Arial Black';
            text-transform: uppercase;
          }
          .home-thq-burger-menu-elm {
            display: none;
          }
          .home-thq-mobile-menu-elm {
            top: 0px;
            left: 0px;
            width: 100%;
            height: 100vh;
            display: none;
            padding: var(--dl-layout-space-twounits);
            z-index: 100;
            position: absolute;
            flex-direction: column;
            justify-content: space-between;
            background-color: var(--dl-color-theme-neutral-light);
          }
          .home-thq-nav-elm {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-top-elm {
            width: 100%;
            display: flex;
            align-items: center;
            margin-bottom: var(--dl-layout-space-threeunits);
            justify-content: space-between;
          }
          .home-thq-logo-elm {
            height: 3rem;
          }
          .home-thq-close-menu-elm {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .home-icon10 {
            width: var(--dl-layout-size-xsmall);
            height: var(--dl-layout-size-xsmall);
          }
          .home-thq-links-elm1 {
            gap: var(--dl-layout-space-unit);
            flex: 0 0 auto;
            width: 100%;
            display: flex;
            align-self: flex-start;
            flex-direction: column;
          }
          .home-thq-link1-elm1 {
            text-decoration: none;
          }
          .home-thq-link3-elm {
            text-decoration: none;
          }
          .home-thq-link4-accordion-elm {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-trigger-elm {
            width: 100%;
            cursor: pointer;
            display: flex;
            align-items: flex-start;
            flex-direction: row;
            justify-content: space-between;
          }
          .home-thq-icon-container-elm {
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: flex-end;
          }
          .home-container11 {
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: flex-end;
          }
          .home-icon12 {
            width: 24px;
            height: 24px;
          }
          .home-container12 {
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: flex-end;
          }
          .home-icon14 {
            width: 24px;
            height: 24px;
          }
          .home-container13 {
            width: 100%;
            display: grid;
            grid-gap: var(--dl-layout-space-halfunit);
            grid-template-columns: 1fr;
          }
          .home-thq-menu-item-elm1 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .home-thq-page1-image-elm1 {
            width: 50px;
            height: 50px;
          }
          .home-thq-content-elm10 {
            width: 340px;
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-thq-page1-elm1 {
            font-style: normal;
            font-weight: 600;
          }
          .home-thq-menu-item-elm2 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .home-thq-page2-image-elm1 {
            width: 50px;
            height: 50px;
          }
          .home-thq-content-elm11 {
            width: 340px;
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-thq-page2-elm1 {
            font-style: normal;
            font-weight: 600;
          }
          .home-thq-menu-item-elm3 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .home-thq-page3-image-elm1 {
            width: 50px;
            height: 50px;
          }
          .home-thq-content-elm12 {
            width: 340px;
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-thq-page3-elm1 {
            font-style: normal;
            font-weight: 600;
          }
          .home-thq-menu-item-elm4 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .home-thq-page4-image-elm1 {
            width: 50px;
            height: 50px;
          }
          .home-thq-content-elm13 {
            width: 340px;
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-thq-page4-elm1 {
            font-style: normal;
            font-weight: 600;
          }
          .home-thq-buttons-elm {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            margin-top: var(--dl-layout-space-twounits);
            align-items: center;
            flex-direction: row;
          }
          .home-thq-icon-group-elm {
            gap: var(--dl-layout-space-twounits);
            display: flex;
          }
          .home-container14 {
            top: 100%;
            left: 0px;
            width: 100%;
            display: flex;
            position: absolute;
            align-items: center;
            animation-name: fadeInDownBig;
            animation-delay: 0s;
            justify-content: center;
            background-color: var(--dl-color-theme-neutral-light);
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .home-thq-link5-menu-list-elm {
            width: 100%;
            display: grid;
            padding: var(--dl-layout-space-oneandhalfunits);
            grid-gap: var(--dl-layout-space-halfunit);
            max-width: var(--dl-layout-size-maxwidth);
            grid-template-columns: 1fr 1fr 1fr 1fr;
          }
          .home-thq-menu-item-elm5 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            text-decoration: none;
          }
          .home-thq-page1-image-elm2 {
            width: 30px;
            height: 30px;
          }
          .home-thq-content-elm14 {
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-page1-elm2 {
            font-style: normal;
            font-weight: 600;
          }
          .home-thq-menu-item-elm6 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            text-decoration: none;
          }
          .home-thq-page2-image-elm2 {
            width: 30px;
            height: 30px;
          }
          .home-thq-content-elm15 {
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-page2-elm2 {
            font-style: normal;
            font-weight: 600;
          }
          .home-thq-menu-item-elm7 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            text-decoration: none;
          }
          .home-thq-page3-image-elm2 {
            width: 30px;
            height: 30px;
          }
          .home-thq-content-elm16 {
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-page3-elm2 {
            font-style: normal;
            font-weight: 600;
          }
          .home-thq-menu-item-elm8 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            text-decoration: none;
          }
          .home-thq-page4-image-elm2 {
            width: 30px;
            height: 30px;
          }
          .home-thq-content-elm17 {
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-page4-elm2 {
            font-style: normal;
            font-weight: 600;
          }
          .home-thq-hero-propulsion-elm {
            width: 100%;
            min-height: auto;
            padding: clamp(2rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem);
            background-size: cover;
            background-position: center 20%;
            background-image: linear-gradient(
                225deg,
                rgba(0, 0, 0, 0.6) 0%,
                rgba(0, 0, 0, 0.6) 0%
              ),
                url('/equipo-coheteria.png');
          }
          .home-image1 {
            width: 200px;
            display: flex;
            object-fit: cover;
            align-items: center;
            margin-left: auto;
            margin-right: auto;
            justify-content: center;
          }
          .home-thq-hero-propulsionsubtitle-elm {
            font-family: 'Montserrat';
          }
          .home-link10 {
            background: var(--propulsion-primary);
            text-decoration: none;
            background-color: #e42728;
          }
          .home-text13 {
            font-family: 'Montserrat';
          }
          .home-link11 {
            text-decoration: none;
          }
          .home-text14 {
            font-family: 'Montserrat';
          }
          .home-thq-hero-propulsionscroll-indicator-elm {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .home-thq-rd-section-elm {
            background: var(--dl-color-theme-neutral-light);
            padding-top: clamp(1.5rem, 3vw, 2rem);
            padding-bottom: clamp(2.5rem, 6vw, 5rem);
          }
          .home-section-heading {
            width: 100%;
            margin: 0 0 1.5rem;
            color: var(--propulsion-dark);
            font-family: 'Montserrat', sans-serif;
            font-size: clamp(1.5rem, 4vw, 3rem);
            font-weight: 800;
            line-height: 1.15;
            text-align: center;
            text-wrap: balance;
          }
          .home-thq-rd-section-elm .rd-section__bento {
            grid-template-rows: repeat(2, minmax(220px, auto));
            align-items: stretch;
          }
          .home-thq-rd-section-elm .rd-section__bento-item {
            height: 100%;
            min-height: 220px;
            padding: clamp(0.75rem, 1.5vw, 1.25rem);
            align-self: stretch;
            justify-content: flex-start;
          }
          .home-thq-rd-section-elm .rd-section__bento-item:not(.rd-section__bento-item--large) {
            background-color: #e42728;
            border-color: #e42728;
            color: #ffffff;
          }
          .home-thq-rd-section-elm .rd-section__bento-item:not(.rd-section__bento-item--large) h3,
          .home-thq-rd-section-elm .rd-section__bento-item:not(.rd-section__bento-item--large) p {
            color: #ffffff;
          }
          .home-thq-rd-section-elm .rd-section__bento-inner {
            width: 100%;
          }
          .home-thq-rd-section-elm .rd-section__bento-inner h3 {
            margin: 0 0 0.5rem;
          }
          .home-thq-rd-section-elm .rd-section__bento-inner p {
            margin: 0 0 0.5rem;
          }
          .home-thq-rd-section-elm .rd-section__bento-inner p:last-child {
            margin-bottom: 0;
          }
          .home-thq-rd-section-elm .home-container15 {
            width: 100%;
            flex-wrap: wrap;
            justify-content: center;
            gap: clamp(0.5rem, 1.5vw, 1rem);
            margin-top: 2rem;
          }
          .home-thq-rd-section-elm .home-image2,
          .home-thq-rd-section-elm .home-image3 {
            width: clamp(120px, 24vw, 200px);
            max-width: 100%;
            height: auto;
            margin: 0;
            object-fit: contain;
          }
          .home-thq-team-stats-elm.team-section {
            padding: clamp(0.75rem, 1.5vw, 1rem) clamp(1rem, 4vw, 2rem)
              clamp(1.25rem, 2.5vw, 2rem);
            background: #fff;
            color: var(--propulsion-dark);
          }
          .home-thq-team-stats-elm .team-section__stats {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: clamp(0.75rem, 2vw, 2rem);
            margin-bottom: 0;
          }
          .home-thq-team-stats-elm .team-section__stat {
            min-width: 0;
            padding: 0;
            border: 0;
            background: transparent;
            box-shadow: none;
          }
          .home-thq-team-stats-elm .team-section__stat-num {
            font-size: clamp(2rem, 5vw, 4rem);
            line-height: 1.1;
          }
          .home-thq-team-stats-elm .team-section__stat-label {
            font-size: clamp(0.75rem, 2vw, 0.875rem);
            letter-spacing: clamp(0.5px, 0.15vw, 2px);
            line-height: 1.35;
            overflow-wrap: anywhere;
          }
          .home-thq-rd-sectionbento-item-elm1 {
            background-color: #ffffff;
            color: var(--propulsion-dark);
          }
          .home-thq-rd-sectionbento-item-elm1 h3,
          .home-thq-rd-sectionbento-item-elm1 p {
            color: var(--propulsion-dark);
          }
          .home-text15 {
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .home-text16 {
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .home-text17 {
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .home-text18 {
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 700;
          }
          .home-container15 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: stretch;
          }
          .home-image2 {
            width: 200px;
            object-fit: cover;
          }
          .home-image3 {
            width: 200px;
            display: flex;
            align-self: center;
            object-fit: cover;
            margin-left: var(--dl-layout-space-twounits);
            justify-content: center;
          }
          .home-text19 {
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .home-text20 {
            text-align: justify;
            font-family: 'Montserrat';
          }
          .home-text21 {
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .home-text22 {
            text-align: justify;
            font-family: 'Montserrat';
          }
          .home-thq-pricing23-sobre-nosotros-elm {
            width: 100%;
            height: auto;
            display: flex;
            overflow: visible;
            position: relative;
            flex-shrink: 0;
            flex-direction: column;
            background-color: #ffffff;
          }
          .home-thq-header78-elm {
            gap: var(--dl-layout-space-threeunits);
            width: 100%;
            height: auto;
            display: block;
            overflow: hidden;
            position: relative;
            margin-top: var(--dl-layout-space-fiveunits);
            align-items: center;
            flex-shrink: 0;
            margin-left: 0px;
            flex-direction: column;
          }
          .home-thq-content-elm18 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            position: relative;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-row-container-elm1 {
            width: 100%;
          }
          .home-thq-placeholder-image-elm10 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm11 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm12 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm13 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm14 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm15 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm16 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm17 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm18 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm19 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm20 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm21 {
            width: 400px;
            height: 400px;
          }
          .home-thq-row-container-elm2 {
            width: 100%;
          }
          .home-thq-placeholder-image-elm22 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm23 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm24 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm25 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm26 {
            width: 400px;
            height: 400px;
            box-shadow: 5px 5px 10px 0px #d4d4d4;
          }
          .home-thq-placeholder-image-elm27 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm28 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm29 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm30 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm31 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm32 {
            width: 400px;
            height: 400px;
          }
          .home-thq-placeholder-image-elm33 {
            width: 400px;
            height: 400px;
          }
          .home-container17 {
            display: contents;
          }
          .home-thq-team8-elm {
            background-color: var(--dl-color-theme-neutral-light);
          }
          .home-thq-max-width-elm1 {
            gap: var(--dl-layout-space-fiveunits);
            display: flex;
            position: relative;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-section-title-elm {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            display: flex;
            max-width: 800px;
            align-self: center;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-thq-content-elm19 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: center;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .home-thq-text-elm10 {
            align-self: center;
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .home-thq-content-elm20 {
            gap: 96px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-content-elm21 {
            gap: var(--dl-layout-space-fourunits);
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .home-thq-row-elm1 {
            gap: 48px;
            display: flex;
            max-width: 1200px;
            align-self: center;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: center;
          }
          .home-thq-card-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-link12 {
            display: contents;
          }
          .home-thq-placeholder-image-elm34 {
            text-decoration: none;
          }
          .home-thq-content-elm22 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .home-thq-title-elm1 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .home-thq-text-elm11 {
            align-self: center;
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .home-thq-text-elm12 {
            display: flex;
            align-self: center;
            text-align: left;
            font-family: 'Montserrat';
            justify-content: center;
          }
          .home-thq-social-icons-elm1 {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
          }
          .home-thq-card-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-link13 {
            display: contents;
          }
          .home-thq-placeholder-image-elm35 {
            text-decoration: none;
          }
          .home-thq-content-elm23 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .home-thq-title-elm2 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .home-thq-text-elm13 {
            align-self: center;
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .home-thq-text-elm14 {
            align-self: center;
            font-family: 'Montserrat';
          }
          .home-thq-social-icons-elm2 {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
          }
          .home-thq-card-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-link14 {
            display: contents;
          }
          .home-thq-placeholder-image-elm36 {
            text-decoration: none;
          }
          .home-thq-content-elm24 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .home-thq-title-elm3 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .home-thq-text-elm15 {
            align-self: center;
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .home-thq-text-elm16 {
            align-self: center;
            font-family: 'Montserrat';
          }
          .home-thq-social-icons-elm3 {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
          }
          .home-thq-row-elm2 {
            gap: 48px;
            display: flex;
            flex-grow: 0;
            flex-wrap: wrap;
            max-width: 1200px;
            align-self: center;
            align-items: center;
            flex-shrink: 0;
            justify-content: center;
          }
          .home-thq-card-elm4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-self: center;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .home-link15 {
            display: contents;
          }
          .home-thq-placeholder-image-elm37 {
            width: auto;
            max-width: 368px;
            text-decoration: none;
          }
          .home-thq-content-elm25 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .home-thq-title-elm4 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .home-thq-text-elm17 {
            align-self: center;
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .home-thq-text-elm18 {
            align-self: center;
            font-family: 'Montserrat';
          }
          .home-thq-social-icons-elm4 {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
          }
          .home-thq-card-elm5 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-self: center;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .home-link16 {
            display: contents;
          }
          .home-thq-placeholder-image-elm38 {
            width: auto;
            max-width: 368px;
            text-decoration: none;
          }
          .home-thq-content-elm26 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .home-thq-title-elm5 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .home-thq-text-elm19 {
            align-self: center;
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .home-thq-text-elm20 {
            align-self: center;
            font-family: 'Montserrat';
          }
          .home-thq-social-icons-elm5 {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
          }
          .home-thq-card-elm6 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-thq-social-icons-elm6 {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
          }
          .home-thq-content-elm20 {
            gap: var(--dl-layout-space-fourunits);
          }
          .home-thq-content-elm21 {
            display: grid;
            grid-template-columns: repeat(6, minmax(0, 1fr));
            grid-auto-rows: 1fr;
            gap: clamp(16px, 2.5vw, 32px);
            align-items: stretch;
            box-sizing: border-box;
          }
          .department-card-link {
            gap: 12px;
            width: 100%;
            max-width: none;
            min-width: 0;
            grid-column: span 2;
            display: flex;
            box-sizing: border-box;
            padding: clamp(16px, 2vw, 24px) clamp(16px, 2vw, 24px) 12px;
            align-items: center;
            border: 1px solid rgba(228, 39, 40, 0.28);
            border-radius: 20px;
            background: #ffffff;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
            color: #e42728;
            flex-direction: column;
            text-align: center;
            text-decoration: none;
            transition:
              transform 180ms ease,
              border-color 180ms ease,
              box-shadow 180ms ease;
          }
          .department-card-link--bottom-left {
            grid-column: 2 / span 2;
          }
          .department-card-link--bottom-right {
            grid-column: 4 / span 2;
          }
          .department-card-link:hover {
            transform: translateY(-4px);
            border-color: #e42728;
            box-shadow: 0 14px 30px rgba(228, 39, 40, 0.14);
          }
          .department-card-link:focus-visible {
            outline: 3px solid #e42728;
            outline-offset: 4px;
          }
          .department-card-logo {
            display: block;
            width: clamp(80px, 9vw, 112px);
            max-width: 100%;
            height: auto;
            aspect-ratio: 1 / 1;
            border: 2px solid #e42728;
            border-radius: 50%;
            object-fit: cover;
          }
          .department-card-copy {
            gap: 4px;
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .department-card-title {
            margin: 0;
            color: #e42728;
            font-family: 'Montserrat';
            font-size: 1.1rem;
            font-weight: 800;
            line-height: 1.35;
          }
          .department-card-description {
            margin: 0;
            color: #4b5563;
            font-family: 'Montserrat';
            font-size: 0.95rem;
            line-height: 1.5;
          }
          .department-card-cta {
            gap: 6px;
            display: flex;
            align-items: center;
            color: #e42728;
            font-family: 'Montserrat';
            font-size: 0.9rem;
            font-weight: 700;
          }
          @media (prefers-reduced-motion: reduce) {
            .department-card-link {
              transition: none;
            }
            .department-card-link:hover {
              transform: none;
            }
          }
          .home-thq-container-patrocinadores-elm {
            gap: var(--dl-layout-space-threeunits);
            width: 100%;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            background-color: var(--dl-color-theme-neutral-light);
          }
          .home-thq-max-width-elm2 {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .home-text23 {
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .home-container18 {
            width: 100%;
            display: flex;
            overflow: hidden;
            gap: var(--dl-layout-space-unit);
            margin: 0 auto;
          }
          .home-container18 .thq-animated-group-horizontal {
            display: flex;
            min-width: 100%;
            flex-shrink: 0;
            animation: scroll-x 25s linear infinite;
          }
          .home-container18 img {
            width: clamp(110px, 14vw, 180px);
            height: clamp(64px, 9vw, 100px);
            flex-shrink: 0;
            padding: 8px;
            box-sizing: border-box;
            object-fit: contain;
            aspect-ratio: auto;
          }
          .home-container22 {
            display: contents;
          }
          .home-container23 {
            top: 0px;
            width: 100%;
            height: 100%;
            display: flex;
            position: fixed;
            max-width: auto;
            align-items: flex-start;
            margin-left: auto;
            margin-right: auto;
            flex-direction: column;
          }
          .home-thq-team-section-elm {
            width: 100%;
            background: var(--propulsion-text);
          }
          .home-text24 {
            fill: #e42728;
            color: #e42728;
          }
          .home-text25 {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .home-text26 {
            fill: #e42728;
            color: #e42728;
          }
          .home-text27 {
            color: #e42728;
            font-family: 'Montserrat';
          }
          .home-text28 {
            fill: #e42728;
            color: #e42728;
          }
          .home-text29 {
            color: #e42728;
            font-family: 'Montserrat';
          }
          .home-thq-container-pie-de-pagina-elm {
            width: auto;
            height: auto;
            display: flex;
            position: relative;
            flex-wrap: wrap;
            max-width: auto;
            align-items: center;
            padding-top: 5%;
            padding-left: 5%;
            padding-right: 5%;
            flex-direction: column;
            padding-bottom: 5%;
            justify-content: center;
          }
          .home-thq-max-width-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-content-elm27 {
            gap: var(--dl-layout-space-fourunits);
            width: 100%;
            height: auto;
            display: flex;
            padding: var(--dl-layout-space-twounits);
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            border-color: #e42728;
            border-width: 1px;
            border-radius: var(--dl-layout-radius-radius4);
            margin-bottom: var(--dl-layout-space-twounits);
            flex-direction: row;
            justify-content: flex-start;
          }
          .home-container24 {
            flex: 0 0 auto;
            width: 500px;
            height: auto;
            display: flex;
            flex-direction: column;
          }
          .home-thq-image1-elm2 {
            width: 100%;
            height: 100%;
            display: flex;
            flex-wrap: wrap;
          }
          .home-thq-links-elm2 {
            gap: var(--dl-layout-space-twounits);
            width: auto;
            display: flex;
            flex-grow: 1;
            align-self: center;
            align-items: flex-start;
            justify-content: flex-start;
          }
          .home-container25 {
            gap: var(--dl-layout-space-unit);
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-column1-elm1 {
            gap: var(--dl-layout-space-unit);
            width: auto;
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            max-width: 300px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-thq-column1-title-elm1 {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .home-thq-footer-links-elm1 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-link1-elm2 {
            font-family: 'Montserrat';
          }
          .home-thq-column1-elm2 {
            gap: var(--dl-layout-space-unit);
            width: auto;
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            max-width: 300px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-thq-column1-title-elm2 {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .home-thq-footer-links-elm2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-link1-elm3 {
            font-family: 'Montserrat';
          }
          .home-thq-column2-elm {
            gap: var(--dl-layout-space-unit);
            width: auto;
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            max-width: 300px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-thq-column2-title-elm {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .home-thq-footer-links-elm3 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-link6-elm {
            text-align: justify;
            font-family: 'Montserrat';
          }
          .home-thq-column3-elm {
            gap: var(--dl-layout-space-unit);
            width: auto;
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            max-width: 300px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-thq-social-link1-title-elm {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .home-thq-social-links-elm {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-link-elm1 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .home-link19 {
            display: contents;
          }
          .home-icon22 {
            text-decoration: none;
          }
          .home-thq-social-link2-elm {
            font-family: 'Montserrat';
          }
          .home-thq-link-elm2 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .home-link20 {
            display: contents;
          }
          .home-icon24 {
            text-decoration: none;
          }
          .home-thq-social-link4-elm {
            font-family: 'Montserrat';
          }
          .home-thq-credits-elm {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-row-elm3 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: space-between;
          }
          .home-thq-footer-links-elm4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: flex-start;
          }
          @media (max-width: 1600px) {
            .home-text10 {
              width: 100%;
              font-size: 28px;
              font-style: normal;
              text-align: left;
              font-family: Montserrat;
              font-weight: 800;
              text-transform: uppercase;
            }
            .home-thq-pricing23-sobre-nosotros-elm {
              height: auto;
              opacity: 1;
              background-size: cover;
              background-image: 25b97c62-abdf-45fa-b2fa-02644d18bc03;
            }
            .home-thq-header78-elm {
              margin-left: 0px;
              margin-bottom: var(--dl-layout-space-fiveunits);
            }
            .home-thq-container-pie-de-pagina-elm {
              flex-wrap: wrap;
            }
            .home-thq-content-elm27 {
              width: 100%;
            }
          }
          @media (max-width: 1200px) {
            .home-thq-content-elm27 {
              width: 100%;
              flex-wrap: wrap;
              flex-direction: column;
            }
            .home-thq-image1-elm2 {
              width: auto;
              height: auto;
            }
          }
          @media (max-width: 991px) {
            .home-thq-rd-section-elm .rd-section__bento {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              grid-template-rows: auto;
            }
            .home-thq-rd-section-elm .rd-section__bento-item--large {
              grid-column: span 2;
              grid-row: auto;
            }
            .home-text10 {
              font-size: 22px;
            }
            .home-thq-burger-menu-elm {
              display: flex;
            }
            .home-thq-pricing23-sobre-nosotros-elm {
              height: auto;
            }
            .home-thq-row-elm1 {
              align-items: center;
              flex-direction: row;
            }
            .home-thq-row-elm2 {
              align-items: center;
              flex-direction: row;
            }
          }
          @media (max-width: 767px) {
            .home-thq-rd-section-elm .rd-section__bento {
              grid-template-columns: minmax(0, 1fr);
              grid-template-rows: auto;
            }
            .home-thq-rd-section-elm .rd-section__bento-item--large {
              grid-column: span 1;
            }
            .home-thq-team-stats-elm.team-section {
              padding: 0.75rem 1rem 1.25rem;
            }
            .home-thq-team-stats-elm .team-section__stats {
              grid-template-columns: minmax(0, 1fr);
              gap: 0.75rem;
            }
            .home-thq-team-stats-elm .team-section__stat-num {
              font-size: clamp(1.75rem, 8vw, 2.5rem);
            }
            .home-thq-content-elm21 {
              grid-template-columns: minmax(0, 1fr);
              grid-auto-rows: 1fr;
            }
            .department-card-link {
              grid-column: auto;
            }
            .department-card-link--bottom-left,
            .department-card-link--bottom-right {
              grid-column: auto;
            }
            .home-thq-navbar-interactive-elm {
              padding-left: var(--dl-layout-space-twounits);
              padding-right: var(--dl-layout-space-twounits);
            }
            .home-thq-burger-menu-elm {
              align-items: center;
              justify-content: center;
            }
            .home-thq-mobile-menu-elm {
              padding-top: var(--dl-layout-space-oneandhalfunits);
              padding-bottom: var(--dl-layout-space-oneandhalfunits);
            }
            .home-container13 {
              grid-gap: 0;
            }
            .home-thq-link5-menu-list-elm {
              display: none;
            }
            .home-thq-content-elm18 {
              width: 100%;
            }
            .home-thq-row-elm1 {
              flex-direction: column;
            }
            .home-thq-placeholder-image-elm36 {
              width: 100%;
              align-self: center;
            }
            .home-thq-row-elm2 {
              flex-direction: column;
            }
            .home-thq-container-patrocinadores-elm {
              gap: var(--dl-layout-space-twounits);
            }
            .home-thq-max-width-elm2 {
              gap: var(--dl-layout-space-twounits);
            }
            .home-thq-content-elm27 {
              align-items: flex-start;
              flex-direction: column;
            }
            .home-thq-links-elm2 {
              width: 100%;
              align-items: flex-start;
              flex-direction: column;
              justify-content: center;
            }
            .home-thq-column1-elm1 {
              align-items: center;
            }
            .home-thq-column1-title-elm1 {
              align-self: flex-start;
              text-align: center;
            }
            .home-thq-footer-links-elm1 {
              align-self: center;
            }
            .home-thq-column1-elm2 {
              align-items: center;
            }
            .home-thq-column1-title-elm2 {
              align-self: flex-start;
              text-align: center;
            }
            .home-thq-footer-links-elm2 {
              align-self: center;
            }
            .home-thq-column2-elm {
              align-items: center;
            }
            .home-thq-column2-title-elm {
              align-self: flex-start;
              text-align: center;
            }
            .home-thq-footer-links-elm3 {
              align-self: center;
            }
            .home-thq-column3-elm {
              align-items: center;
            }
            .home-thq-social-link1-title-elm {
              align-self: flex-start;
              text-align: center;
            }
            .home-thq-social-links-elm {
              align-self: center;
            }
            .home-thq-row-elm3 {
              flex-direction: column;
            }
          }
          @media (max-width: 479px) {
            .home-thq-navbar-interactive-elm {
              padding: var(--dl-layout-space-unit);
            }
            .home-thq-image1-elm1 {
              width: var(--dl-layout-size-small);
              height: var(--dl-layout-size-small);
            }
            .home-thq-mobile-menu-elm {
              padding: var(--dl-layout-space-unit);
            }
            .home-image2 {
              width: auto;
              max-width: var(--dl-layout-size-large);
            }
            .home-image3 {
              width: auto;
              max-width: var(--dl-layout-size-large);
            }
            .home-thq-placeholder-image-elm34 {
              height: 450px;
            }
            .home-thq-placeholder-image-elm35 {
              height: 450px;
            }
            .home-thq-placeholder-image-elm36 {
              height: 450px;
            }
            .home-thq-placeholder-image-elm37 {
              height: 450px;
              max-width: 368px;
            }
            .home-thq-placeholder-image-elm38 {
              height: 450px;
            }
            .home-image4 {
              width: auto;
              max-width: var(--dl-layout-size-large);
            }
            .home-thq-container-pie-de-pagina-elm {
              max-width: 500px;
            }
            .home-thq-max-width-elm3 {
              width: 478px;
              height: 816px;
              max-width: 100%;
            }
            .home-thq-content-elm27 {
              max-width: auto;
              max-height: auto;
              align-items: center;
              padding-top: 0px;
              padding-left: 0px;
              padding-right: 0px;
              flex-direction: column;
              padding-bottom: 0px;
              justify-content: center;
            }
            .home-thq-image1-elm2 {
              width: 466px;
              height: 247px;
              align-self: flex-start;
              justify-content: flex-start;
            }
            .home-thq-links-elm2 {
              flex-direction: column;
            }
            .home-thq-column1-elm1 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .home-thq-footer-links-elm1 {
              align-items: center;
              justify-content: center;
            }
            .home-thq-column1-elm2 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .home-thq-footer-links-elm2 {
              align-items: center;
              justify-content: center;
            }
            .home-thq-column2-elm {
              width: 100%;
              max-width: 100%;
              align-self: flex-start;
              align-items: flex-start;
              justify-content: center;
            }
            .home-thq-footer-links-elm3 {
              align-items: center;
              justify-content: center;
            }
            .home-thq-link6-elm {
              display: flex;
              max-width: 400px;
              align-self: flex-start;
              justify-content: flex-start;
            }
            .home-thq-column3-elm {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .home-thq-social-links-elm {
              align-items: center;
              justify-content: center;
            }
            .home-thq-credits-elm {
              gap: 0;
            }
            .home-thq-row-elm3 {
              gap: var(--dl-layout-space-oneandhalfunits);
              align-items: center;
              justify-content: center;
            }
            .home-thq-footer-links-elm4 {
              align-items: center;
              flex-direction: column;
              justify-content: center;
            }
          }
        `}
      </style>
    </>
  )
}

export default Home

export async function getStaticProps(context) {
  const messages = (await import('/locales/' + context.locale + '.json'))
    .default
  return {
    props: {
      messages,
      ...context,
    },
  }
}
