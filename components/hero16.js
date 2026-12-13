import React, { Fragment } from 'react'

import Script from 'dangerous-html/react'
import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Hero16 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="thq-section-padding">
        <div className="hero16-thq-max-width-elm thq-section-max-width">
          <div className="hero16-thq-column-elm thq-section-padding">
            <h1 className="thq-heading-1 hero16-thq-text-elm1">
              {props.heading1 ?? (
                <Fragment>
                  <span className="hero16-text2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_E7L69H'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </h1>
            <p className="thq-body-large hero16-thq-text-elm2">
              {props.content1 ?? (
                <Fragment>
                  <span className="hero16-text4">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_tyxxYX'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </p>
            <div className="hero16-thq-actions-elm">
              <button className="thq-button-filled hero16-thq-button-elm1">
                <span className="thq-body-small">
                  {props.action1 ?? (
                    <Fragment>
                      <span className="hero16-text3">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_cC5PjU'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
              </button>
              <button className="thq-button-outline hero16-thq-button-elm2">
                <span className="thq-body-small">
                  {props.action2 ?? (
                    <Fragment>
                      <span className="hero16-text1">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_W-ws_K'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
              </button>
            </div>
          </div>
          <div className="hero16-thq-content-elm">
            <div className="hero16-thq-column-container-elm1 thq-animated-group-container-vertical thq-mask-image-vertical">
              <div className="thq-animated-group-vertical">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image1Alt}
                  src={props.image1Src}
                  className="hero16-thq-placeholder-image-elm10 thq-img-scale thq-img-ratio-1-1"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image2Alt}
                  src={props.image2Src}
                  className="hero16-thq-placeholder-image-elm11 thq-img-scale thq-img-ratio-1-1"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image3Alt}
                  src={props.image3Src}
                  className="hero16-thq-placeholder-image-elm12 thq-img-scale thq-img-ratio-1-1"
                />
              </div>
              <div className="thq-animated-group-vertical">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image1Alt}
                  src={props.image1Src}
                  className="hero16-thq-placeholder-image-elm13 thq-img-scale thq-img-ratio-1-1"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image2Alt}
                  src={props.image2Src}
                  className="hero16-thq-placeholder-image-elm14 thq-img-scale thq-img-ratio-1-1"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image3Alt}
                  src={props.image3Src}
                  className="hero16-thq-placeholder-image-elm15 thq-img-scale thq-img-ratio-1-1"
                />
              </div>
            </div>
            <div className="hero16-thq-column-container-elm2 thq-animated-group-container-vertical thq-mask-image-vertical">
              <div className="thq-animated-group-vertical-reverse">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image4Alt}
                  src={props.image4Src}
                  className="hero16-thq-placeholder-image-elm16 thq-img-scale thq-img-ratio-1-1"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image5Alt}
                  src={props.image5Src}
                  className="hero16-thq-placeholder-image-elm17 thq-img-scale thq-img-ratio-1-1"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image6Alt}
                  src={props.image6Src}
                  className="hero16-thq-placeholder-image-elm18 thq-img-scale thq-img-ratio-1-1"
                />
              </div>
              <div className="thq-animated-group-vertical-reverse">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image4Alt}
                  src={props.image4Src}
                  className="hero16-thq-placeholder-image-elm19 thq-img-scale thq-img-ratio-1-1"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image5Alt}
                  src={props.image5Src}
                  className="hero16-thq-placeholder-image-elm20 thq-img-scale thq-img-ratio-1-1"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image6Alt}
                  src={props.image6Src}
                  className="hero16-thq-placeholder-image-elm21 thq-img-scale thq-img-ratio-1-1"
                />
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="hero16-container2">
            <Script
              html={`<style>
  @keyframes scroll-x {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(calc(-100% - 16px));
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
      <style jsx>
        {`
          .hero16-thq-max-width-elm {
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: center;
          }
          .hero16-thq-column-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 50%;
            display: flex;
            align-items: flex-start;
            animation-name: fadeInLeft;
            flex-direction: column;
            animation-delay: 0s;
            justify-content: center;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .hero16-thq-actions-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .hero16-thq-content-elm {
            gap: var(--dl-layout-space-unit);
            width: 50%;
            height: 900px;
            display: flex;
          }
          .hero16-thq-column-container-elm1 {
            width: 50%;
          }
          .hero16-thq-placeholder-image-elm10 {
            width: 100%;
            height: 400px;
          }
          .hero16-thq-placeholder-image-elm11 {
            width: 100%;
            height: 400px;
          }
          .hero16-thq-placeholder-image-elm12 {
            width: 100%;
            height: 400px;
          }
          .hero16-thq-placeholder-image-elm13 {
            width: 100%;
            height: 400px;
          }
          .hero16-thq-placeholder-image-elm14 {
            width: 100%;
            height: 400px;
          }
          .hero16-thq-placeholder-image-elm15 {
            width: 100%;
            height: 400px;
          }
          .hero16-thq-column-container-elm2 {
            width: 50%;
          }
          .hero16-thq-placeholder-image-elm16 {
            width: 100%;
            height: 400px;
          }
          .hero16-thq-placeholder-image-elm17 {
            width: 100%;
            height: 400px;
          }
          .hero16-thq-placeholder-image-elm18 {
            width: 100%;
            height: 400px;
          }
          .hero16-thq-placeholder-image-elm19 {
            width: 100%;
            height: 400px;
          }
          .hero16-thq-placeholder-image-elm20 {
            width: 100%;
            height: 400px;
          }
          .hero16-thq-placeholder-image-elm21 {
            width: 100%;
            height: 400px;
          }
          .hero16-container2 {
            display: contents;
          }
          .hero16-text1 {
            display: inline-block;
          }
          .hero16-text2 {
            display: inline-block;
          }
          .hero16-text3 {
            display: inline-block;
          }
          .hero16-text4 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .hero16-thq-max-width-elm {
              flex-direction: column;
            }
            .hero16-thq-column-elm {
              width: 100%;
              padding-left: var(--dl-layout-space-fiveunits);
              padding-right: var(--dl-layout-space-fiveunits);
            }
            .hero16-thq-content-elm {
              width: 100%;
              height: 100vh;
              justify-content: center;
            }
          }
          @media (max-width: 767px) {
            .hero16-thq-column-elm {
              padding-top: var(--dl-layout-space-threeunits);
              padding-left: var(--dl-layout-space-threeunits);
              padding-right: var(--dl-layout-space-threeunits);
              padding-bottom: var(--dl-layout-space-threeunits);
            }
            .hero16-thq-text-elm1 {
              text-align: center;
            }
            .hero16-thq-text-elm2 {
              text-align: center;
            }
            .hero16-thq-actions-elm {
              width: 100%;
              justify-content: center;
            }
          }
          @media (max-width: 479px) {
            .hero16-thq-column-elm {
              padding-top: var(--dl-layout-space-oneandhalfunits);
              padding-left: var(--dl-layout-space-oneandhalfunits);
              padding-right: var(--dl-layout-space-oneandhalfunits);
            }
            .hero16-thq-text-elm1 {
              text-align: center;
            }
            .hero16-thq-text-elm2 {
              text-align: center;
            }
            .hero16-thq-actions-elm {
              flex-direction: column;
            }
            .hero16-thq-button-elm1 {
              width: 100%;
            }
            .hero16-thq-button-elm2 {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

Hero16.defaultProps = {
  action2: undefined,
  image2Src:
    'https://images.unsplash.com/photo-1552083974-186346191183?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE1fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=700',
  image5Alt: 'Icono de carrito de compras',
  heading1: undefined,
  action1: undefined,
  image6Alt: 'Icono de teléfono',
  image3Src:
    'https://images.unsplash.com/photo-1563089145-599997674d42?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDR8fGFic3RyYWN0fGVufDB8fHx8MTcxMDg3MDkzMHww&ixlib=rb-4.0.3&w=700',
  image2Alt: 'Logo de la empresa',
  image1Src:
    'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDJ8fGFic3RyYWN0fGVufDB8fHx8MTcxMDg3MDkzMHww&ixlib=rb-4.0.3&w=700',
  image3Alt: 'Imagen de fondo',
  image5Src:
    'https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDI5fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=700',
  image1Alt: 'Imagen de producto destacado',
  image4Src:
    'https://images.unsplash.com/photo-1557672172-298e090bd0f1?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDEwfHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=700',
  content1: undefined,
  image4Alt: 'Icono de flecha',
  image6Src:
    'https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDI0fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=700',
}

Hero16.propTypes = {
  action2: PropTypes.element,
  image2Src: PropTypes.string,
  image5Alt: PropTypes.string,
  heading1: PropTypes.element,
  action1: PropTypes.element,
  image6Alt: PropTypes.string,
  image3Src: PropTypes.string,
  image2Alt: PropTypes.string,
  image1Src: PropTypes.string,
  image3Alt: PropTypes.string,
  image5Src: PropTypes.string,
  image1Alt: PropTypes.string,
  image4Src: PropTypes.string,
  content1: PropTypes.element,
  image4Alt: PropTypes.string,
  image6Src: PropTypes.string,
}

export default Hero16
