import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Hero7 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="thq-section-padding">
        <div className="hero7-thq-max-width-elm thq-section-max-width">
          <div className="hero7-thq-content-elm">
            <h1 className="hero7-thq-text-elm1 thq-heading-1">
              {props.heading1 ?? (
                <Fragment>
                  <span className="hero7-text4">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_liT22x'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </h1>
            <p className="hero7-thq-text-elm2 thq-body-large">
              {props.content1 ?? (
                <Fragment>
                  <span className="hero7-text1">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_qefYyn'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </p>
            <div className="hero7-thq-actions-elm">
              <div className="hero7-container1">
                <button className="thq-button-filled hero7-thq-button-elm1">
                  <span className="hero7-thq-text-elm3 thq-body-small">
                    {props.action1 ?? (
                      <Fragment>
                        <span className="hero7-text3">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_ak2e-D'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
              </div>
              <div className="hero7-container2">
                <button className="thq-button-outline hero7-thq-button-elm2">
                  <span className="hero7-thq-text-elm4 thq-body-small">
                    {props.action2 ?? (
                      <Fragment>
                        <span className="hero7-text2">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_nevgIV'),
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
          .hero7-thq-max-width-elm {
            display: flex;
            align-self: center;
            align-items: center;
            justify-content: center;
          }
          .hero7-thq-content-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            max-width: 1000px;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .hero7-thq-text-elm1 {
            text-align: center;
          }
          .hero7-thq-text-elm2 {
            text-align: center;
          }
          .hero7-thq-actions-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .hero7-container1 {
            display: flex;
            align-items: flex-start;
          }
          .hero7-thq-text-elm3 {
            text-align: center;
          }
          .hero7-container2 {
            display: flex;
            align-items: flex-start;
          }
          .hero7-thq-text-elm4 {
            text-align: center;
          }
          .hero7-text1 {
            display: inline-block;
          }
          .hero7-text2 {
            display: inline-block;
          }
          .hero7-text3 {
            display: inline-block;
          }
          .hero7-text4 {
            display: inline-block;
          }
          @media (max-width: 479px) {
            .hero7-thq-actions-elm {
              width: 100%;
              flex-direction: column;
            }
            .hero7-container1 {
              width: 100%;
            }
            .hero7-thq-button-elm1 {
              width: 100%;
            }
            .hero7-container2 {
              width: 100%;
            }
            .hero7-thq-button-elm2 {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

Hero7.defaultProps = {
  content1: undefined,
  action2: undefined,
  action1: undefined,
  heading1: undefined,
}

Hero7.propTypes = {
  content1: PropTypes.element,
  action2: PropTypes.element,
  action1: PropTypes.element,
  heading1: PropTypes.element,
}

export default Hero7
