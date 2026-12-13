import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Features3 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="features3-thq-layout253-elm thq-section-padding">
        <div className="features3-thq-max-width-elm thq-flex-row thq-section-max-width">
          <div className="features3-thq-section-title-elm thq-flex-column">
            <span className="thq-body-small">
              {props.slogan ?? (
                <Fragment>
                  <span className="features3-text12">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_r3TVoz'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
            <div className="features3-thq-content-elm1 thq-flex-column">
              <h2 className="thq-heading-2">
                {props.sectionTitle ?? (
                  <Fragment>
                    <span className="features3-text22">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_-d8UVN'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h2>
              <p className="thq-body-large">
                {props.sectionDescription ?? (
                  <Fragment>
                    <span className="features3-text10">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_kaLtZo'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </p>
            </div>
            <div className="thq-flex-row features3-thq-actions-elm">
              <button className="thq-button-filled features3-thq-button-elm1">
                <span className="thq-body-small">
                  {props.mainAction ?? (
                    <Fragment>
                      <span className="features3-text16">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_0cBLv1'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
              </button>
              <button className="thq-button-outline features3-thq-button-elm2">
                <span className="thq-body-small">
                  {props.secondaryAction ?? (
                    <Fragment>
                      <span className="features3-text21">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_Saxagx'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
              </button>
            </div>
          </div>
          <div className="features3-thq-content-elm2 thq-flex-column">
            <div className="thq-flex-row features3-thq-list-elm1">
              <div className="features3-thq-list-item-elm1 thq-flex-column">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.feature1ImageAlt}
                  src={props.feature1ImageSrc}
                  className="thq-img-round thq-img-ratio-1-1"
                />
                <div className="features3-thq-content-elm3 thq-flex-column">
                  <h3 className="features3-thq-title1-elm1 thq-heading-3">
                    {props.feature1Title ?? (
                      <Fragment>
                        <span className="features3-text17">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_SmpqTX'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </h3>
                  <span className="features3-thq-description1-elm1 thq-body-small">
                    {props.feature1Description ?? (
                      <Fragment>
                        <span className="features3-text20">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_5Nx1wc'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </div>
              </div>
              <div className="thq-flex-column">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.feature2ImageAlt}
                  src={props.feature2ImageSrc}
                  className="thq-img-round thq-img-ratio-1-1"
                />
                <div className="features3-thq-content-elm4 thq-flex-column">
                  <h3 className="features3-thq-title1-elm2 thq-heading-3">
                    {props.feature2Title ?? (
                      <Fragment>
                        <span className="features3-text19">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_WmXiE1'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </h3>
                  <span className="features3-thq-description1-elm2 thq-body-small">
                    {props.feature2Description ?? (
                      <Fragment>
                        <span className="features3-text13">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_yP-dFi'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </div>
              </div>
            </div>
            <div className="features3-thq-list-elm2 thq-flex-row">
              <div className="thq-flex-column">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.feature3ImageAlt}
                  src={props.feature3ImageSrc}
                  className="thq-img-round thq-img-ratio-1-1"
                />
                <div className="features3-thq-content-elm5 thq-flex-column">
                  <h3 className="features3-thq-title1-elm3 thq-heading-3">
                    {props.feature3Title ?? (
                      <Fragment>
                        <span className="features3-text14">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_6fM2hv'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </h3>
                  <span className="features3-thq-description1-elm3 thq-body-small">
                    {props.feature3Description ?? (
                      <Fragment>
                        <span className="features3-text11">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_yYA6li'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </div>
              </div>
              <div className="thq-flex-column">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.feature4ImageAlt}
                  src={props.feature4ImageSrc}
                  className="thq-img-round thq-img-ratio-1-1"
                />
                <div className="features3-thq-content-elm6 thq-flex-column">
                  <h3 className="features3-thq-title1-elm4 thq-heading-3">
                    {props.feature4Title ?? (
                      <Fragment>
                        <span className="features3-text18">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_6KyMyD'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </h3>
                  <span className="features3-thq-description1-elm4 thq-body-small">
                    {props.feature4Description ?? (
                      <Fragment>
                        <span className="features3-text15">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_KtfL90'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .features3-thq-layout253-elm {
            width: 100%;
            height: auto;
            display: flex;
            overflow: hidden;
            position: relative;
            align-items: center;
            flex-shrink: 0;
            justify-content: center;
          }
          .features3-thq-max-width-elm {
            gap: var(--dl-layout-space-threeunits);
            display: flex;
            align-items: flex-start;
          }
          .features3-thq-section-title-elm {
            flex: 1;
            align-items: flex-start;
          }
          .features3-thq-content-elm1 {
            align-self: stretch;
            align-items: flex-start;
          }
          .features3-thq-content-elm2 {
            flex: 1;
          }
          .features3-thq-list-item-elm1 {
            align-items: center;
          }
          .features3-thq-content-elm3 {
            align-self: stretch;
          }
          .features3-thq-title1-elm1 {
            text-align: center;
          }
          .features3-thq-description1-elm1 {
            text-align: center;
          }
          .features3-thq-content-elm4 {
            align-self: stretch;
          }
          .features3-thq-title1-elm2 {
            text-align: center;
          }
          .features3-thq-description1-elm2 {
            text-align: center;
          }
          .features3-thq-list-elm2 {
            gap: 48px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .features3-thq-content-elm5 {
            align-self: stretch;
          }
          .features3-thq-title1-elm3 {
            text-align: center;
          }
          .features3-thq-description1-elm3 {
            text-align: center;
          }
          .features3-thq-content-elm6 {
            align-self: stretch;
          }
          .features3-thq-title1-elm4 {
            text-align: center;
          }
          .features3-thq-description1-elm4 {
            text-align: center;
          }
          .features3-text10 {
            display: inline-block;
          }
          .features3-text11 {
            display: inline-block;
          }
          .features3-text12 {
            display: inline-block;
          }
          .features3-text13 {
            display: inline-block;
          }
          .features3-text14 {
            display: inline-block;
          }
          .features3-text15 {
            display: inline-block;
          }
          .features3-text16 {
            display: inline-block;
          }
          .features3-text17 {
            display: inline-block;
          }
          .features3-text18 {
            display: inline-block;
          }
          .features3-text19 {
            display: inline-block;
          }
          .features3-text20 {
            display: inline-block;
          }
          .features3-text21 {
            display: inline-block;
          }
          .features3-text22 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .features3-thq-layout253-elm {
              flex-direction: column;
            }
            .features3-thq-max-width-elm {
              gap: var(--dl-layout-space-twounits);
              flex-direction: column;
            }
            .features3-thq-section-title-elm {
              width: 100%;
            }
          }
          @media (max-width: 767px) {
            .features3-thq-actions-elm {
              flex-wrap: wrap;
            }
          }
          @media (max-width: 479px) {
            .features3-thq-max-width-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
            .features3-thq-actions-elm {
              width: 100%;
            }
            .features3-thq-button-elm1 {
              width: 100%;
            }
            .features3-thq-button-elm2 {
              width: 100%;
            }
            .features3-thq-list-elm1 {
              flex-direction: column;
            }
            .features3-thq-list-elm2 {
              flex-direction: column;
            }
          }
        `}
      </style>
    </>
  )
}

Features3.defaultProps = {
  sectionDescription: undefined,
  feature1ImageSrc:
    'https://images.unsplash.com/photo-1599134842279-fe807d23316e?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE1fHxmZWF0dXJlfGVufDB8fHx8MTcxNjQ2MDYxOHww&ixlib=rb-4.0.3&w=1400',
  feature3Description: undefined,
  feature4ImageAlt: 'Imagen de actualizaciones constantes',
  slogan: undefined,
  feature2Description: undefined,
  feature3Title: undefined,
  feature4Description: undefined,
  mainAction: undefined,
  feature2ImageSrc:
    'https://images.unsplash.com/photo-1605918321755-0b5ffd8a796a?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDEwfHxmZWF0dXJlfGVufDB8fHx8MTcxNjQ2MDYxOHww&ixlib=rb-4.0.3&w=1400',
  feature1Title: undefined,
  feature4Title: undefined,
  feature2Title: undefined,
  feature1Description: undefined,
  secondaryAction: undefined,
  feature4ImageSrc:
    'https://images.unsplash.com/photo-1518930107639-f4538ad82a00?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDh8fGZlYXR1cmV8ZW58MHx8fHwxNzE2NDYwNjE4fDA&ixlib=rb-4.0.3&w=1400',
  feature3ImageSrc:
    'https://images.unsplash.com/photo-1602145461313-26c587cc0ca9?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDV8fGZlYXR1cmV8ZW58MHx8fHwxNzE2NDYwNjE4fDA&ixlib=rb-4.0.3&w=1400',
  sectionTitle: undefined,
  feature2ImageAlt: 'Imagen de seguridad garantizada',
  feature1ImageAlt: 'Imagen de facilidad de uso',
  feature3ImageAlt: 'Imagen de soporte 24/7',
}

Features3.propTypes = {
  sectionDescription: PropTypes.element,
  feature1ImageSrc: PropTypes.string,
  feature3Description: PropTypes.element,
  feature4ImageAlt: PropTypes.string,
  slogan: PropTypes.element,
  feature2Description: PropTypes.element,
  feature3Title: PropTypes.element,
  feature4Description: PropTypes.element,
  mainAction: PropTypes.element,
  feature2ImageSrc: PropTypes.string,
  feature1Title: PropTypes.element,
  feature4Title: PropTypes.element,
  feature2Title: PropTypes.element,
  feature1Description: PropTypes.element,
  secondaryAction: PropTypes.element,
  feature4ImageSrc: PropTypes.string,
  feature3ImageSrc: PropTypes.string,
  sectionTitle: PropTypes.element,
  feature2ImageAlt: PropTypes.string,
  feature1ImageAlt: PropTypes.string,
  feature3ImageAlt: PropTypes.string,
}

export default Features3
