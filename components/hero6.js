import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Hero6 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="thq-section-padding">
        <div className="hero6-thq-max-width-elm thq-flex-row thq-section-max-width">
          <img
            loading="lazy"
            decoding="async"
            alt={props.image1Alt}
            src={props.image1Src}
            className="hero6-thq-hero-image-elm thq-img-ratio-4-3"
          />
          <div className="hero6-thq-column-elm">
            <div className="hero6-thq-content-elm">
              <h1 className="thq-heading-1 hero6-thq-text-elm1">
                {props.heading1 ?? (
                  <Fragment>
                    <span className="hero6-text3">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_ZiueMa'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h1>
              <p className="thq-body-large hero6-thq-text-elm2">
                {props.content1 ?? (
                  <Fragment>
                    <span className="hero6-text4">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_azlJBA'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </p>
              <div className="hero6-thq-actions-elm">
                <button className="thq-button-filled hero6-thq-button-elm1">
                  <span className="thq-body-small">
                    {props.action1 ?? (
                      <Fragment>
                        <span className="hero6-text1">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_V-_JCX'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
                <button className="thq-button-outline hero6-thq-button-elm2">
                  <span className="thq-body-small">
                    {props.action2 ?? (
                      <Fragment>
                        <span className="hero6-text2">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_ZFDJV4'),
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
        </div>
      </div>
      <style jsx>
        {`
          .hero6-thq-max-width-elm {
            align-self: center;
          }
          .hero6-thq-hero-image-elm {
            width: 100%;
            height: auto;
            max-width: 550px;
            border-radius: var(--dl-layout-radius-radius4);
          }
          .hero6-thq-column-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .hero6-thq-content-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .hero6-thq-actions-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .hero6-text1 {
            display: inline-block;
          }
          .hero6-text2 {
            display: inline-block;
          }
          .hero6-text3 {
            display: inline-block;
          }
          .hero6-text4 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .hero6-thq-max-width-elm {
              flex-direction: column;
            }
            .hero6-thq-hero-image-elm {
              width: 100%;
              max-width: 100%;
            }
          }
          @media (max-width: 479px) {
            .hero6-thq-text-elm1 {
              text-align: center;
            }
            .hero6-thq-text-elm2 {
              text-align: center;
            }
            .hero6-thq-actions-elm {
              width: 100%;
              flex-direction: column;
            }
            .hero6-thq-button-elm1 {
              width: 100%;
            }
            .hero6-thq-button-elm2 {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

Hero6.defaultProps = {
  image1Src:
    'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDYyfHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA5MjgyNjV8MA&ixlib=rb-4.0.3&w=1400',
  image1Alt: 'Imagen principal de la página de inicio',
  action1: undefined,
  action2: undefined,
  heading1: undefined,
  content1: undefined,
}

Hero6.propTypes = {
  image1Src: PropTypes.string,
  image1Alt: PropTypes.string,
  action1: PropTypes.element,
  action2: PropTypes.element,
  heading1: PropTypes.element,
  content1: PropTypes.element,
}

export default Hero6
