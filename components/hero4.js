import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Hero4 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="hero4-thq-header13-elm">
        <video
          src={props.video1Src}
          loop
          muted
          poster={props.video1Poster}
          autoPlay
          className="hero4-video"
        ></video>
        <div className="hero4-thq-content-elm thq-section-padding">
          <div className="hero4-thq-max-width-elm thq-flex-row thq-section-max-width">
            <div className="hero4-thq-column-elm1">
              <h1 className="thq-heading-1 hero4-thq-text-elm1">
                {props.heading1 ?? (
                  <Fragment>
                    <span className="hero4-text4">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_oNnWhF'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h1>
            </div>
            <div className="hero4-thq-column-elm2">
              <p className="thq-body-large hero4-thq-text-elm2">
                {props.content1 ?? (
                  <Fragment>
                    <span className="hero4-text2">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_qgrT0k'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </p>
              <div className="hero4-thq-actions-elm">
                <button className="thq-button-filled hero4-thq-button-elm1">
                  <span className="thq-body-small">
                    {props.action1 ?? (
                      <Fragment>
                        <span className="hero4-text3">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_zA9Dol'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
                <button className="thq-button-outline hero4-thq-button-elm2">
                  <span className="thq-body-small">
                    {props.action2 ?? (
                      <Fragment>
                        <span className="hero4-text1">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_jDmkH7'),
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
          .hero4-thq-header13-elm {
            width: 100%;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .hero4-video {
            width: 100%;
            min-height: 700px;
            object-fit: cover;
          }
          .hero4-thq-content-elm {
            display: flex;
            justify-content: center;
          }
          .hero4-thq-max-width-elm {
            align-self: center;
            align-items: flex-start;
          }
          .hero4-thq-column-elm1 {
            flex: 1;
            width: auto;
            display: flex;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .hero4-thq-column-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .hero4-thq-actions-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .hero4-text1 {
            display: inline-block;
          }
          .hero4-text2 {
            display: inline-block;
          }
          .hero4-text3 {
            display: inline-block;
          }
          .hero4-text4 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .hero4-video {
              min-height: 580px;
            }
          }
          @media (max-width: 767px) {
            .hero4-video {
              min-height: 400px;
            }
            .hero4-thq-max-width-elm {
              flex-direction: column;
            }
            .hero4-thq-text-elm1 {
              text-align: center;
            }
            .hero4-thq-text-elm2 {
              text-align: center;
            }
            .hero4-thq-actions-elm {
              width: 100%;
              justify-content: center;
            }
          }
          @media (max-width: 479px) {
            .hero4-video {
              min-height: 250px;
            }
            .hero4-thq-actions-elm {
              flex-direction: column;
            }
            .hero4-thq-button-elm1 {
              width: 100%;
            }
            .hero4-thq-button-elm2 {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

Hero4.defaultProps = {
  action2: undefined,
  content1: undefined,
  action1: undefined,
  video1Poster: 'URL del póster del video de introducción',
  video1Src:
    'https://www.youtube.com/watch?v=9V4IZfx5sMI&ab_channel=LoganEdwards',
  heading1: undefined,
}

Hero4.propTypes = {
  action2: PropTypes.element,
  content1: PropTypes.element,
  action1: PropTypes.element,
  video1Poster: PropTypes.string,
  video1Src: PropTypes.string,
  heading1: PropTypes.element,
}

export default Hero4
