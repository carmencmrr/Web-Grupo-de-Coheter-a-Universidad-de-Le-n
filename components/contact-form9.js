import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const ContactForm9 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="contact-form9-thq-contact11-elm thq-section-padding">
        <div className="contact-form9-thq-max-width-elm thq-section-max-width">
          <div className="contact-form9-thq-section-title-elm thq-card">
            <span className="thq-body-small">
              {props.content2 ?? (
                <Fragment>
                  <span className="contact-form9-text2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_vsexOx'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
            <div className="contact-form9-thq-content-elm1">
              <h2 className="thq-heading-2">
                {props.heading1 ?? (
                  <Fragment>
                    <span className="contact-form9-text7">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_aesxmI'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h2>
              <p className="thq-body-large">
                {props.content1 ?? (
                  <Fragment>
                    <span className="contact-form9-text5">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_uS4SKd'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </p>
            </div>
          </div>
          <div className="contact-form9-thq-content-elm2">
            <form
              data-form-id="0aa78a31-b255-4eaf-9ee4-87c7950f41cf"
              className="contact-form9-form thq-card"
            >
              <div className="contact-form9-thq-input-elm1">
                <label htmlFor="contact-form-9-name" className="thq-body-small">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_xb3WjM'),
                    }}
                  ></span>
                </label>
                <input
                  type="text"
                  id="contact-form-9-name"
                  name="contact-form-9-name"
                  placeholder="Full Name"
                  data-form-field-id="contact-form-9-name"
                  className="thq-input"
                />
              </div>
              <div className="contact-form9-thq-input-elm2">
                <label
                  htmlFor="contact-form-9-email"
                  className="thq-body-small"
                >
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_9tGixK'),
                    }}
                  ></span>
                </label>
                <input
                  type="text"
                  id="contact-form-9-email"
                  name="contact-form-9-email"
                  required
                  placeholder="Email"
                  data-form-field-id="contact-form-9-email"
                  className="thq-input"
                />
              </div>
              <div className="contact-form9-container">
                <div className="contact-form9-thq-input-elm3">
                  <label
                    htmlFor="contact-form-9-options"
                    className="thq-body-small"
                  >
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_En2CNb'),
                      }}
                    ></span>
                  </label>
                  <select
                    id="contact-form-9-options"
                    name="contact-form-9-options"
                    placeholder="Select one"
                    data-form-field-id="contact-form-9-options"
                    className="thq-select"
                  >
                    <option value="Option 1">
                      {translate.raw('text_QBhJ3H')}
                    </option>
                    <option value="Option 1">
                      {translate.raw('text_jtISV5')}
                    </option>
                    <option value="Option 1">
                      {translate.raw('text_iS85fN')}
                    </option>
                    <option value="Option 2">
                      {translate.raw('text_JVLYUQ')}
                    </option>
                    <option value="Option 3">
                      {translate.raw('text_P8zsHm')}
                    </option>
                  </select>
                </div>
              </div>
              <div className="contact-form9-thq-input-elm4">
                <label
                  htmlFor="contact-form-9-message"
                  className="thq-body-small"
                >
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_YMf_B3'),
                    }}
                  ></span>
                </label>
                <textarea
                  id="contact-form-9-message"
                  name="contact-form-9-message"
                  rows="3"
                  placeholder="Enter your message"
                  data-form-field-id="contact-form-9-message"
                  className="thq-input"
                ></textarea>
              </div>
              <div className="contact-form9-thq-checkbox-elm">
                <input
                  type="checkbox"
                  id="contact-form-9-check"
                  name="contact-form-9-check"
                  defaultChecked={false}
                  required
                  defaultChecked
                  data-form-field-id="contact-form-9-check"
                  className="thq-checkbox"
                />
                <label
                  htmlFor="contact-form-9-check"
                  className="thq-body-small"
                >
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_pAtWw_'),
                    }}
                  ></span>
                </label>
              </div>
              <button
                name="button 1vduao5xz"
                type="submit"
                className="thq-button-filled"
              >
                <span className="thq-body-small">
                  {props.action ?? (
                    <Fragment>
                      <span className="contact-form9-text3">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_2pXdXD'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
              </button>
            </form>
            <div className="contact-form9-thq-content-elm3 thq-card">
              <div className="contact-form9-thq-row-elm1 thq-flex-row">
                <div className="contact-form9-thq-content-elm4">
                  <svg
                    viewBox="0 0 1024 1024"
                    className="contact-form9-icon1 thq-icon-small"
                  >
                    <path d="M854 342v-86l-342 214-342-214v86l342 212zM854 170q34 0 59 26t25 60v512q0 34-25 60t-59 26h-684q-34 0-59-26t-25-60v-512q0-34 25-60t59-26h684z"></path>
                  </svg>
                  <div className="contact-form9-thq-contact-info-elm1">
                    <h3 className="thq-heading-3">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_iFRuEv'),
                        }}
                      ></span>
                    </h3>
                    <span className="thq-body-small">
                      {props.email ?? (
                        <Fragment>
                          <span className="contact-form9-text4">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_8u0NK_'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                </div>
                <div className="contact-form9-thq-content-elm5">
                  <svg
                    viewBox="0 0 1024 1024"
                    className="contact-form9-icon3 thq-icon-small"
                  >
                    <path d="M282 460q96 186 282 282l94-94q20-20 44-10 72 24 152 24 18 0 30 12t12 30v150q0 18-12 30t-30 12q-300 0-513-213t-213-513q0-18 12-30t30-12h150q18 0 30 12t12 30q0 80 24 152 8 26-10 44z"></path>
                  </svg>
                  <div className="contact-form9-thq-contact-info-elm2">
                    <h3 className="thq-heading-3">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_M-wctC'),
                        }}
                      ></span>
                    </h3>
                    <span className="thq-body-small">
                      {props.phone ?? (
                        <Fragment>
                          <span className="contact-form9-text6">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_ex-vPW'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                </div>
              </div>
              <div className="thq-flex-row contact-form9-thq-row-elm2">
                <div className="contact-form9-thq-content-elm6">
                  <svg
                    viewBox="0 0 1024 1024"
                    className="contact-form9-icon5 thq-icon-small"
                  >
                    <path d="M512 0c-176.732 0-320 143.268-320 320 0 320 320 704 320 704s320-384 320-704c0-176.732-143.27-320-320-320zM512 512c-106.040 0-192-85.96-192-192s85.96-192 192-192 192 85.96 192 192-85.96 192-192 192z"></path>
                  </svg>
                  <div className="contact-form9-thq-contact-info-elm3">
                    <h3 className="thq-heading-3">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_Ulztzo'),
                        }}
                      ></span>
                    </h3>
                    <span className="thq-body-small">
                      {props.address ?? (
                        <Fragment>
                          <span className="contact-form9-text1">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_2NJedf'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                </div>
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.imageAlt}
                  src={props.imageSrc}
                  className="contact-form9-image thq-img-ratio-1-1"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .contact-form9-thq-contact11-elm {
            gap: var(--dl-layout-space-threeunits);
            display: flex;
            overflow: hidden;
            position: relative;
            flex-direction: column;
          }
          .contact-form9-thq-max-width-elm {
            display: flex;
            flex-direction: column;
          }
          .contact-form9-thq-section-title-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
            flex-direction: column;
          }
          .contact-form9-thq-content-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact-form9-thq-content-elm2 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
          }
          .contact-form9-form {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .contact-form9-thq-input-elm1 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact-form9-thq-input-elm2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact-form9-container {
            flex: 0 0 auto;
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact-form9-thq-input-elm3 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact-form9-thq-input-elm4 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact-form9-thq-checkbox-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: center;
          }
          .contact-form9-thq-content-elm3 {
            flex: 1;
            align-items: stretch;
          }
          .contact-form9-thq-row-elm1 {
            align-items: flex-start;
          }
          .contact-form9-thq-content-elm4 {
            flex: 1;
          }
          .contact-form9-icon1 {
            width: 32px;
            height: 32px;
          }
          .contact-form9-thq-contact-info-elm1 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact-form9-thq-content-elm5 {
            flex: 1;
          }
          .contact-form9-icon3 {
            width: 32px;
            height: 32px;
          }
          .contact-form9-thq-contact-info-elm2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact-form9-thq-content-elm6 {
            flex: 1;
          }
          .contact-form9-icon5 {
            width: 32px;
            height: 32px;
          }
          .contact-form9-thq-contact-info-elm3 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact-form9-image {
            flex: 1;
            width: 50%;
          }
          .contact-form9-text1 {
            display: inline-block;
          }
          .contact-form9-text2 {
            display: inline-block;
          }
          .contact-form9-text3 {
            display: inline-block;
          }
          .contact-form9-text4 {
            display: inline-block;
          }
          .contact-form9-text5 {
            display: inline-block;
          }
          .contact-form9-text6 {
            display: inline-block;
          }
          .contact-form9-text7 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .contact-form9-form {
              width: 50%;
            }
            .contact-form9-container {
              gap: var(--dl-layout-space-twounits);
              width: 100%;
              flex-direction: row;
            }
            .contact-form9-thq-input-elm3 {
              gap: var(--dl-layout-space-halfunit);
              width: 100%;
              flex-direction: column;
            }
            .contact-form9-thq-content-elm3 {
              width: 50%;
            }
            .contact-form9-thq-content-elm4 {
              width: 50%;
            }
            .contact-form9-thq-contact-info-elm1 {
              width: 50%;
            }
            .contact-form9-thq-content-elm5 {
              width: 50%;
            }
            .contact-form9-thq-row-elm2 {
              width: 100%;
              align-items: flex-start;
            }
          }
          @media (max-width: 767px) {
            .contact-form9-thq-input-elm3 {
              width: 100%;
            }
            .contact-form9-thq-row-elm2 {
              width: 100%;
            }
          }
          @media (max-width: 479px) {
            .contact-form9-thq-content-elm2 {
              flex-direction: column;
            }
            .contact-form9-form {
              width: 100%;
            }
            .contact-form9-thq-input-elm3 {
              width: 100%;
            }
            .contact-form9-thq-content-elm3 {
              width: 100%;
            }
            .contact-form9-thq-row-elm1 {
              flex-direction: column;
            }
            .contact-form9-thq-content-elm4 {
              width: 100%;
            }
            .contact-form9-thq-content-elm5 {
              width: 100%;
            }
            .contact-form9-thq-row-elm2 {
              width: 100%;
              flex-direction: column;
            }
            .contact-form9-image {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

ContactForm9.defaultProps = {
  imageSrc:
    'https://images.unsplash.com/photo-1574169208507-84376144848b?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDN8fGFic3RyYWN0fGVufDB8fHx8MTcxMDg3MDkzMHww&ixlib=rb-4.0.3&w=1400',
  address: undefined,
  content2: undefined,
  action: undefined,
  email: undefined,
  imageAlt: 'Imagen de contacto',
  content1: undefined,
  phone: undefined,
  heading1: undefined,
}

ContactForm9.propTypes = {
  imageSrc: PropTypes.string,
  address: PropTypes.element,
  content2: PropTypes.element,
  action: PropTypes.element,
  email: PropTypes.element,
  imageAlt: PropTypes.string,
  content1: PropTypes.element,
  phone: PropTypes.element,
  heading1: PropTypes.element,
}

export default ContactForm9
