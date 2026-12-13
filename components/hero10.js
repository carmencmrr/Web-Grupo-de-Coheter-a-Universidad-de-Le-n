import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Hero10 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className={`hero10-thq-container-elm ${props.rootClassName} `}>
        <div className="hero10-thq-column-elm thq-section-padding">
          <div className="hero10-thq-content-elm">
            <h1 className="thq-heading-1 hero10-thq-heading1-elm">
              {props.heading1 ?? (
                <Fragment>
                  <span className="hero10-text4">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_pV92mK'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </h1>
            <p className="thq-body-large hero10-thq-content1-elm">
              {props.content1 ?? (
                <Fragment>
                  <span className="hero10-text2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_VSaELu'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </p>
            <div className="hero10-thq-actions-elm">
              <button className="thq-button-filled hero10-thq-button-elm1">
                <span>
                  {props.action1 ?? (
                    <Fragment>
                      <span className="hero10-text1">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_JDip0Z'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
              </button>
              <button className="thq-button-outline hero10-thq-button-elm2">
                <span>
                  {props.action2 ?? (
                    <Fragment>
                      <span className="hero10-text3">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_qwBXW7'),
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
        <img
          loading="lazy"
          decoding="async"
          alt={props.image1Alt}
          src={props.image1Src}
          className="hero10-thq-image1-elm"
        />
      </div>
      <style jsx>
        {`
          .hero10-thq-container-elm {
            display: flex;
            overflow: hidden;
            position: relative;
            align-items: center;
          }
          .hero10-thq-column-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            height: 100%;
            align-items: flex-start;
            flex-direction: column;
            justify-content: center;
          }
          .hero10-thq-content-elm {
            gap: 24px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .hero10-thq-actions-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .hero10-thq-image1-elm {
            flex: 1;
            width: 100%;
          }
          .hero10-text1 {
            display: inline-block;
          }
          .hero10-text2 {
            display: inline-block;
          }
          .hero10-text3 {
            display: inline-block;
          }
          .hero10-text4 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .hero10-thq-container-elm {
              flex-direction: column;
            }
            .hero10-thq-content-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
          }
          @media (max-width: 767px) {
            .hero10-thq-heading1-elm {
              text-align: center;
            }
            .hero10-thq-content1-elm {
              text-align: center;
            }
            .hero10-thq-actions-elm {
              width: 100%;
              justify-content: center;
            }
          }
          @media (max-width: 479px) {
            .hero10-thq-heading1-elm {
              text-align: center;
            }
            .hero10-thq-content1-elm {
              text-align: center;
            }
            .hero10-thq-actions-elm {
              flex-direction: column;
            }
            .hero10-thq-button-elm1 {
              width: 100%;
            }
            .hero10-thq-button-elm2 {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

Hero10.defaultProps = {
  action1: undefined,
  image1Alt: 'Imagen de bienvenida',
  rootClassName: '',
  image1Src:
    'https://images.unsplash.com/photo-1484589065579-248aad0d8b13?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDM1fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=200',
  content1: undefined,
  action2: undefined,
  heading1: undefined,
}

Hero10.propTypes = {
  action1: PropTypes.element,
  image1Alt: PropTypes.string,
  rootClassName: PropTypes.string,
  image1Src: PropTypes.string,
  content1: PropTypes.element,
  action2: PropTypes.element,
  heading1: PropTypes.element,
}

export default Hero10
