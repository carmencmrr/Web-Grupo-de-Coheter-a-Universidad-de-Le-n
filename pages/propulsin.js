import React from 'react'
import Link from 'next/link'
import Head from 'next/head'

import { useTranslations } from 'next-intl'

const Propulsin = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="propulsin-container1">
        <Head>
          <title>Propulsin - Grupo Cohetería Universidad de León</title>
          <meta
            property="og:title"
            content="Propulsin - Grupo Cohetería Universidad de León"
          />
          <meta property="og:type" content="website" />
          <meta
            name="twitter:title"
            content="Propulsin - Grupo Cohetería Universidad de León"
          />
          <link
            rel="canonical"
            href="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/propulsin"
          />
          <meta
            property="og:url"
            content="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/propulsin"
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html:
                '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app"},{"@type":"ListItem","position":2,"name":"Propulsin","item":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app/propulsin"}]}',
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                '@id':
                  'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/propulsin#webpage',
                url: 'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/propulsin',
                name: 'Propulsin - Grupo Cohetería Universidad de León',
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
        <div className="propulsin-video-hero">
          <video
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="auto"
            aria-label="Vídeo de Propulsión"
          >
            <source src="/propulsin-hero.mp4" type="video/mp4" />
          </video>
        </div>
        <div id="tq-main" className="propulsin-thq-header77-elm">
          <div className="propulsin-thq-max-width-elm1 thq-section-max-width">
            <div className="propulsin-thq-column-elm thq-section-padding">
              <div className="propulsin-thq-content-elm1">
                <h1 className="propulsin-thq-text-elm1 thq-heading-1">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_IvNbSB'),
                    }}
                  ></span>
                </h1>
                <p className="propulsin-thq-text-elm2 thq-body-large">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_2wsp6b'),
                    }}
                  ></span>
                </p>
              </div>
            </div>
            <div className="propulsin-thq-content-elm2">
              <img
                loading="lazy"
                decoding="async"
                alt="Equipo del Grupo de Cohetería de la Universidad de León"
                src="/propulsin-team.jpg"
                className="propulsin-team-image"
              />
            </div>
          </div>
        </div>
        <Link href="/">
          <a
            data-thq-link-box="true"
            className="propulsin-link1 hero-propulsion__btn hero-propulsion__btn--secondary"
          >
            <span className="propulsin-text">
              <span
                dangerouslySetInnerHTML={{
                  __html: translate.raw('text_Qwt3K2'),
                }}
              ></span>
            </span>
          </a>
        </Link>
      </div>
      <style jsx>
        {`
          .propulsin-container1 {
            width: 100%;
            display: flex;
            min-height: 100vh;
            align-items: center;
            flex-direction: column;
          }
          .propulsin-video-hero {
            position: relative;
            box-sizing: border-box;
            width: calc(100% - clamp(24px, 8vw, 96px));
            max-width: 1100px;
            height: auto;
            min-height: 0;
            flex-shrink: 1;
            margin: clamp(1rem, 3vw, 2rem) auto clamp(1.5rem, 4vw, 3rem);
            padding: clamp(5px, 1vw, 10px);
            border-radius: 8px;
            background: #ffffff;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
          }
          .propulsin-video-hero video {
            position: relative;
            display: block;
            width: 100%;
            max-width: 100%;
            height: auto;
            max-height: min(70vh, 720px);
            max-height: min(70svh, 720px);
            object-fit: contain;
            object-position: center;
            margin: 0 auto;
          }
          .propulsin-video-hero video:fullscreen,
          .propulsin-video-hero video:-webkit-full-screen {
            width: 100%;
            height: 100%;
            max-width: none;
            max-height: none;
            object-fit: contain;
            background: #000;
          }
          .propulsin-thq-header77-elm {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            height: auto;
            display: flex;
            overflow: hidden;
            position: relative;
            align-items: center;
            flex-shrink: 0;
            flex-direction: row;
            justify-content: center;
          }
          .propulsin-thq-max-width-elm1 {
            display: flex;
            align-items: center;
            flex-direction: row;
          }
          .propulsin-thq-column-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 40%;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
            justify-content: center;
          }
          .propulsin-thq-content-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsin-thq-text-elm1 {
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .propulsin-thq-text-elm2 {
            text-align: justify;
            font-family: 'Montserrat';
          }
          .propulsin-thq-content-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 60%;
            height: auto;
            display: flex;
            overflow: visible;
            position: relative;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .propulsin-team-image {
            display: block;
            width: 100%;
            max-width: 760px;
            height: auto;
            object-fit: cover;
            border-radius: 12px;
          }
          .propulsin-link1 {
            background: var(--dl-color-theme-neutral-dark);
            margin-top: clamp(2rem, 5vw, 4rem);
            text-decoration: none;
          }
          .propulsin-text {
            font-family: 'Montserrat';
          }
          .propulsin-thq-container-pie-de-pagina-elm {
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
          .propulsin-thq-max-width-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsin-thq-content-elm3 {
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
          .propulsin-container2 {
            flex: 0 0 auto;
            width: 500px;
            height: auto;
            display: flex;
            flex-direction: column;
          }
          .propulsin-thq-image1-elm {
            width: 100%;
            height: 100%;
            display: flex;
            flex-wrap: wrap;
          }
          .propulsin-thq-links-elm {
            gap: var(--dl-layout-space-twounits);
            width: auto;
            display: flex;
            flex-grow: 1;
            align-self: center;
            align-items: flex-start;
            justify-content: flex-start;
          }
          .propulsin-container3 {
            gap: var(--dl-layout-space-unit);
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsin-thq-column1-elm1 {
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
          .propulsin-thq-column1-title-elm1 {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .propulsin-thq-footer-links-elm1 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsin-thq-link1-elm1 {
            font-family: 'Montserrat';
          }
          .propulsin-thq-column1-elm2 {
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
          .propulsin-thq-column1-title-elm2 {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .propulsin-thq-footer-links-elm2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsin-thq-link1-elm2 {
            font-family: 'Montserrat';
          }
          .propulsin-thq-column2-elm {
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
          .propulsin-thq-column2-title-elm {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .propulsin-thq-footer-links-elm3 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsin-thq-link6-elm {
            font-family: 'Montserrat';
          }
          .propulsin-thq-column3-elm {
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
          .propulsin-thq-social-link1-title-elm {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .propulsin-thq-social-links-elm {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsin-thq-link-elm1 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .propulsin-link2 {
            display: contents;
          }
          .propulsin-icon1 {
            text-decoration: none;
          }
          .propulsin-thq-social-link2-elm {
            font-family: 'Montserrat';
          }
          .propulsin-thq-link-elm2 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .propulsin-link3 {
            display: contents;
          }
          .propulsin-icon3 {
            text-decoration: none;
          }
          .propulsin-thq-social-link4-elm {
            font-family: 'Montserrat';
          }
          .propulsin-thq-credits-elm {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsin-thq-row-elm3 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: space-between;
          }
          .propulsin-thq-footer-links-elm4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: flex-start;
          }
          @media (max-width: 1600px) {
            .propulsin-thq-text-elm2 {
              font-family: Montserrat;
            }
            .propulsin-thq-container-pie-de-pagina-elm {
              flex-wrap: wrap;
            }
            .propulsin-thq-content-elm3 {
              width: 100%;
            }
          }
          @media (max-width: 1200px) {
            .propulsin-thq-content-elm3 {
              width: 100%;
              flex-wrap: wrap;
              flex-direction: column;
            }
            .propulsin-thq-image1-elm {
              width: auto;
              height: auto;
            }
          }
          @media (max-width: 991px) {
            .propulsin-thq-header77-elm {
              flex-direction: column;
            }
            .propulsin-thq-max-width-elm1 {
              flex-direction: column;
            }
            .propulsin-thq-column-elm {
              width: 100%;
            }
            .propulsin-thq-content-elm2 {
              width: 100%;
            }
          }
          @media (max-width: 767px) {
            .propulsin-thq-text-elm1 {
              text-align: center;
            }
            .propulsin-thq-text-elm2 {
              text-align: center;
            }
            .propulsin-thq-content-elm2 {
              padding: var(--dl-layout-space-threeunits);
            }
            .propulsin-thq-content-elm3 {
              align-items: flex-start;
              flex-direction: column;
            }
            .propulsin-thq-links-elm {
              width: 100%;
              align-items: flex-start;
              flex-direction: column;
              justify-content: center;
            }
            .propulsin-thq-column1-elm1 {
              align-items: center;
            }
            .propulsin-thq-column1-title-elm1 {
              align-self: flex-start;
              text-align: center;
            }
            .propulsin-thq-footer-links-elm1 {
              align-self: center;
            }
            .propulsin-thq-column1-elm2 {
              align-items: center;
            }
            .propulsin-thq-column1-title-elm2 {
              align-self: flex-start;
              text-align: center;
            }
            .propulsin-thq-footer-links-elm2 {
              align-self: center;
            }
            .propulsin-thq-column2-elm {
              align-items: center;
            }
            .propulsin-thq-column2-title-elm {
              align-self: flex-start;
              text-align: center;
            }
            .propulsin-thq-footer-links-elm3 {
              align-self: center;
            }
            .propulsin-thq-column3-elm {
              align-items: center;
            }
            .propulsin-thq-social-link1-title-elm {
              align-self: flex-start;
              text-align: center;
            }
            .propulsin-thq-social-links-elm {
              align-self: center;
            }
            .propulsin-thq-row-elm3 {
              flex-direction: column;
            }
          }
          @media (max-width: 479px) {
            .propulsin-thq-column-elm {
              padding: var(--dl-layout-space-oneandhalfunits);
            }
            .propulsin-thq-content-elm2 {
              padding-top: var(--dl-layout-space-oneandhalfunits);
              padding-left: var(--dl-layout-space-oneandhalfunits);
              padding-right: var(--dl-layout-space-oneandhalfunits);
              padding-bottom: var(--dl-layout-space-oneandhalfunits);
            }
            .propulsin-thq-container-pie-de-pagina-elm {
              max-width: 500px;
            }
            .propulsin-thq-max-width-elm2 {
              width: 478px;
              height: 816px;
              max-width: 100%;
            }
            .propulsin-thq-content-elm3 {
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
            .propulsin-thq-image1-elm {
              width: 466px;
              height: 247px;
              align-self: flex-start;
              justify-content: flex-start;
            }
            .propulsin-thq-links-elm {
              flex-direction: column;
            }
            .propulsin-thq-column1-elm1 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .propulsin-thq-footer-links-elm1 {
              align-items: center;
              justify-content: center;
            }
            .propulsin-thq-column1-elm2 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .propulsin-thq-footer-links-elm2 {
              align-items: center;
              justify-content: center;
            }
            .propulsin-thq-column2-elm {
              width: 100%;
              max-width: 100%;
              align-self: flex-start;
              align-items: flex-start;
              justify-content: center;
            }
            .propulsin-thq-footer-links-elm3 {
              align-items: center;
              justify-content: center;
            }
            .propulsin-thq-link6-elm {
              display: flex;
              max-width: 400px;
              align-self: flex-start;
              justify-content: flex-start;
            }
            .propulsin-thq-column3-elm {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .propulsin-thq-social-links-elm {
              align-items: center;
              justify-content: center;
            }
            .propulsin-thq-credits-elm {
              gap: 0;
            }
            .propulsin-thq-row-elm3 {
              gap: var(--dl-layout-space-oneandhalfunits);
              align-items: center;
              justify-content: center;
            }
            .propulsin-thq-footer-links-elm4 {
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

export default Propulsin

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
