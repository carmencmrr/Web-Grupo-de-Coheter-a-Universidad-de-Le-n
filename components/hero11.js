import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Hero11 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="hero11-thq-header77-elm">
        <div className="hero11-thq-max-width-elm thq-section-max-width">
          <div className="hero11-thq-column-elm thq-section-padding">
            <div className="hero11-thq-content-elm1">
              <h1 className="thq-heading-1 hero11-thq-text-elm1">
                {props.heading1 ?? (
                  <Fragment>
                    <span className="hero11-text1">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_FYxldp'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h1>
              <p className="thq-body-large hero11-thq-text-elm2">
                {props.content1 ?? (
                  <Fragment>
                    <span className="hero11-text3">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_t8AD1B'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </p>
              <div className="hero11-thq-actions-elm">
                <button className="hero11-thq-button-elm1 thq-button-filled">
                  <span className="thq-body-small">
                    {props.action1 ?? (
                      <Fragment>
                        <span className="hero11-text2">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_HI-0Kk'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
                <button className="hero11-thq-button-elm2 thq-button-outline">
                  <span className="thq-body-small">
                    {props.action2 ?? (
                      <Fragment>
                        <span className="hero11-text4">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_v0oHnw'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
              </div>
            </div>
          </div>
          <div className="hero11-thq-content-elm2">
            <div className="hero11-thq-row-elm1">
              <img
                loading="lazy"
                decoding="async"
                alt={props.image1Alt}
                src={props.image1Src}
                className="hero11-thq-placeholder-image-elm1 thq-img-ratio-1-1"
              />
              <img
                loading="lazy"
                decoding="async"
                alt={props.image2Alt}
                src={props.image2Src}
                className="hero11-thq-placeholder-image-elm2 thq-img-ratio-1-1"
              />
              <img
                loading="lazy"
                decoding="async"
                alt={props.image3Alt}
                src={props.image3Src}
                className="hero11-thq-placeholder-image-elm3 thq-img-ratio-1-1"
              />
            </div>
            <div className="hero11-thq-row-elm2">
              <img
                loading="lazy"
                decoding="async"
                alt={props.image4Alt}
                src={props.image4Src}
                className="hero11-thq-placeholder-image-elm4 thq-img-ratio-1-1"
              />
              <img
                loading="lazy"
                decoding="async"
                alt={props.image5Alt}
                src={props.image5Src}
                className="hero11-thq-placeholder-image-elm5 thq-img-ratio-1-1"
              />
              <img
                loading="lazy"
                decoding="async"
                alt={props.image6Alt}
                src={props.image6Src}
                className="hero11-thq-placeholder-image-elm6 thq-img-ratio-1-1"
              />
              <img
                loading="lazy"
                decoding="async"
                alt={props.image7Alt}
                src={props.image7Src}
                className="hero11-thq-placeholder-image-elm7 thq-img-ratio-1-1"
              />
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .hero11-thq-header77-elm {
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
          .hero11-thq-max-width-elm {
            display: flex;
            align-items: center;
            flex-direction: row;
          }
          .hero11-thq-column-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 40%;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
            justify-content: center;
          }
          .hero11-thq-content-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .hero11-thq-actions-elm {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
          }
          .hero11-thq-button-elm1 {
            flex: 1;
          }
          .hero11-thq-button-elm2 {
            flex: 1;
          }
          .hero11-thq-content-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 60%;
            height: auto;
            display: flex;
            overflow: hidden;
            position: relative;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .hero11-thq-row-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            align-items: flex-start;
            margin-left: 0px;
          }
          .hero11-thq-placeholder-image-elm1 {
            width: 400px;
            height: 400px;
          }
          .hero11-thq-placeholder-image-elm2 {
            width: 400px;
            height: 400px;
          }
          .hero11-thq-placeholder-image-elm3 {
            width: 400px;
            height: 400px;
          }
          .hero11-thq-row-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            z-index: 1;
            align-items: flex-start;
          }
          .hero11-thq-placeholder-image-elm4 {
            width: 400px;
            height: 400px;
            align-self: stretch;
          }
          .hero11-thq-placeholder-image-elm5 {
            width: 400px;
            height: 400px;
            align-self: stretch;
          }
          .hero11-thq-placeholder-image-elm6 {
            width: 400px;
            height: 400px;
            align-self: stretch;
          }
          .hero11-thq-placeholder-image-elm7 {
            width: 400px;
            height: 400px;
            align-self: stretch;
          }
          .hero11-text1 {
            display: inline-block;
          }
          .hero11-text2 {
            display: inline-block;
          }
          .hero11-text3 {
            display: inline-block;
          }
          .hero11-text4 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .hero11-thq-header77-elm {
              flex-direction: column;
            }
            .hero11-thq-max-width-elm {
              flex-direction: column;
            }
            .hero11-thq-column-elm {
              width: 100%;
            }
            .hero11-thq-content-elm2 {
              width: 100%;
            }
          }
          @media (max-width: 767px) {
            .hero11-thq-text-elm1 {
              text-align: center;
            }
            .hero11-thq-text-elm2 {
              text-align: center;
            }
            .hero11-thq-actions-elm {
              width: 100%;
              justify-content: center;
            }
            .hero11-thq-content-elm2 {
              padding: var(--dl-layout-space-threeunits);
            }
            .hero11-thq-row-elm1 {
              width: 100%;
              flex-direction: column;
            }
            .hero11-thq-placeholder-image-elm1 {
              width: 100%;
            }
            .hero11-thq-placeholder-image-elm2 {
              width: 100%;
            }
            .hero11-thq-placeholder-image-elm3 {
              width: 100%;
            }
            .hero11-thq-row-elm2 {
              width: 100%;
              display: none;
            }
          }
          @media (max-width: 479px) {
            .hero11-thq-column-elm {
              padding: var(--dl-layout-space-oneandhalfunits);
            }
            .hero11-thq-actions-elm {
              flex-direction: column;
            }
            .hero11-thq-button-elm1 {
              width: 100%;
            }
            .hero11-thq-button-elm2 {
              width: 100%;
            }
            .hero11-thq-content-elm2 {
              padding-top: var(--dl-layout-space-oneandhalfunits);
              padding-left: var(--dl-layout-space-oneandhalfunits);
              padding-right: var(--dl-layout-space-oneandhalfunits);
              padding-bottom: var(--dl-layout-space-oneandhalfunits);
            }
          }
        `}
      </style>
    </>
  )
}

Hero11.defaultProps = {
  image1Alt: 'Imagen principal de bienvenida',
  heading1: undefined,
  image6Alt: 'Hero Image',
  image2Alt: 'Hero Image',
  image5Src:
    'https://images.unsplash.com/photo-1506259091721-347e791bab0f?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDExfHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=400',
  action1: undefined,
  image5Alt: 'Hero Image',
  image1Src:
    'https://images.unsplash.com/photo-1435820394963-a15297f976fd?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDQ1fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=1500',
  image3Alt: 'Hero Image',
  content1: undefined,
  image4Src:
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDl8fGFic3RyYWN0fGVufDB8fHx8MTcxMDg3MDkzMHww&ixlib=rb-4.0.3&w=400',
  image6Src:
    'https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDI0fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=400',
  image3Src:
    'https://images.unsplash.com/photo-1574169208507-84376144848b?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDN8fGFic3RyYWN0fGVufDB8fHx8MTcxMDg3MDkzMHww&ixlib=rb-4.0.3&w=1500',
  action2: undefined,
  image2Src:
    'https://images.unsplash.com/photo-1488554378835-f7acf46e6c98?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE0fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=1500',
  image7Alt: 'Hero Image',
  image4Alt: 'Hero Image',
  image7Src:
    'https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDI5fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=400',
}

Hero11.propTypes = {
  image1Alt: PropTypes.string,
  heading1: PropTypes.element,
  image6Alt: PropTypes.string,
  image2Alt: PropTypes.string,
  image5Src: PropTypes.string,
  action1: PropTypes.element,
  image5Alt: PropTypes.string,
  image1Src: PropTypes.string,
  image3Alt: PropTypes.string,
  content1: PropTypes.element,
  image4Src: PropTypes.string,
  image6Src: PropTypes.string,
  image3Src: PropTypes.string,
  action2: PropTypes.element,
  image2Src: PropTypes.string,
  image7Alt: PropTypes.string,
  image4Alt: PropTypes.string,
  image7Src: PropTypes.string,
}

export default Hero11
