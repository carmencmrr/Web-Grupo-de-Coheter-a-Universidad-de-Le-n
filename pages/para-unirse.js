import React from 'react'
import Link from 'next/link'
import Head from 'next/head'

import { useTranslations } from 'next-intl'

const ParaUnirse = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="para-unirse-container1">
        <Head>
          <title>Para-unirse - Grupo Cohetería Universidad de León</title>
          <meta
            property="og:title"
            content="Para-unirse - Grupo Cohetería Universidad de León"
          />
          <meta property="og:type" content="website" />
          <meta
            name="twitter:title"
            content="Para-unirse - Grupo Cohetería Universidad de León"
          />
          <link
            rel="canonical"
            href="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/para-unirse"
          />
          <meta
            property="og:url"
            content="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/para-unirse"
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html:
                '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app"},{"@type":"ListItem","position":2,"name":"Para-unirse","item":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app/para-unirse"}]}',
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                '@id':
                  'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/para-unirse#webpage',
                url: 'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/para-unirse',
                name: 'Para-unirse - Grupo Cohetería Universidad de León',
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
        <div
          id="tq-main"
          className="para-unirse-container2 thq-section-padding"
        >
          <div className="para-unirse-thq-max-width-elm1 thq-section-max-width">
            <div className="para-unirse-thq-section-title-elm">
              <div className="para-unirse-thq-content-elm1">
                <h2 className="thq-heading-2">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_5LQCG1'),
                    }}
                  ></span>
                </h2>
                <p className="para-unirse-thq-text-elm2 thq-body-large">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_hmkfXX'),
                    }}
                  ></span>
                </p>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=grupodecoheteriaule@gmail.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  data-thq-link-box="true"
                  className="para-unirse-thq-hero-propulsionbtn-elm1 hero-propulsion__btn hero-propulsion__btn--secondary"
                >
                  <span className="para-unirse-text1">
                    Mandar correo electrónico
                  </span>
                </a>
              </div>
            </div>
            <div className="para-unirse-thq-content-elm2 thq-flex-row">
              <div className="para-unirse-thq-content-elm3">
                <div className="para-unirse-thq-content-elm4">
                  <div className="para-unirse-thq-contact-info-elm"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Link href="/">
          <a
            data-thq-link-box="true"
            className="para-unirse-link1 hero-propulsion__btn hero-propulsion__btn--secondary"
          >
            <span className="para-unirse-text2">
              <span
                dangerouslySetInnerHTML={{
                  __html: translate.raw('text_scHvgE'),
                }}
              ></span>
            </span>
          </a>
        </Link>
      </div>
      <style jsx>
        {`
          .para-unirse-container1 {
            width: 100%;
            display: flex;
            min-height: 100vh;
            align-items: center;
            flex-direction: column;
          }
          .para-unirse-container2 {
            display: flex;
            position: relative;
            align-items: flex-start;
            flex-direction: column;
            background-color: #fff;
            background-size: cover;
            background-image: url('/fotos ya usadas/conjunto1323-1500w.png');
            background-position: center;
          }
          .para-unirse-thq-max-width-elm1 {
            align-self: center;
          }
          .para-unirse-thq-section-title-elm {
            width: 100%;
            margin-bottom: var(--dl-layout-space-threeunits);
          }
          .para-unirse-thq-content-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            box-sizing: border-box;
            width: 100%;
            max-width: 520px;
            padding: clamp(0.75rem, 2vw, 1.25rem);
            align-items: flex-start;
            flex-direction: column;
            position: relative;
            z-index: 1;
            background: rgba(255, 255, 255, 0.96);
            border-radius: 8px;
          }
          .para-unirse-thq-text-elm2 {
            width: 100%;
            max-width: 100%;
            height: auto;
            text-align: justify;
          }
          .para-unirse-thq-hero-propulsionbtn-elm1 {
            display: inline-flex;
            box-sizing: border-box;
            background: var(--dl-color-theme-neutral-dark);
            margin-bottom: var(--dl-layout-space-twounits);
            align-items: center;
            justify-content: center;
            max-width: 100%;
            text-decoration: none;
            text-align: center;
            white-space: normal;
          }
          .para-unirse-text1 {
            font-family: 'Montserrat';
            overflow-wrap: anywhere;
            text-align: center;
          }
          .para-unirse-thq-content-elm2 {
            width: 100%;
            align-items: center;
            flex-direction: row;
            justify-content: space-between;
          }
          .para-unirse-thq-content-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            margin-top: 170px;
            align-items: flex-start;
            margin-bottom: 170px;
            flex-direction: column;
          }
          .para-unirse-thq-content-elm4 {
            gap: 16px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .para-unirse-thq-contact-info-elm {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .para-unirse-link1 {
            background: var(--dl-color-theme-neutral-dark);
            margin-bottom: var(--dl-layout-space-twounits);
            text-decoration: none;
          }
          .para-unirse-text2 {
            font-family: 'Montserrat';
          }
          .para-unirse-thq-container-pie-de-pagina-elm {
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
          .para-unirse-thq-max-width-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
            flex-direction: column;
          }
          .para-unirse-thq-content-elm5 {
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
          .para-unirse-container3 {
            flex: 0 0 auto;
            width: 500px;
            height: auto;
            display: flex;
            flex-direction: column;
          }
          .para-unirse-thq-image1-elm {
            width: 100%;
            height: 100%;
            display: flex;
            flex-wrap: wrap;
          }
          .para-unirse-thq-links-elm {
            gap: var(--dl-layout-space-twounits);
            width: auto;
            display: flex;
            flex-grow: 1;
            align-self: center;
            align-items: flex-start;
            justify-content: flex-start;
          }
          .para-unirse-container4 {
            gap: var(--dl-layout-space-unit);
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .para-unirse-thq-column1-elm1 {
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
          .para-unirse-thq-column1-title-elm1 {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .para-unirse-thq-footer-links-elm1 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .para-unirse-thq-link1-elm1 {
            font-family: 'Montserrat';
          }
          .para-unirse-thq-column1-elm2 {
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
          .para-unirse-thq-column1-title-elm2 {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .para-unirse-thq-footer-links-elm2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .para-unirse-thq-link1-elm2 {
            font-family: 'Montserrat';
          }
          .para-unirse-thq-column2-elm {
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
          .para-unirse-thq-column2-title-elm {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .para-unirse-thq-footer-links-elm3 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .para-unirse-thq-link6-elm {
            font-family: 'Montserrat';
          }
          .para-unirse-thq-column3-elm {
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
          .para-unirse-thq-social-link1-title-elm {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .para-unirse-thq-social-links-elm {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .para-unirse-thq-link-elm1 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .para-unirse-link2 {
            display: contents;
          }
          .para-unirse-icon1 {
            text-decoration: none;
          }
          .para-unirse-thq-social-link2-elm {
            font-family: 'Montserrat';
          }
          .para-unirse-thq-link-elm2 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .para-unirse-link3 {
            display: contents;
          }
          .para-unirse-icon3 {
            text-decoration: none;
          }
          .para-unirse-thq-social-link4-elm {
            font-family: 'Montserrat';
          }
          .para-unirse-thq-credits-elm {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .para-unirse-thq-row-elm {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: space-between;
          }
          .para-unirse-thq-footer-links-elm4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: flex-start;
          }
          @media (max-width: 1600px) {
            .para-unirse-thq-container-pie-de-pagina-elm {
              flex-wrap: wrap;
            }
            .para-unirse-thq-content-elm5 {
              width: 100%;
            }
          }
          @media (max-width: 1200px) {
            .para-unirse-thq-content-elm5 {
              width: 100%;
              flex-wrap: wrap;
              flex-direction: column;
            }
            .para-unirse-thq-image1-elm {
              width: auto;
              height: auto;
            }
          }
          @media (max-width: 991px) {
            .para-unirse-thq-content-elm2 {
              position: relative;
              align-items: flex-start;
              flex-direction: column;
            }
          }
          @media (max-width: 767px) {
            .para-unirse-container2 {
              background-position: right bottom;
              background-size: min(100%, 420px) auto;
              background-repeat: no-repeat;
            }

            .para-unirse-thq-content-elm1 {
              max-width: 100%;
            }

            .para-unirse-thq-text-elm2 {
              text-align: left;
            }
          }
          @media (max-width: 767px) {
            .para-unirse-thq-content-elm5 {
              align-items: flex-start;
              flex-direction: column;
            }
            .para-unirse-thq-links-elm {
              width: 100%;
              align-items: flex-start;
              flex-direction: column;
              justify-content: center;
            }
            .para-unirse-thq-column1-elm1 {
              align-items: center;
            }
            .para-unirse-thq-column1-title-elm1 {
              align-self: flex-start;
              text-align: center;
            }
            .para-unirse-thq-footer-links-elm1 {
              align-self: center;
            }
            .para-unirse-thq-column1-elm2 {
              align-items: center;
            }
            .para-unirse-thq-column1-title-elm2 {
              align-self: flex-start;
              text-align: center;
            }
            .para-unirse-thq-footer-links-elm2 {
              align-self: center;
            }
            .para-unirse-thq-column2-elm {
              align-items: center;
            }
            .para-unirse-thq-column2-title-elm {
              align-self: flex-start;
              text-align: center;
            }
            .para-unirse-thq-footer-links-elm3 {
              align-self: center;
            }
            .para-unirse-thq-column3-elm {
              align-items: center;
            }
            .para-unirse-thq-social-link1-title-elm {
              align-self: flex-start;
              text-align: center;
            }
            .para-unirse-thq-social-links-elm {
              align-self: center;
            }
            .para-unirse-thq-row-elm {
              flex-direction: column;
            }
          }
          @media (max-width: 479px) {
            .para-unirse-thq-container-pie-de-pagina-elm {
              max-width: 500px;
            }
            .para-unirse-thq-max-width-elm2 {
              width: 478px;
              height: 816px;
              max-width: 100%;
            }
            .para-unirse-thq-content-elm5 {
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
            .para-unirse-thq-image1-elm {
              width: 466px;
              height: 247px;
              align-self: flex-start;
              justify-content: flex-start;
            }
            .para-unirse-thq-links-elm {
              flex-direction: column;
            }
            .para-unirse-thq-column1-elm1 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .para-unirse-thq-footer-links-elm1 {
              align-items: center;
              justify-content: center;
            }
            .para-unirse-thq-column1-elm2 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .para-unirse-thq-footer-links-elm2 {
              align-items: center;
              justify-content: center;
            }
            .para-unirse-thq-column2-elm {
              width: 100%;
              max-width: 100%;
              align-self: flex-start;
              align-items: flex-start;
              justify-content: center;
            }
            .para-unirse-thq-footer-links-elm3 {
              align-items: center;
              justify-content: center;
            }
            .para-unirse-thq-link6-elm {
              display: flex;
              max-width: 400px;
              align-self: flex-start;
              justify-content: flex-start;
            }
            .para-unirse-thq-column3-elm {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .para-unirse-thq-social-links-elm {
              align-items: center;
              justify-content: center;
            }
            .para-unirse-thq-credits-elm {
              gap: 0;
            }
            .para-unirse-thq-row-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
              align-items: center;
              justify-content: center;
            }
            .para-unirse-thq-footer-links-elm4 {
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

export default ParaUnirse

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
