import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Contact5 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="contact5-container thq-section-padding">
        <div className="contact5-thq-max-width-elm thq-section-max-width">
          <div className="contact5-thq-section-title-elm">
            <div className="contact5-thq-content-elm1">
              <h2 className="thq-heading-2">
                {props.heading1 ?? (
                  <Fragment>
                    <span className="contact5-text1">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_maVqOu'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h2>
              <p className="thq-body-large">
                {props.content1 ?? (
                  <Fragment>
                    <span className="contact5-text7">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_b9KXBs'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </p>
            </div>
          </div>
          <div className="contact5-thq-content-elm2 thq-flex-row">
            <div className="contact5-thq-content-elm3">
              <div className="contact5-thq-content-elm4">
                <svg viewBox="0 0 1024 1024" className="thq-icon-medium">
                  <path d="M854 342v-86l-342 214-342-214v86l342 212zM854 170q34 0 59 26t25 60v512q0 34-25 60t-59 26h-684q-34 0-59-26t-25-60v-512q0-34 25-60t59-26h684z"></path>
                </svg>
                <div className="contact5-thq-contact-info-elm1">
                  <h3 className="contact5-thq-text-elm3 thq-heading-3">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_jMIee9'),
                      }}
                    ></span>
                  </h3>
                  <p className="thq-body-large">
                    {props.content2 ?? (
                      <Fragment>
                        <span className="contact5-text4">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_3zEfDs'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </p>
                  <span className="thq-body-small">
                    {props.email ?? (
                      <Fragment>
                        <span className="contact5-text3">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_US6w9i'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </div>
              </div>
              <div className="contact5-thq-content-elm5">
                <svg viewBox="0 0 1024 1024" className="thq-icon-medium">
                  <path d="M282 460q96 186 282 282l94-94q20-20 44-10 72 24 152 24 18 0 30 12t12 30v150q0 18-12 30t-30 12q-300 0-513-213t-213-513q0-18 12-30t30-12h150q18 0 30 12t12 30q0 80 24 152 8 26-10 44z"></path>
                </svg>
                <div className="contact5-thq-contact-info-elm2">
                  <h3 className="contact5-thq-text-elm5 thq-heading-3">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_hSaqnc'),
                      }}
                    ></span>
                  </h3>
                  <p className="thq-body-large">
                    {props.content3 ?? (
                      <Fragment>
                        <span className="contact5-text5">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_AhgbBu'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </p>
                  <span className="thq-body-small">
                    {props.phone1 ?? (
                      <Fragment>
                        <span className="contact5-text2">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_-cp7SC'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </div>
              </div>
              <div className="contact5-thq-content-elm6">
                <svg viewBox="0 0 1024 1024" className="thq-icon-medium">
                  <path d="M512 0c-176.732 0-320 143.268-320 320 0 320 320 704 320 704s320-384 320-704c0-176.732-143.27-320-320-320zM512 512c-106.040 0-192-85.96-192-192s85.96-192 192-192 192 85.96 192 192-85.96 192-192 192z"></path>
                </svg>
                <div className="contact5-thq-contact-info-elm3">
                  <h3 className="contact5-thq-text-elm8 thq-heading-3">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_MwG3Cj'),
                      }}
                    ></span>
                  </h3>
                  <p className="thq-body-large">
                    {props.content5 ?? (
                      <Fragment>
                        <span className="contact5-text8">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_WWQ6v6'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </p>
                  <span className="thq-body-small">
                    {props.address1 ?? (
                      <Fragment>
                        <span className="contact5-text6">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_laHVRE'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </div>
              </div>
            </div>
            <img
              loading="lazy"
              decoding="async"
              alt={props.imageAlt}
              src={props.imageSrc}
              className="contact5-image thq-img-ratio-1-1"
            />
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .contact5-container {
            display: flex;
            position: relative;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact5-thq-max-width-elm {
            align-self: center;
          }
          .contact5-thq-section-title-elm {
            width: 100%;
            margin-bottom: var(--dl-layout-space-threeunits);
          }
          .contact5-thq-content-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact5-thq-content-elm2 {
            width: 100%;
            align-items: center;
            flex-direction: row;
            justify-content: space-between;
          }
          .contact5-thq-content-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact5-thq-content-elm4 {
            gap: 16px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact5-thq-contact-info-elm1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact5-thq-text-elm3 {
            align-self: flex-start;
            text-align: center;
          }
          .contact5-thq-content-elm5 {
            gap: 16px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact5-thq-contact-info-elm2 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact5-thq-text-elm5 {
            align-self: flex-start;
            text-align: center;
          }
          .contact5-thq-content-elm6 {
            gap: 16px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact5-thq-contact-info-elm3 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact5-thq-text-elm8 {
            align-self: flex-start;
            text-align: center;
          }
          .contact5-image {
            max-width: 767px;
          }
          .contact5-text1 {
            display: inline-block;
          }
          .contact5-text2 {
            display: inline-block;
          }
          .contact5-text3 {
            display: inline-block;
          }
          .contact5-text4 {
            display: inline-block;
          }
          .contact5-text5 {
            display: inline-block;
          }
          .contact5-text6 {
            display: inline-block;
          }
          .contact5-text7 {
            display: inline-block;
          }
          .contact5-text8 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .contact5-thq-content-elm2 {
              position: relative;
              align-items: flex-start;
              flex-direction: column;
            }
          }
        `}
      </style>
    </>
  )
}

Contact5.defaultProps = {
  imageAlt: 'Icono de contacto',
  heading1: undefined,
  phone1: undefined,
  email: undefined,
  content2: undefined,
  content3: undefined,
  address1: undefined,
  content1: undefined,
  content5: undefined,
  imageSrc:
    'https://images.unsplash.com/photo-1721069662098-f2031c2319b8?ixid=M3w5MTMyMXwwfDF8YWxsfDIyfHx8fHx8Mnx8MTcyMTE0NDMwMHw&ixlib=rb-4.0.3&w=800',
}

Contact5.propTypes = {
  imageAlt: PropTypes.string,
  heading1: PropTypes.element,
  phone1: PropTypes.element,
  email: PropTypes.element,
  content2: PropTypes.element,
  content3: PropTypes.element,
  address1: PropTypes.element,
  content1: PropTypes.element,
  content5: PropTypes.element,
  imageSrc: PropTypes.string,
}

export default Contact5
