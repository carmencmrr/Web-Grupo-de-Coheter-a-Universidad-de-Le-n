import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Contact1 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="contact1-thq-contact20-elm thq-section-padding">
        <h1 className="contact1-thq-text-elm1 thq-heading-2">
          {props.sectionTitle ?? (
            <Fragment>
              <span className="contact1-text1">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_W-jvx3'),
                  }}
                ></span>
              </span>
            </Fragment>
          )}
        </h1>
        <div className="contact1-thq-max-width-elm thq-section-max-width">
          <div className="contact1-thq-content-elm1">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              className="contact1-icon10"
            >
              <defs>
                <mask id="ipSInstagram0">
                  <g fill="none">
                    <path
                      d="M34 6H14a8 8 0 0 0-8 8v20a8 8 0 0 0 8 8h20a8 8 0 0 0 8-8V14a8 8 0 0 0-8-8Z"
                      fill="#fff"
                      stroke="#fff"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M24 32a8 8 0 1 0 0-16a8 8 0 0 0 0 16Z"
                      fill="#000"
                      stroke="#000"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M35 15a2 2 0 1 0 0-4a2 2 0 0 0 0 4"
                      fill="#000"
                    ></path>
                  </g>
                </mask>
              </defs>
              <path
                d="M0 0h48v48H0z"
                fill="currentColor"
                mask="url(#ipSInstagram0)"
              ></path>
            </svg>
            <div className="contact1-thq-contact-info-elm1">
              <div className="contact1-thq-content-elm2">
                <h1 className="contact1-thq-text-elm2 thq-heading-3">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_p-weDe'),
                    }}
                  ></span>
                </h1>
              </div>
              <h1 className="contact1-thq-email-elm1 thq-body-small">
                {props.email1 ?? (
                  <Fragment>
                    <span className="contact1-text4">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_ecrITf'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h1>
            </div>
          </div>
          <div className="contact1-thq-content-elm3">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              className="contact1-icon18"
            >
              <g fill="currentColor" stroke="currentColor" strokeWidth="4">
                <circle r="4" cx="9" cy="8"></circle>
                <path
                  d="M5 18h8v25H5zm16 9.5V43h7V29c0-2.5 1.5-4.5 4-4.5s4 2.5 4 4.5v14h7V27.5c0-3-3.5-9.5-11-9.5s-11 6.5-11 9.5Z"
                  strokeLinejoin="round"
                ></path>
              </g>
            </svg>
            <div className="contact1-thq-contact-info-elm2">
              <div className="contact1-thq-content-elm4">
                <h1 className="contact1-thq-text-elm3 thq-heading-3">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_8w0ENw'),
                    }}
                  ></span>
                </h1>
                <h1 className="contact1-thq-email-elm2 thq-body-small">
                  {props.email13 ?? (
                    <Fragment>
                      <span className="contact1-text3">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_mg2NOi'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </h1>
              </div>
            </div>
          </div>
          <div className="contact1-thq-content-elm5">
            <svg
              viewBox="0 0 1024 1024"
              className="thq-icon-medium contact1-icon22"
            >
              <path d="M282 460q96 186 282 282l94-94q20-20 44-10 72 24 152 24 18 0 30 12t12 30v150q0 18-12 30t-30 12q-300 0-513-213t-213-513q0-18 12-30t30-12h150q18 0 30 12t12 30q0 80 24 152 8 26-10 44z"></path>
            </svg>
            <div className="contact1-thq-contact-info-elm3">
              <div className="contact1-thq-content-elm6">
                <h1 className="contact1-thq-text-elm4 thq-heading-3">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_KeCpwp'),
                    }}
                  ></span>
                </h1>
              </div>
              <h3 className="contact1-thq-phone-elm thq-body-small">
                {props.phone1 ?? (
                  <Fragment>
                    <span className="contact1-text2">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_RbO_lk'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h3>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .contact1-thq-contact20-elm {
            gap: var(--dl-layout-space-threeunits);
            display: flex;
            overflow: hidden;
            position: relative;
            flex-direction: column;
          }
          .contact1-thq-text-elm1 {
            text-align: center;
            font-family: 'Arial Black';
          }
          .contact1-thq-max-width-elm {
            gap: var(--dl-layout-space-threeunits);
            display: flex;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .contact1-thq-content-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .contact1-thq-contact-info-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .contact1-thq-content-elm2 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .contact1-thq-text-elm2 {
            color: var(--dl-color-theme-secondary1);
            align-self: stretch;
            text-align: center;
            font-family: 'Montserrat';
          }
          .contact1-thq-email-elm1 {
            text-align: center;
            font-family: 'Arial Black';
          }
          .contact1-thq-content-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .contact1-thq-contact-info-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .contact1-thq-content-elm4 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .contact1-thq-text-elm3 {
            fill: var(--dl-color-theme-secondary1);
            color: var(--dl-color-theme-secondary1);
            align-self: stretch;
            text-align: center;
            font-family: 'Montserrat';
          }
          .contact1-thq-email-elm2 {
            fill: var(--dl-color-theme-secondary1);
            color: var(--dl-color-theme-secondary1);
            text-align: center;
            font-family: 'Arial Black';
          }
          .contact1-thq-content-elm5 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .contact1-thq-contact-info-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .contact1-thq-content-elm6 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .contact1-thq-text-elm4 {
            fill: var(--dl-color-theme-secondary1);
            color: var(--dl-color-theme-secondary1);
            align-self: stretch;
            text-align: center;
            font-family: 'Montserrat';
          }
          .contact1-thq-phone-elm {
            fill: var(--dl-color-theme-secondary1);
            color: var(--dl-color-theme-secondary1);
            text-align: center;
            font-family: 'Arial Black';
          }
          .contact1-text1 {
            color: var(--dl-color-theme-secondary1);
            display: inline-block;
            font-family: 'Montserrat';
          }
          .contact1-text2 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .contact1-text3 {
            display: inline-block;
          }
          .contact1-text4 {
            color: var(--dl-color-theme-secondary1);
            display: inline-block;
          }
          @media (max-width: 1600px) {
            .contact1-thq-text-elm1 {
              width: var(--dl-layout-size-maxwidth);
              height: 112px;
            }
            .contact1-thq-content-elm1 {
              width: 465px;
              height: 204px;
            }
            .contact1-icon10 {
              width: 111px;
              height: 76px;
            }
            .contact1-thq-email-elm1 {
              font-style: italic;
              font-weight: 800;
              line-height: var(--dl-layout-size-xsmall);
            }
            .contact1-icon18 {
              width: 82px;
              height: 78px;
              margin-bottom: 0px;
            }
            .contact1-thq-contact-info-elm2 {
              padding-top: 0px;
            }
            .contact1-thq-email-elm2 {
              font-style: italic;
              font-weight: 800;
              line-height: var(--dl-layout-size-xsmall);
            }
            .contact1-icon22 {
              width: 91px;
              height: 80px;
            }
            .contact1-text1 {
              color: var(--dl-color-theme-neutral-dark);
              font-size: 50px;
            }
          }
          @media (max-width: 767px) {
            .contact1-thq-text-elm1 {
              text-align: center;
            }
            .contact1-thq-max-width-elm {
              flex-direction: column;
            }
          }
        `}
      </style>
    </>
  )
}

Contact1.defaultProps = {
  sectionTitle: undefined,
  phone1: undefined,
  email13: undefined,
  email1: undefined,
}

Contact1.propTypes = {
  sectionTitle: PropTypes.element,
  phone1: PropTypes.element,
  email13: PropTypes.element,
  email1: PropTypes.element,
}

export default Contact1
