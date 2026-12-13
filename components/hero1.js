import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Hero1 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className={`thq-section-padding ${props.rootClassName} `}>
        <div className="hero1-thq-max-width-elm thq-section-max-width">
          <div className="thq-flex-row hero1-thq-container-elm">
            <div className="hero1-thq-column-elm">
              <div className="hero1-thq-content-elm">
                <h1 className="thq-heading-1 hero1-thq-heading1-elm">
                  {props.heading1 ?? (
                    <Fragment>
                      <span className="hero1-text4">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_Z9k5Ug'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </h1>
                <p className="thq-body-large hero1-thq-content1-elm">
                  {props.content1 ?? (
                    <Fragment>
                      <span className="hero1-text1">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_85KWwp'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </p>
              </div>
              <div className="hero1-thq-actions-elm">
                <button className="thq-button-filled hero1-thq-button-elm1">
                  <span className="thq-body-small">
                    {props.action1 ?? (
                      <Fragment>
                        <span className="hero1-text3">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_WpSerm'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
                <button className="thq-button-outline hero1-thq-button-elm2">
                  <span className="thq-body-small">
                    {props.action2 ?? (
                      <Fragment>
                        <span className="hero1-text2">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_LF9eyq'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
              </div>
            </div>
            <div className="hero1-container">
              <img
                loading="lazy"
                decoding="async"
                alt={props.image1Alt}
                src={props.image1Src}
                className="hero1-thq-image1-elm thq-img-ratio-4-3"
              />
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .hero1-thq-max-width-elm {
            display: flex;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .hero1-thq-column-elm {
            gap: 24px;
            flex: 1;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .hero1-thq-content-elm {
            gap: 24px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .hero1-thq-actions-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .hero1-container {
            flex: 1;
            display: flex;
            position: relative;
            align-items: center;
            padding-top: 35%;
            justify-content: flex-start;
          }
          .hero1-thq-image1-elm {
            left: 0px;
            width: 100%;
            bottom: 0px;
            height: 100%;
            position: absolute;
            flex-grow: 1;
            object-fit: cover;
          }
          .hero1-text1 {
            display: inline-block;
          }
          .hero1-text2 {
            display: inline-block;
          }
          .hero1-text3 {
            display: inline-block;
          }
          .hero1-text4 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .hero1-thq-container-elm {
              flex-direction: column;
            }
            .hero1-container {
              width: 100%;
              padding-top: 56.25%;
            }
          }
          @media (max-width: 767px) {
            .hero1-thq-heading1-elm {
              text-align: center;
            }
            .hero1-thq-content1-elm {
              text-align: center;
            }
            .hero1-thq-actions-elm {
              width: 100%;
              justify-content: center;
            }
            .hero1-thq-image1-elm {
              width: 100%;
            }
          }
          @media (max-width: 479px) {
            .hero1-thq-actions-elm {
              flex-direction: column;
            }
            .hero1-thq-button-elm1 {
              width: 100%;
            }
            .hero1-thq-button-elm2 {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

Hero1.defaultProps = {
  image1Alt: 'PlaceholderImage1314',
  rootClassName: '',
  content1: undefined,
  image1Src:
    'https://images.unsplash.com/photo-1618004912476-29818d81ae2e?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDc2fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA5Mjg2MTV8MA&ixlib=rb-4.0.3&w=1400',
  action2: undefined,
  action1: undefined,
  heading1: undefined,
}

Hero1.propTypes = {
  image1Alt: PropTypes.string,
  rootClassName: PropTypes.string,
  content1: PropTypes.element,
  image1Src: PropTypes.string,
  action2: PropTypes.element,
  action1: PropTypes.element,
  heading1: PropTypes.element,
}

export default Hero1
