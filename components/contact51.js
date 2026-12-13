import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Contact51 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="contact51-container thq-section-padding">
        <div className="contact51-thq-max-width-elm thq-section-max-width">
          <div className="contact51-thq-section-title-elm">
            <div className="contact51-thq-content-elm1">
              <h2 className="thq-heading-2">
                {props.heading1 ?? (
                  <Fragment>
                    <span className="contact51-text5">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_p-iO1h'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h2>
              <p className="thq-body-large">
                {props.content1 ?? (
                  <Fragment>
                    <span className="contact51-text8">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_2Pt3b_'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </p>
            </div>
          </div>
          <div className="contact51-thq-content-elm2 thq-flex-row">
            <div className="contact51-thq-content-elm3">
              <div className="contact51-thq-content-elm4">
                <svg viewBox="0 0 1024 1024" className="thq-icon-medium">
                  <path d="M854 342v-86l-342 214-342-214v86l342 212zM854 170q34 0 59 26t25 60v512q0 34-25 60t-59 26h-684q-34 0-59-26t-25-60v-512q0-34 25-60t59-26h684z"></path>
                </svg>
                <div className="contact51-thq-contact-info-elm1">
                  <h3 className="contact51-thq-text-elm3 thq-heading-3">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_Ldjm_f'),
                      }}
                    ></span>
                  </h3>
                  <p className="thq-body-large">
                    {props.content2 ?? (
                      <Fragment>
                        <span className="contact51-text7">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_fEW1K3'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </p>
                  <span className="thq-body-small">
                    {props.email ?? (
                      <Fragment>
                        <span className="contact51-text1">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_BxbdtS'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </div>
              </div>
              <div className="contact51-thq-content-elm5">
                <svg viewBox="0 0 1024 1024" className="thq-icon-medium">
                  <path d="M282 460q96 186 282 282l94-94q20-20 44-10 72 24 152 24 18 0 30 12t12 30v150q0 18-12 30t-30 12q-300 0-513-213t-213-513q0-18 12-30t30-12h150q18 0 30 12t12 30q0 80 24 152 8 26-10 44z"></path>
                </svg>
                <div className="contact51-thq-contact-info-elm2">
                  <h3 className="contact51-thq-text-elm5 thq-heading-3">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_zfopd5'),
                      }}
                    ></span>
                  </h3>
                  <p className="thq-body-large">
                    {props.content3 ?? (
                      <Fragment>
                        <span className="contact51-text3">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_Xp2QpX'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </p>
                  <span className="thq-body-small">
                    {props.phone1 ?? (
                      <Fragment>
                        <span className="contact51-text2">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_yFo9LZ'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </div>
              </div>
              <div className="contact51-thq-content-elm6">
                <svg viewBox="0 0 1024 1024" className="thq-icon-medium">
                  <path d="M512 0c-176.732 0-320 143.268-320 320 0 320 320 704 320 704s320-384 320-704c0-176.732-143.27-320-320-320zM512 512c-106.040 0-192-85.96-192-192s85.96-192 192-192 192 85.96 192 192-85.96 192-192 192z"></path>
                </svg>
                <div className="contact51-thq-contact-info-elm3">
                  <h3 className="contact51-thq-text-elm8 thq-heading-3">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_f903NL'),
                      }}
                    ></span>
                  </h3>
                  <p className="thq-body-large">
                    {props.content5 ?? (
                      <Fragment>
                        <span className="contact51-text6">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_h-jn8W'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </p>
                  <span className="thq-body-small">
                    {props.address1 ?? (
                      <Fragment>
                        <span className="contact51-text4">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_wXy7V1'),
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
              className="contact51-image thq-img-ratio-1-1"
            />
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .contact51-container {
            display: flex;
            position: relative;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact51-thq-max-width-elm {
            align-self: center;
          }
          .contact51-thq-section-title-elm {
            width: 100%;
            margin-bottom: var(--dl-layout-space-threeunits);
          }
          .contact51-thq-content-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact51-thq-content-elm2 {
            width: 100%;
            align-items: center;
            flex-direction: row;
            justify-content: space-between;
          }
          .contact51-thq-content-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact51-thq-content-elm4 {
            gap: 16px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact51-thq-contact-info-elm1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact51-thq-text-elm3 {
            align-self: flex-start;
            text-align: center;
          }
          .contact51-thq-content-elm5 {
            gap: 16px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact51-thq-contact-info-elm2 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact51-thq-text-elm5 {
            align-self: flex-start;
            text-align: center;
          }
          .contact51-thq-content-elm6 {
            gap: 16px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact51-thq-contact-info-elm3 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact51-thq-text-elm8 {
            align-self: flex-start;
            text-align: center;
          }
          .contact51-image {
            max-width: 767px;
          }
          .contact51-text1 {
            display: inline-block;
          }
          .contact51-text2 {
            display: inline-block;
          }
          .contact51-text3 {
            display: inline-block;
          }
          .contact51-text4 {
            display: inline-block;
          }
          .contact51-text5 {
            display: inline-block;
          }
          .contact51-text6 {
            display: inline-block;
          }
          .contact51-text7 {
            display: inline-block;
          }
          .contact51-text8 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .contact51-thq-content-elm2 {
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

Contact51.defaultProps = {
  email: undefined,
  imageAlt: 'Imagen de contacto',
  phone1: undefined,
  imageSrc:
    'https://images.unsplash.com/photo-1721069662098-f2031c2319b8?ixid=M3w5MTMyMXwwfDF8YWxsfDIyfHx8fHx8Mnx8MTcyMTE0NDMwMHw&ixlib=rb-4.0.3&w=800',
  content3: undefined,
  address1: undefined,
  heading1: undefined,
  content5: undefined,
  content2: undefined,
  content1: undefined,
}

Contact51.propTypes = {
  email: PropTypes.element,
  imageAlt: PropTypes.string,
  phone1: PropTypes.element,
  imageSrc: PropTypes.string,
  content3: PropTypes.element,
  address1: PropTypes.element,
  heading1: PropTypes.element,
  content5: PropTypes.element,
  content2: PropTypes.element,
  content1: PropTypes.element,
}

export default Contact51
