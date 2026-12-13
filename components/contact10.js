import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Contact10 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="contact10-container10 thq-section-padding">
        <div className="contact10-thq-max-width-elm1 thq-section-max-width">
          <div className="contact10-thq-content-elm1 thq-flex-row">
            <div className="contact10-thq-content-elm2"></div>
          </div>
          <div className="contact10-thq-content-elm3 thq-flex-row">
            <div className="contact10-container11">
              <div className="contact10-container12"></div>
            </div>
            <div className="contact10-container13">
              <div className="contact10-container14"></div>
            </div>
          </div>
        </div>
        <div className="contact10-container15">
          <div className="contact10-container16">
            <h3 className="contact10-text1 thq-heading-3">
              {props.location122 ?? (
                <Fragment>
                  <span className="contact10-text4">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_1h_3Je'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </h3>
            <p className="thq-body-large">
              {props.location1Description22 ?? (
                <Fragment>
                  <span className="contact10-text3">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_Edb23a'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </p>
            <div className="contact10-container17"></div>
          </div>
        </div>
        <div className="contact10-thq-max-width-elm2 thq-section-max-width">
          <div className="contact10-thq-content-elm4 thq-flex-row">
            <div className="contact10-thq-content-elm5"></div>
          </div>
          <div className="contact10-thq-content-elm6 thq-flex-row">
            <div className="contact10-container18">
              <div className="contact10-container19"></div>
            </div>
            <div className="contact10-container20">
              <div className="contact10-container21"></div>
            </div>
          </div>
        </div>
        <div className="contact10-container22">
          <div className="contact10-container23">
            <div className="contact10-container24"></div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .contact10-container10 {
            display: flex;
            position: relative;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact10-thq-max-width-elm1 {
            align-self: center;
          }
          .contact10-thq-content-elm1 {
            width: 100%;
            margin-bottom: var(--dl-layout-space-threeunits);
            justify-content: flex-start;
          }
          .contact10-thq-content-elm2 {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact10-thq-content-elm3 {
            width: 100%;
            align-items: flex-start;
            flex-direction: row;
            justify-content: space-between;
          }
          .contact10-container11 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: space-between;
            flex-direction: column;
          }
          .contact10-container12 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .contact10-container13 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: space-between;
            flex-direction: column;
          }
          .contact10-container14 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .contact10-container15 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: space-between;
            flex-direction: column;
          }
          .contact10-container16 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .contact10-text1 {
            text-align: center;
          }
          .contact10-container17 {
            flex: 0 0 auto;
            width: 100%;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            height: 100%;
            display: flex;
            align-items: flex-start;
            justify-content: center;
          }
          .contact10-thq-max-width-elm2 {
            align-self: center;
          }
          .contact10-thq-content-elm4 {
            width: 100%;
            margin-bottom: var(--dl-layout-space-threeunits);
            justify-content: flex-start;
          }
          .contact10-thq-content-elm5 {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact10-thq-content-elm6 {
            width: 100%;
            align-items: flex-start;
            flex-direction: row;
            justify-content: space-between;
          }
          .contact10-container18 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: space-between;
            flex-direction: column;
          }
          .contact10-container19 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .contact10-container20 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: space-between;
            flex-direction: column;
          }
          .contact10-container21 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .contact10-container22 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: space-between;
            flex-direction: column;
          }
          .contact10-container23 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .contact10-container24 {
            flex: 0 0 auto;
            width: 100%;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            height: 100%;
            display: flex;
            align-items: flex-start;
            justify-content: center;
          }
          .contact10-text3 {
            display: inline-block;
          }
          .contact10-text4 {
            display: inline-block;
          }
          @media (max-width: 1600px) {
            .contact10-thq-max-width-elm1 {
              width: 556px;
            }
            .contact10-thq-content-elm3 {
              width: 583px;
            }
            .contact10-container15 {
              width: 624px;
              height: 316px;
            }
            .contact10-container17 {
              width: 413px;
              height: 144px;
            }
            .contact10-thq-max-width-elm2 {
              width: 556px;
            }
            .contact10-thq-content-elm6 {
              width: 583px;
            }
            .contact10-container22 {
              width: 624px;
              height: 316px;
            }
            .contact10-container24 {
              width: 413px;
              height: 144px;
            }
          }
          @media (max-width: 991px) {
            .contact10-thq-content-elm1 {
              align-items: flex-start;
              justify-content: flex-start;
            }
            .contact10-thq-content-elm3 {
              position: relative;
              align-items: center;
              flex-direction: column;
            }
            .contact10-thq-content-elm4 {
              align-items: flex-start;
              justify-content: flex-start;
            }
            .contact10-thq-content-elm6 {
              position: relative;
              align-items: center;
              flex-direction: column;
            }
          }
          @media (max-width: 767px) {
            .contact10-thq-content-elm1 {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
            .contact10-thq-content-elm4 {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
          }
        `}
      </style>
    </>
  )
}

Contact10.defaultProps = {
  location1Description22: undefined,
  location122: undefined,
}

Contact10.propTypes = {
  location1Description22: PropTypes.element,
  location122: PropTypes.element,
}

export default Contact10
