import React from 'react'
import Link from 'next/link'
import Head from 'next/head'

import { useTranslations } from 'next-intl'

const Marketing = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="marketing-container1">
        <Head>
          <title>Marketing - Grupo Cohetería Universidad de León</title>
          <meta
            property="og:title"
            content="Marketing - Grupo Cohetería Universidad de León"
          />
          <meta property="og:type" content="website" />
          <meta
            name="twitter:title"
            content="Marketing - Grupo Cohetería Universidad de León"
          />
          <link
            rel="canonical"
            href="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/marketing"
          />
          <meta
            property="og:url"
            content="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/marketing"
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html:
                '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app"},{"@type":"ListItem","position":2,"name":"Marketing","item":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app/marketing"}]}',
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                '@id':
                  'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/marketing#webpage',
                url: 'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/marketing',
                name: 'Marketing - Grupo Cohetería Universidad de León',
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
        <div id="tq-main" className="thq-section-padding">
          <div className="marketing-thq-max-width-elm1 thq-section-max-width">
            <div className="marketing-thq-content-elm1">
              <h1 className="marketing-thq-text-elm1 thq-heading-1">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_9rQeDl'),
                  }}
                ></span>
              </h1>
              <p className="marketing-thq-text-elm2 thq-body-large">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_dEYDAG'),
                  }}
                ></span>
              </p>
              <p className="marketing-thq-text-elm3 thq-body-large">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_DKTC7F'),
                  }}
                ></span>
              </p>
            </div>
            <div className="marketing-intro-image">
              <img
                loading="eager"
                decoding="async"
                alt="Equipo de Marketing del Grupo de Cohetería"
                src="/marketing-equipo.jpg"
                className="marketing-intro-photo"
              />
            </div>
          </div>
        </div>
        <Link href="/">
          <a
            data-thq-link-box="true"
            className="marketing-link1 hero-propulsion__btn hero-propulsion__btn--secondary"
          >
            <span className="marketing-text">
              <span
                dangerouslySetInnerHTML={{
                  __html: translate.raw('text_zazYkW'),
                }}
              ></span>
            </span>
          </a>
        </Link>
      </div>
      <style jsx>
        {`
          .marketing-container1 {
            width: 100%;
            display: flex;
            min-height: 100vh;
            align-items: center;
            flex-direction: column;
          }
          .marketing-thq-max-width-elm1 {
            width: 100%;
            box-sizing: border-box;
            display: flex;
            align-self: center;
            align-items: center;
            gap: var(--dl-layout-space-twounits);
            flex-direction: row;
            justify-content: center;
          }
          .marketing-thq-content-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 55%;
            flex: 1 1 55%;
            min-width: 0;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .marketing-intro-image {
            width: 45%;
            flex: 1 1 45%;
            min-width: 0;
            box-sizing: border-box;
            display: flex;
            justify-content: center;
          }
          .marketing-intro-photo {
            display: block;
            width: 100%;
            max-width: 560px;
            height: auto;
            object-fit: contain;
            border-radius: 12px;
          }
          .marketing-thq-text-elm1 {
            text-align: left;
            font-family: 'Montserrat';
          }
          .marketing-thq-text-elm2 {
            text-align: justify;
            font-family: 'Montserrat';
          }
          .marketing-thq-text-elm3 {
            text-align: justify;
            font-family: 'Montserrat';
          }
          .marketing-link1 {
            background: var(--dl-color-theme-neutral-dark);
            text-decoration: none;
          }
          .marketing-text {
            font-family: 'Montserrat';
          }
          .marketing-thq-container-pie-de-pagina-elm {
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
          .marketing-thq-max-width-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
            flex-direction: column;
          }
          .marketing-thq-content-elm2 {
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
          .marketing-container2 {
            flex: 0 0 auto;
            width: 500px;
            height: auto;
            display: flex;
            flex-direction: column;
          }
          .marketing-thq-image1-elm {
            width: 100%;
            height: 100%;
            display: flex;
            flex-wrap: wrap;
          }
          .marketing-thq-links-elm {
            gap: var(--dl-layout-space-twounits);
            width: auto;
            display: flex;
            flex-grow: 1;
            align-self: center;
            align-items: flex-start;
            justify-content: flex-start;
          }
          .marketing-container3 {
            gap: var(--dl-layout-space-unit);
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .marketing-thq-column1-elm1 {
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
          .marketing-thq-column1-title-elm1 {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .marketing-thq-footer-links-elm1 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .marketing-thq-link1-elm1 {
            font-family: 'Montserrat';
          }
          .marketing-thq-column1-elm2 {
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
          .marketing-thq-column1-title-elm2 {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .marketing-thq-footer-links-elm2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .marketing-thq-link1-elm2 {
            font-family: 'Montserrat';
          }
          .marketing-thq-column2-elm {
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
          .marketing-thq-column2-title-elm {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .marketing-thq-footer-links-elm3 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .marketing-thq-link6-elm {
            font-family: 'Montserrat';
          }
          .marketing-thq-column3-elm {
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
          .marketing-thq-social-link1-title-elm {
            fill: #e42728;
            color: #e42728;
            font-family: 'Montserrat';
          }
          .marketing-thq-social-links-elm {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .marketing-thq-link-elm1 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .marketing-link2 {
            display: contents;
          }
          .marketing-icon1 {
            text-decoration: none;
          }
          .marketing-thq-social-link2-elm {
            font-family: 'Montserrat';
          }
          .marketing-thq-link-elm2 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .marketing-link3 {
            display: contents;
          }
          .marketing-icon3 {
            text-decoration: none;
          }
          .marketing-thq-social-link4-elm {
            font-family: 'Montserrat';
          }
          .marketing-thq-credits-elm {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .marketing-thq-row-elm {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: space-between;
          }
          .marketing-thq-footer-links-elm4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: flex-start;
          }
          @media (max-width: 991px) {
            .marketing-thq-max-width-elm1 {
              align-items: stretch;
              flex-direction: column;
            }
            .marketing-thq-content-elm1,
            .marketing-intro-image {
              width: 100%;
              flex-basis: auto;
            }
            .marketing-intro-photo {
              margin: 0 auto;
            }
          }
          @media (max-width: 1600px) {
            .marketing-thq-container-pie-de-pagina-elm {
              flex-wrap: wrap;
            }
            .marketing-thq-content-elm2 {
              width: 100%;
            }
          }
          @media (max-width: 1200px) {
            .marketing-thq-content-elm2 {
              width: 100%;
              flex-wrap: wrap;
              flex-direction: column;
            }
            .marketing-thq-image1-elm {
              width: auto;
              height: auto;
            }
          }
          @media (max-width: 767px) {
            .marketing-thq-text-elm1 {
              text-align: center;
            }
            .marketing-thq-content-elm2 {
              align-items: flex-start;
              flex-direction: column;
            }
            .marketing-thq-links-elm {
              width: 100%;
              align-items: flex-start;
              flex-direction: column;
              justify-content: center;
            }
            .marketing-thq-column1-elm1 {
              align-items: center;
            }
            .marketing-thq-column1-title-elm1 {
              align-self: flex-start;
              text-align: center;
            }
            .marketing-thq-footer-links-elm1 {
              align-self: center;
            }
            .marketing-thq-column1-elm2 {
              align-items: center;
            }
            .marketing-thq-column1-title-elm2 {
              align-self: flex-start;
              text-align: center;
            }
            .marketing-thq-footer-links-elm2 {
              align-self: center;
            }
            .marketing-thq-column2-elm {
              align-items: center;
            }
            .marketing-thq-column2-title-elm {
              align-self: flex-start;
              text-align: center;
            }
            .marketing-thq-footer-links-elm3 {
              align-self: center;
            }
            .marketing-thq-column3-elm {
              align-items: center;
            }
            .marketing-thq-social-link1-title-elm {
              align-self: flex-start;
              text-align: center;
            }
            .marketing-thq-social-links-elm {
              align-self: center;
            }
            .marketing-thq-row-elm {
              flex-direction: column;
            }
          }
          @media (max-width: 479px) {
            .marketing-thq-container-pie-de-pagina-elm {
              max-width: 500px;
            }
            .marketing-thq-max-width-elm2 {
              width: 478px;
              height: 816px;
              max-width: 100%;
            }
            .marketing-thq-content-elm2 {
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
            .marketing-thq-image1-elm {
              width: 466px;
              height: 247px;
              align-self: flex-start;
              justify-content: flex-start;
            }
            .marketing-thq-links-elm {
              flex-direction: column;
            }
            .marketing-thq-column1-elm1 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .marketing-thq-footer-links-elm1 {
              align-items: center;
              justify-content: center;
            }
            .marketing-thq-column1-elm2 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .marketing-thq-footer-links-elm2 {
              align-items: center;
              justify-content: center;
            }
            .marketing-thq-column2-elm {
              width: 100%;
              max-width: 100%;
              align-self: flex-start;
              align-items: flex-start;
              justify-content: center;
            }
            .marketing-thq-footer-links-elm3 {
              align-items: center;
              justify-content: center;
            }
            .marketing-thq-link6-elm {
              display: flex;
              max-width: 400px;
              align-self: flex-start;
              justify-content: flex-start;
            }
            .marketing-thq-column3-elm {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .marketing-thq-social-links-elm {
              align-items: center;
              justify-content: center;
            }
            .marketing-thq-credits-elm {
              gap: 0;
            }
            .marketing-thq-row-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
              align-items: center;
              justify-content: center;
            }
            .marketing-thq-footer-links-elm4 {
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

export default Marketing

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
