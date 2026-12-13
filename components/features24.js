import React, { useState, Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

import Features25 from './features25'
import Contact1 from './contact1'
import { useGlobalContext } from '@/global-context'

const Features24 = (props) => {
  const translate = useTranslations()
  const { locale, locales } = useGlobalContext()
  const [activeTab, setActiveTab] = useState(0)
  return (
    <>
      <div
        className={`features24-container1 thq-section-padding ${props.rootClassName} `}
      >
        <div className="features24-container2 thq-section-max-width">
          <div className="features24-thq-image-container-elm">
            {activeTab === 0 && (
              <img
                loading="lazy"
                decoding="async"
                alt={props.feature1ImgAlt}
                src={props.feature1ImgSrc}
                className="features24-image1 thq-img-ratio-16-9"
              />
            )}
            {activeTab === 1 && (
              <img
                loading="lazy"
                decoding="async"
                alt={props.feature2ImgAlt}
                src={props.feature2ImgSrc}
                className="features24-image2 thq-img-ratio-16-9"
              />
            )}
            {activeTab === 2 && (
              <img
                loading="lazy"
                decoding="async"
                alt={props.feature3ImgAlt}
                src={props.feature3ImgSrc}
                className="features24-image3 thq-img-ratio-16-9"
              />
            )}
          </div>
          <div className="features24-thq-tabs-menu-elm">
            <div
              onClick={() => setActiveTab(0)}
              className="features24-thq-tab-horizontal-elm1"
            >
              <div className="features24-thq-divider-container-elm1">
                {activeTab === 0 && (
                  <div className="features24-container3"></div>
                )}
              </div>
              <div className="features24-thq-content-elm1">
                <h2 className="features24-thq-feature1-title-elm thq-heading-2">
                  {props.feature1Title ?? (
                    <Fragment>
                      <span className="features24-text8">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_R1vcw7'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </h2>
                <span className="features24-thq-feature1-description-elm thq-body-small">
                  {props.feature1Description1 ?? (
                    <Fragment>
                      <span className="features24-text7">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_L5gsks'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
              </div>
            </div>
            <div
              onClick={() => setActiveTab(1)}
              className="features24-thq-tab-horizontal-elm2"
            >
              <div className="features24-thq-divider-container-elm2">
                {activeTab === 1 && (
                  <div className="features24-container4"></div>
                )}
              </div>
              <div className="features24-thq-content-elm2"></div>
            </div>
            <div
              onClick={() => setActiveTab(2)}
              className="features24-thq-tab-horizontal-elm3"
            >
              <div className="features24-thq-divider-container-elm3">
                {activeTab === 2 && (
                  <div className="features24-container5"></div>
                )}
              </div>
            </div>
          </div>
        </div>
        <Features25
          feature1Title={
            <Fragment>
              <span className="features24-text1">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_79bb--'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          feature1ImgSrc="/fotos ya usadas/leon24-1400w.png"
          feature1Description={
            <Fragment>
              <span className="features24-text2">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_gUKfdf'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          locale={props?.locale ?? ''}
        ></Features25>
        <img
          loading="lazy"
          decoding="async"
          alt={props.imageAlt1}
          src={props.imageSrc1}
          className="features24-image4"
        />
        <Contact1
          email1={
            <Fragment>
              <span className="features24-text3">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_TmIOzg'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          phone1={
            <Fragment>
              <span className="features24-text4">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_KvB8Kx'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          email13={
            <Fragment>
              <span className="features24-text5">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_wtSFjR'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          sectionTitle={
            <Fragment>
              <span className="features24-text6">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_FPjmvz'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          locale={props?.locale ?? ''}
        ></Contact1>
        <img
          loading="lazy"
          decoding="async"
          alt={props.imageAlt}
          src={props.imageSrc}
          className="features24-image5"
        />
      </div>
      <style jsx>
        {`
          .features24-container1 {
            margin-top: 0px;
            padding-top: 250px;
          }
          .features24-container2 {
            width: 100%;
            display: grid;
            grid-gap: var(--dl-layout-space-fiveunits);
            position: relative;
            grid-template-columns: 1fr 1fr;
          }
          .features24-thq-image-container-elm {
            height: 100%;
            display: flex;
            position: relative;
          }
          .features24-image1 {
            animation-name: fadeIn;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .features24-image2 {
            animation-name: fadeIn;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .features24-image3 {
            animation-name: fadeIn;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .features24-thq-tabs-menu-elm {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
            justify-content: center;
          }
          .features24-thq-tab-horizontal-elm1 {
            gap: var(--dl-layout-space-twounits);
            cursor: pointer;
            display: flex;
            overflow: hidden;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .features24-thq-divider-container-elm1 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
          }
          .features24-container3 {
            width: 2px;
            align-self: stretch;
            background-color: var(--dl-color-theme-secondary1);
          }
          .features24-thq-content-elm1 {
            gap: 16px;
            flex: 1;
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .features24-thq-feature1-title-elm {
            fill: var(--dl-color-theme-secondary1);
            color: var(--dl-color-theme-secondary1);
            font-family: 'Arial Black';
          }
          .features24-thq-feature1-description-elm {
            fill: var(--dl-color-theme-secondary1);
            color: var(--dl-color-theme-secondary1);
            font-family: 'Arial Black';
          }
          .features24-thq-tab-horizontal-elm2 {
            gap: var(--dl-layout-space-twounits);
            cursor: pointer;
            display: flex;
            overflow: hidden;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .features24-thq-divider-container-elm2 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
          }
          .features24-container4 {
            width: 2px;
            align-self: stretch;
            background-color: var(--dl-color-theme-neutral-dark);
          }
          .features24-thq-content-elm2 {
            gap: 16px;
            flex: 1;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .features24-thq-tab-horizontal-elm3 {
            gap: var(--dl-layout-space-twounits);
            cursor: pointer;
            display: flex;
            overflow: hidden;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .features24-thq-divider-container-elm3 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
          }
          .features24-container5 {
            width: 2px;
            align-self: stretch;
            background-color: var(--dl-color-theme-neutral-dark);
          }
          .features24-text1 {
            display: inline-block;
          }
          .features24-text2 {
            display: inline-block;
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 700;
          }
          .features24-image4 {
            width: 100%;
            object-fit: cover;
          }
          .features24-text3 {
            color: var(--dl-color-theme-secondary1);
            display: inline-block;
            font-family: 'Montserrat';
          }
          .features24-text4 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .features24-text5 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .features24-text6 {
            color: var(--dl-color-theme-secondary1);
            display: inline-block;
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 700;
          }
          .features24-image5 {
            width: auto;
            object-fit: cover;
          }
          .features24-text7 {
            display: inline-block;
          }
          .features24-text8 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          @media (max-width: 1600px) {
            .features24-image4 {
              width: 100%;
              height: auto;
            }
            .features24-text6 {
              color: var(--dl-color-theme-neutral-dark);
              font-size: 50px;
            }
          }
          @media (max-width: 991px) {
            .features24-container2 {
              grid-gap: var(--dl-layout-space-twounits);
              grid-template-columns: 1fr;
            }
          }
        `}
      </style>
    </>
  )
}

Features24.defaultProps = {
  feature1Description1: undefined,
  rootClassName: '',
  feature1ImgAlt: 'Professional website templates',
  imageAlt: 'image',
  feature3ImgAlt: 'Custom Domain Name',
  imageAlt1: 'image',
  feature2ImgAlt: 'Drag and Drop Editor',
  imageSrc1:
    '/fotos ya usadas/whatsapp%20image%202026-03-28%20at%2012.17.55-1500w.jpeg',
  imageSrc: '/fotos ya usadas/marcagctransparente-200h.png',
  feature2ImgSrc:
    'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2NzI5MXw&ixlib=rb-4.0.3&q=80&w=1080',
  feature3ImgSrc:
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2NzI5MHw&ixlib=rb-4.0.3&q=80&w=1080',
  feature1ImgSrc:
    'https://images.unsplash.com/photo-1576521527942-d2e27a843bc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2NzI5MXw&ixlib=rb-4.0.3&q=80&w=1080',
  feature1Title: undefined,
}

Features24.propTypes = {
  feature1Description1: PropTypes.element,
  rootClassName: PropTypes.string,
  feature1ImgAlt: PropTypes.string,
  imageAlt: PropTypes.string,
  feature3ImgAlt: PropTypes.string,
  imageAlt1: PropTypes.string,
  feature2ImgAlt: PropTypes.string,
  imageSrc1: PropTypes.string,
  imageSrc: PropTypes.string,
  feature2ImgSrc: PropTypes.string,
  feature3ImgSrc: PropTypes.string,
  feature1ImgSrc: PropTypes.string,
  feature1Title: PropTypes.element,
}

export default Features24
