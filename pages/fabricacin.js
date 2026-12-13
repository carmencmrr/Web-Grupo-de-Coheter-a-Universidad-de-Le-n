import React from 'react'
import Link from 'next/link'
import Head from 'next/head'

import { useTranslations } from 'next-intl'

const Fabricacin = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="fabricacin-container1">
        <Head>
          <title>Fabricacin - Grupo Cohetería Universidad de León</title>
          <meta
            property="og:title"
            content="Fabricacin - Grupo Cohetería Universidad de León"
          />
          <meta property="og:type" content="website" />
          <meta
            name="twitter:title"
            content="Fabricacin - Grupo Cohetería Universidad de León"
          />
          <link
            rel="canonical"
            href="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/fabricacin"
          />
          <meta
            property="og:url"
            content="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/fabricacin"
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html:
                '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app"},{"@type":"ListItem","position":2,"name":"Fabricacin","item":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app/fabricacin"}]}',
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                '@id':
                  'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/fabricacin#webpage',
                url: 'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/fabricacin',
                name: 'Fabricacin - Grupo Cohetería Universidad de León',
                isPartOf: {
                  '@id':
                    'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/#website',
                },
              }).replace(/</g, '\\u003c'),
            }}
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
        </Head>
        <div id="tq-main" className="fabricacin-thq-header13-elm">
          <div className="fabricacin-thq-content-elm1 thq-section-padding">
            <div className="fabricacin-thq-max-width-elm1 thq-section-max-width">
              <div className="fabricacin-thq-column-elm1">
                <h1 className="fabricacin-thq-text-elm1 thq-heading-1">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_r7cmaZ'),
                    }}
                  ></span>
                </h1>
                <p className="fabricacin-thq-text-elm2 thq-body-large">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_h6_8Hz'),
                    }}
                  ></span>
                </p>
                <div className="fabricacin-thq-actions-elm"></div>
              </div>
              <div className="fabricacin-intro-image">
                <img
                  loading="eager"
                  decoding="async"
                  alt="Equipo del área de Fabricación del Grupo de Cohetería"
                  src="/fabricacion-equipo.jpg"
                  className="fabricacin-intro-photo"
                />
              </div>
            </div>
          </div>
          <img
            loading="lazy"
            decoding="async"
            alt="Collage del trabajo de fabricación del equipo"
            src="/external/pastedimage-9bpm-800w.png"
            className="fabricacin-thq-pasted-image-elm"
          />
          <video
            src="/fotos ya usadas/whatsapp%20video%202025-04-12%20at%2011.20.30%20(1)%20(1).mp4"
            loop
            muted
            autoPlay
            playsInline
            controls
            preload="metadata"
            className="fabricacin-video"
          ></video>
        </div>
        <Link href="/">
          <a
            data-thq-link-box="true"
            className="fabricacin-link1 hero-propulsion__btn hero-propulsion__btn--secondary"
          >
            <span className="fabricacin-text">
              <span
                dangerouslySetInnerHTML={{
                  __html: translate.raw('text_yIVpm9'),
                }}
              ></span>
            </span>
          </a>
        </Link>
      </div>
      <style jsx>
        {`
          .fabricacin-container1 {
            width: 100%;
            display: flex;
            min-height: 100vh;
            align-items: center;
            flex-direction: column;
          }
          .fabricacin-thq-header13-elm {
            width: 100%;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .fabricacin-video {
            display: block;
            width: 100%;
            height: clamp(200px, 56.25vw, 875px);
            max-height: 80vh;
            object-fit: cover;
            margin-bottom: var(--dl-layout-space-threeunits);
          }
          .fabricacin-thq-content-elm1 {
            width: 100%;
            display: flex;
            justify-content: center;
          }
          .fabricacin-thq-max-width-elm1 {
            width: 100%;
            display: flex;
            align-self: center;
            align-items: center;
            gap: var(--dl-layout-space-twounits);
            flex-direction: row;
          }
          .fabricacin-thq-column-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1 1 50%;
            min-width: 0;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .fabricacin-thq-text-elm1 {
            font-family: 'Montserrat';
          }
          .fabricacin-intro-image {
            flex: 1 1 50%;
            min-width: 0;
            display: flex;
            justify-content: center;
          }
          .fabricacin-intro-photo {
            display: block;
            width: 100%;
            max-width: 560px;
            height: auto;
            object-fit: contain;
            border-radius: 12px;
          }
          .fabricacin-thq-text-elm2 {
            text-align: justify;
            font-family: 'Montserrat';
          }
          .fabricacin-thq-text-elm3 {
            text-align: justify;
            font-family: 'Montserrat';
          }
          .fabricacin-thq-text-elm4 {
            text-align: justify;
            font-family: 'Montserrat';
          }
          .fabricacin-thq-actions-elm {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
          }
          .fabricacin-thq-pasted-image-elm {
            display: block;
            width: 100%;
            max-width: 800px;
            height: auto;
            object-fit: contain;
            margin: var(--dl-layout-space-threeunits) auto;
          }
          .fabricacin-link1 {
            background: var(--dl-color-theme-neutral-dark);
            margin-bottom: var(--dl-layout-space-twounits);
            text-decoration: none;
          }
          .fabricacin-text {
            font-family: 'Montserrat';
          }
          .fabricacin-thq-container-pie-de-pagina-elm {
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
          .fabricacin-thq-max-width-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
            flex-direction: column;
          }
          .fabricacin-thq-content-elm2 {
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
          .fabricacin-container2 {
            flex: 0 0 auto;
            width: 500px;
            height: auto;
            display: flex;
            flex-direction: column;
          }
          .fabricacin-thq-image1-elm {
            width: 100%;
            height: 100%;
            display: flex;
            flex-wrap: wrap;
          }
          .fabricacin-thq-links-elm {
            gap: var(--dl-layout-space-twounits);
            width: auto;
            display: flex;
            flex-grow: 1;
            align-self: center;
            align-items: flex-start;
            justify-content: flex-start;
          }
          .fabricacin-container3 {
            gap: var(--dl-layout-space-unit);
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .fabricacin-thq-column1-elm1 {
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
          .fabricacin-thq-column1-title-elm1 {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .fabricacin-thq-footer-links-elm1 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .fabricacin-thq-link1-elm1 {
            font-family: 'Montserrat';
          }
          .fabricacin-thq-column1-elm2 {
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
          .fabricacin-thq-column1-title-elm2 {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .fabricacin-thq-footer-links-elm2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .fabricacin-thq-link1-elm2 {
            font-family: 'Montserrat';
          }
          .fabricacin-thq-column2-elm {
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
          .fabricacin-thq-column2-title-elm {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .fabricacin-thq-footer-links-elm3 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .fabricacin-thq-link6-elm {
            font-family: 'Montserrat';
          }
          .fabricacin-thq-column3-elm {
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
          .fabricacin-thq-social-link1-title-elm {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .fabricacin-thq-social-links-elm {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .fabricacin-thq-link-elm1 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .fabricacin-link2 {
            display: contents;
          }
          .fabricacin-icon1 {
            text-decoration: none;
          }
          .fabricacin-thq-social-link2-elm {
            font-family: 'Montserrat';
          }
          .fabricacin-thq-link-elm2 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .fabricacin-link3 {
            display: contents;
          }
          .fabricacin-icon3 {
            text-decoration: none;
          }
          .fabricacin-thq-social-link4-elm {
            font-family: 'Montserrat';
          }
          .fabricacin-thq-credits-elm {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .fabricacin-thq-row-elm {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: space-between;
          }
          .fabricacin-thq-footer-links-elm4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: flex-start;
          }
          @media (max-width: 1600px) {
            .fabricacin-thq-container-pie-de-pagina-elm {
              flex-wrap: wrap;
            }
            .fabricacin-thq-content-elm2 {
              width: 100%;
            }
          }
          @media (max-width: 1200px) {
            .fabricacin-thq-content-elm2 {
              width: 100%;
              flex-wrap: wrap;
              flex-direction: column;
            }
            .fabricacin-thq-image1-elm {
              width: auto;
              height: auto;
            }
          }
          @media (max-width: 991px) {
            .fabricacin-thq-max-width-elm1 {
              align-items: stretch;
              flex-direction: column;
            }
            .fabricacin-thq-column-elm1,
            .fabricacin-intro-image {
              width: 100%;
              flex-basis: auto;
            }
            .fabricacin-intro-photo {
              margin: 0 auto;
            }
          }
          @media (max-width: 767px) {
            .fabricacin-thq-pasted-image-elm {
              max-width: min(100%, 800px);
            }
            .fabricacin-thq-text-elm1 {
              text-align: center;
            }
            .fabricacin-thq-text-elm2 {
              text-align: center;
            }
            .fabricacin-thq-text-elm3 {
              text-align: center;
            }
            .fabricacin-thq-text-elm4 {
              text-align: center;
            }
            .fabricacin-thq-actions-elm {
              width: 100%;
              justify-content: center;
            }
            .fabricacin-thq-content-elm2 {
              align-items: flex-start;
              flex-direction: column;
            }
            .fabricacin-thq-links-elm {
              width: 100%;
              align-items: flex-start;
              flex-direction: column;
              justify-content: center;
            }
            .fabricacin-thq-column1-elm1 {
              align-items: center;
            }
            .fabricacin-thq-column1-title-elm1 {
              align-self: flex-start;
              text-align: center;
            }
            .fabricacin-thq-footer-links-elm1 {
              align-self: center;
            }
            .fabricacin-thq-column1-elm2 {
              align-items: center;
            }
            .fabricacin-thq-column1-title-elm2 {
              align-self: flex-start;
              text-align: center;
            }
            .fabricacin-thq-footer-links-elm2 {
              align-self: center;
            }
            .fabricacin-thq-column2-elm {
              align-items: center;
            }
            .fabricacin-thq-column2-title-elm {
              align-self: flex-start;
              text-align: center;
            }
            .fabricacin-thq-footer-links-elm3 {
              align-self: center;
            }
            .fabricacin-thq-column3-elm {
              align-items: center;
            }
            .fabricacin-thq-social-link1-title-elm {
              align-self: flex-start;
              text-align: center;
            }
            .fabricacin-thq-social-links-elm {
              align-self: center;
            }
            .fabricacin-thq-row-elm {
              flex-direction: column;
            }
          }
          @media (max-width: 479px) {
            .fabricacin-thq-pasted-image-elm {
              max-width: min(100%, 450px);
            }
            .fabricacin-thq-actions-elm {
              flex-direction: column;
            }
            .fabricacin-thq-container-pie-de-pagina-elm {
              max-width: 500px;
            }
            .fabricacin-thq-max-width-elm2 {
              width: 478px;
              height: 816px;
              max-width: 100%;
            }
            .fabricacin-thq-content-elm2 {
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
            .fabricacin-thq-image1-elm {
              width: 466px;
              height: 247px;
              align-self: flex-start;
              justify-content: flex-start;
            }
            .fabricacin-thq-links-elm {
              flex-direction: column;
            }
            .fabricacin-thq-column1-elm1 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .fabricacin-thq-footer-links-elm1 {
              align-items: center;
              justify-content: center;
            }
            .fabricacin-thq-column1-elm2 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .fabricacin-thq-footer-links-elm2 {
              align-items: center;
              justify-content: center;
            }
            .fabricacin-thq-column2-elm {
              width: 100%;
              max-width: 100%;
              align-self: flex-start;
              align-items: flex-start;
              justify-content: center;
            }
            .fabricacin-thq-footer-links-elm3 {
              align-items: center;
              justify-content: center;
            }
            .fabricacin-thq-link6-elm {
              display: flex;
              max-width: 400px;
              align-self: flex-start;
              justify-content: flex-start;
            }
            .fabricacin-thq-column3-elm {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .fabricacin-thq-social-links-elm {
              align-items: center;
              justify-content: center;
            }
            .fabricacin-thq-credits-elm {
              gap: 0;
            }
            .fabricacin-thq-row-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
              align-items: center;
              justify-content: center;
            }
            .fabricacin-thq-footer-links-elm4 {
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

export default Fabricacin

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
