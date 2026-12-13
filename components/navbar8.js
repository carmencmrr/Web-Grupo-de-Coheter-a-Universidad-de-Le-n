import React, { useState, Fragment } from 'react'
import Link from 'next/link'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Navbar8 = (props) => {
  const translate = useTranslations()
  const [link5AccordionOpen, setLink5AccordionOpen] = useState(false)
  const [link5DropdownVisible, setLink5DropdownVisible] = useState(false)
  return (
    <>
      <header className={`navbar8-container1 ${props.rootClassName} `}>
        <header
          data-thq="thq-navbar"
          className="navbar8-thq-navbar-interactive-elm"
        >
          <img
            loading="eager"
            decoding="async"
            alt={props.logoAlt}
            src={props.logoSrc}
            fetchpriority="high"
            className="navbar8-thq-image1-elm"
          />
          <span className="navbar8-text10">
            {props.text ?? (
              <Fragment>
                <span className="navbar8-text13">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text__52WK5'),
                    }}
                  ></span>
                </span>
              </Fragment>
            )}
          </span>
          <div className="navbar8-container2">
            <div
              data-thq="thq-navbar-nav"
              className="navbar8-thq-desktop-menu-elm"
            >
              <nav className="navbar8-thq-links-elm1">
                <div
                  onClick={() => setLink5DropdownVisible(!link5DropdownVisible)}
                  className="navbar8-thq-link4-dropdown-trigger-elm"
                >
                  <div className="navbar8-thq-icon-container-elm1">
                    {link5DropdownVisible === true && (
                      <div className="navbar8-container3">
                        <svg viewBox="0 0 1024 1024" className="navbar8-icon10">
                          <path d="M298 426h428l-214 214z"></path>
                        </svg>
                      </div>
                    )}
                    {link5DropdownVisible === false && (
                      <div className="navbar8-container4"></div>
                    )}
                  </div>
                </div>
              </nav>
              <div className="navbar8-thq-buttons-elm1"></div>
            </div>
          </div>
          <img
            loading="eager"
            decoding="async"
            alt={props.imageAlt}
            src={props.imageSrc}
            className="navbar8-image"
          />
          <div
            data-thq="thq-burger-menu"
            className="navbar8-thq-burger-menu-elm"
          >
            <svg viewBox="0 0 1024 1024" className="navbar8-icon12">
              <path d="M128 554.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 298.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 810.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667z"></path>
            </svg>
          </div>
          <div
            data-thq="thq-mobile-menu"
            className="navbar8-thq-mobile-menu-elm"
          >
            <div className="navbar8-thq-nav-elm">
              <div className="navbar8-thq-top-elm">
                <img
                  loading="eager"
                  decoding="async"
                  alt={props.logoAlt}
                  src={props.logoSrc}
                  className="navbar8-thq-logo-elm"
                />
                <div
                  data-thq="thq-close-menu"
                  className="navbar8-thq-close-menu-elm"
                >
                  <svg viewBox="0 0 1024 1024" className="navbar8-icon14">
                    <path d="M810 274l-238 238 238 238-60 60-238-238-238 238-60-60 238-238-238-238 60-60 238 238 238-238z"></path>
                  </svg>
                </div>
              </div>
              <nav className="navbar8-thq-links-elm2">
                <Link
                  href={
                    typeof props.link1Url === 'string'
                      ? props.link1Url
                      : props.link1Url?.['url']
                  }
                >
                  <a
                    target={props.link1Url?.['newTab'] ? '_blank' : undefined}
                    rel={
                      props.link1Url?.['newTab']
                        ? 'noreferrer noopener'
                        : undefined
                    }
                    className="navbar8-link10 thq-body-small thq-link"
                  >
                    {props.link1 ?? (
                      <Fragment>
                        <span className="navbar8-text15">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_0NhJq4'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </a>
                </Link>
                <Link
                  href={
                    typeof props.link2Url === 'string'
                      ? props.link2Url
                      : props.link2Url?.['url']
                  }
                >
                  <a
                    target={props.link2Url?.['newTab'] ? '_blank' : undefined}
                    rel={
                      props.link2Url?.['newTab']
                        ? 'noreferrer noopener'
                        : undefined
                    }
                    className="thq-body-small thq-link"
                  >
                    {props.link2 ?? (
                      <Fragment>
                        <span className="navbar8-text27">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_dZ665H'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </a>
                </Link>
                <Link
                  href={
                    typeof props.link3Url === 'string'
                      ? props.link3Url
                      : props.link3Url?.['url']
                  }
                >
                  <a
                    target={props.link3Url?.['newTab'] ? '_blank' : undefined}
                    rel={
                      props.link3Url?.['newTab']
                        ? 'noreferrer noopener'
                        : undefined
                    }
                    className="navbar8-link12 thq-body-small thq-link"
                  >
                    {props.link3 ?? (
                      <Fragment>
                        <span className="navbar8-text26">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_n-QuQX'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </a>
                </Link>
                <div className="navbar8-thq-link4-accordion-elm">
                  <div
                    onClick={() => setLink5AccordionOpen(!link5AccordionOpen)}
                    className="navbar8-thq-trigger-elm"
                  >
                    <span className="thq-body-small thq-link">
                      {props.link4 ?? (
                        <Fragment>
                          <span className="navbar8-text16">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_oPAduE'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                    <div className="navbar8-thq-icon-container-elm2">
                      {link5AccordionOpen === true && (
                        <div className="navbar8-container5">
                          <svg
                            viewBox="0 0 1024 1024"
                            className="navbar8-icon16"
                          >
                            <path d="M298 426h428l-214 214z"></path>
                          </svg>
                        </div>
                      )}
                      {link5AccordionOpen === false && (
                        <div className="navbar8-container6">
                          <svg
                            viewBox="0 0 1024 1024"
                            className="navbar8-icon18"
                          >
                            <path d="M426 726v-428l214 214z"></path>
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                  {link5AccordionOpen === true && (
                    <div className="navbar8-container7">
                      <Link
                        href={
                          typeof props.linkUrlPage1 === 'string'
                            ? props.linkUrlPage1
                            : props.linkUrlPage1?.['url']
                        }
                      >
                        <a
                          target={
                            props.linkUrlPage1?.['newTab']
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            props.linkUrlPage1?.['newTab']
                              ? 'noreferrer noopener'
                              : undefined
                          }
                          data-thq-link-wrapper="true"
                          className="navbar8-link13"
                        >
                          <div className="navbar8-thq-menu-item-elm1">
                            <img
                              loading="lazy"
                              decoding="async"
                              alt={props.page1ImageAlt}
                              src={props.page1ImageSrc}
                              className="navbar8-thq-page1-image-elm1"
                            />
                            <div className="navbar8-thq-content-elm1">
                              <span className="navbar8-thq-page1-elm1 thq-body-large">
                                {props.page1 ?? (
                                  <Fragment>
                                    <span className="navbar8-text20">
                                      <span
                                        dangerouslySetInnerHTML={{
                                          __html: translate.raw('text_M5DPzx'),
                                        }}
                                      ></span>
                                    </span>
                                  </Fragment>
                                )}
                              </span>
                              <span className="thq-body-small">
                                {props.page1Description ?? (
                                  <Fragment>
                                    <span className="navbar8-text21">
                                      <span
                                        dangerouslySetInnerHTML={{
                                          __html: translate.raw('text_LThT5A'),
                                        }}
                                      ></span>
                                    </span>
                                  </Fragment>
                                )}
                              </span>
                            </div>
                          </div>
                        </a>
                      </Link>
                      <Link
                        href={
                          typeof props.linkUrlPage2 === 'string'
                            ? props.linkUrlPage2
                            : props.linkUrlPage2?.['url']
                        }
                      >
                        <a
                          target={
                            props.linkUrlPage2?.['newTab']
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            props.linkUrlPage2?.['newTab']
                              ? 'noreferrer noopener'
                              : undefined
                          }
                          data-thq-link-wrapper="true"
                          className="navbar8-link14"
                        >
                          <div className="navbar8-thq-menu-item-elm2">
                            <img
                              loading="lazy"
                              decoding="async"
                              alt={props.page2ImageAlt}
                              src={props.page2ImageSrc}
                              className="navbar8-thq-page2-image-elm1"
                            />
                            <div className="navbar8-thq-content-elm2">
                              <span className="navbar8-thq-page2-elm1 thq-body-large">
                                {props.page2 ?? (
                                  <Fragment>
                                    <span className="navbar8-text23">
                                      <span
                                        dangerouslySetInnerHTML={{
                                          __html: translate.raw('text_0meatR'),
                                        }}
                                      ></span>
                                    </span>
                                  </Fragment>
                                )}
                              </span>
                              <span className="thq-body-small">
                                {props.page2Description ?? (
                                  <Fragment>
                                    <span className="navbar8-text28">
                                      <span
                                        dangerouslySetInnerHTML={{
                                          __html: translate.raw('text_xZyeUq'),
                                        }}
                                      ></span>
                                    </span>
                                  </Fragment>
                                )}
                              </span>
                            </div>
                          </div>
                        </a>
                      </Link>
                      <Link
                        href={
                          typeof props.linkUrlPage3 === 'string'
                            ? props.linkUrlPage3
                            : props.linkUrlPage3?.['url']
                        }
                      >
                        <a
                          target={
                            props.linkUrlPage3?.['newTab']
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            props.linkUrlPage3?.['newTab']
                              ? 'noreferrer noopener'
                              : undefined
                          }
                          data-thq-link-wrapper="true"
                          className="navbar8-link15"
                        >
                          <div className="navbar8-thq-menu-item-elm3">
                            <img
                              loading="lazy"
                              decoding="async"
                              alt={props.page3ImageAlt}
                              src={props.page3ImageSrc}
                              className="navbar8-thq-page3-image-elm1"
                            />
                            <div className="navbar8-thq-content-elm3">
                              <span className="navbar8-thq-page3-elm1 thq-body-large">
                                {props.page3 ?? (
                                  <Fragment>
                                    <span className="navbar8-text14">
                                      <span
                                        dangerouslySetInnerHTML={{
                                          __html: translate.raw('text_g5dCeB'),
                                        }}
                                      ></span>
                                    </span>
                                  </Fragment>
                                )}
                              </span>
                              <span className="thq-body-small">
                                {props.page3Description ?? (
                                  <Fragment>
                                    <span className="navbar8-text25">
                                      <span
                                        dangerouslySetInnerHTML={{
                                          __html: translate.raw('text_3j28SO'),
                                        }}
                                      ></span>
                                    </span>
                                  </Fragment>
                                )}
                              </span>
                            </div>
                          </div>
                        </a>
                      </Link>
                      <Link
                        href={
                          typeof props.linkUrlPage4 === 'string'
                            ? props.linkUrlPage4
                            : props.linkUrlPage4?.['url']
                        }
                      >
                        <a
                          target={
                            props.linkUrlPage4?.['newTab']
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            props.linkUrlPage4?.['newTab']
                              ? 'noreferrer noopener'
                              : undefined
                          }
                          data-thq-link-wrapper="true"
                          className="navbar8-link16"
                        >
                          <div className="navbar8-thq-menu-item-elm4">
                            <img
                              loading="lazy"
                              decoding="async"
                              alt={props.page4ImageAlt}
                              src={props.page4ImageSrc}
                              className="navbar8-thq-page4-image-elm1"
                            />
                            <div className="navbar8-thq-content-elm4">
                              <span className="navbar8-thq-page4-elm1 thq-body-large">
                                {props.page4 ?? (
                                  <Fragment>
                                    <span className="navbar8-text24">
                                      <span
                                        dangerouslySetInnerHTML={{
                                          __html: translate.raw('text_n12Eaz'),
                                        }}
                                      ></span>
                                    </span>
                                  </Fragment>
                                )}
                              </span>
                              <span className="thq-body-small">
                                {props.page4Description ?? (
                                  <Fragment>
                                    <span className="navbar8-text18">
                                      <span
                                        dangerouslySetInnerHTML={{
                                          __html: translate.raw('text_mRgQZQ'),
                                        }}
                                      ></span>
                                    </span>
                                  </Fragment>
                                )}
                              </span>
                            </div>
                          </div>
                        </a>
                      </Link>
                    </div>
                  )}
                </div>
              </nav>
              <div className="navbar8-thq-buttons-elm2">
                <button className="thq-button-filled">
                  <span>
                    {props.action1 ?? (
                      <Fragment>
                        <span className="navbar8-text29">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_LqrdQ1'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
                <button className="thq-button-outline">
                  <span>
                    {props.action2 ?? (
                      <Fragment>
                        <span className="navbar8-text19">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_RvPsf4'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
              </div>
            </div>
            <div className="navbar8-thq-icon-group-elm">
              <svg
                viewBox="0 0 950.8571428571428 1024"
                className="thq-icon-x-small"
              >
                <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
              </svg>
              <svg
                viewBox="0 0 877.7142857142857 1024"
                className="thq-icon-x-small"
              >
                <path d="M585.143 512c0-80.571-65.714-146.286-146.286-146.286s-146.286 65.714-146.286 146.286 65.714 146.286 146.286 146.286 146.286-65.714 146.286-146.286zM664 512c0 124.571-100.571 225.143-225.143 225.143s-225.143-100.571-225.143-225.143 100.571-225.143 225.143-225.143 225.143 100.571 225.143 225.143zM725.714 277.714c0 29.143-23.429 52.571-52.571 52.571s-52.571-23.429-52.571-52.571 23.429-52.571 52.571-52.571 52.571 23.429 52.571 52.571zM438.857 152c-64 0-201.143-5.143-258.857 17.714-20 8-34.857 17.714-50.286 33.143s-25.143 30.286-33.143 50.286c-22.857 57.714-17.714 194.857-17.714 258.857s-5.143 201.143 17.714 258.857c8 20 17.714 34.857 33.143 50.286s30.286 25.143 50.286 33.143c57.714 22.857 194.857 17.714 258.857 17.714s201.143 5.143 258.857-17.714c20-8 34.857-17.714 50.286-33.143s25.143-30.286 33.143-50.286c22.857-57.714 17.714-194.857 17.714-258.857s5.143-201.143-17.714-258.857c-8-20-17.714-34.857-33.143-50.286s-30.286-25.143-50.286-33.143c-57.714-22.857-194.857-17.714-258.857-17.714zM877.714 512c0 60.571 0.571 120.571-2.857 181.143-3.429 70.286-19.429 132.571-70.857 184s-113.714 67.429-184 70.857c-60.571 3.429-120.571 2.857-181.143 2.857s-120.571 0.571-181.143-2.857c-70.286-3.429-132.571-19.429-184-70.857s-67.429-113.714-70.857-184c-3.429-60.571-2.857-120.571-2.857-181.143s-0.571-120.571 2.857-181.143c3.429-70.286 19.429-132.571 70.857-184s113.714-67.429 184-70.857c60.571-3.429 120.571-2.857 181.143-2.857s120.571-0.571 181.143 2.857c70.286 3.429 132.571 19.429 184 70.857s67.429 113.714 70.857 184c3.429 60.571 2.857 120.571 2.857 181.143z"></path>
              </svg>
              <svg
                viewBox="0 0 602.2582857142856 1024"
                className="thq-icon-small"
              >
                <path d="M548 6.857v150.857h-89.714c-70.286 0-83.429 33.714-83.429 82.286v108h167.429l-22.286 169.143h-145.143v433.714h-174.857v-433.714h-145.714v-169.143h145.714v-124.571c0-144.571 88.571-223.429 217.714-223.429 61.714 0 114.857 4.571 130.286 6.857z"></path>
              </svg>
            </div>
          </div>
          {link5DropdownVisible === true && (
            <div className="navbar8-container8 thq-box-shadow">
              <div className="navbar8-thq-link5-menu-list-elm">
                <Link
                  href={
                    typeof props.linkUrlPage1 === 'string'
                      ? props.linkUrlPage1
                      : props.linkUrlPage1?.['url']
                  }
                >
                  <a
                    target={
                      props.linkUrlPage1?.['newTab'] ? '_blank' : undefined
                    }
                    rel={
                      props.linkUrlPage1?.['newTab']
                        ? 'noreferrer noopener'
                        : undefined
                    }
                    data-thq-link-wrapper="true"
                    className="navbar8-link17"
                  >
                    <div className="navbar8-thq-menu-item-elm5">
                      <img
                        loading="lazy"
                        decoding="async"
                        alt={props.page1ImageAlt}
                        src={props.page1ImageSrc}
                        className="navbar8-thq-page1-image-elm2 thq-img-ratio-1-1"
                      />
                      <div className="navbar8-thq-content-elm5">
                        <span className="navbar8-thq-page1-elm2 thq-body-large">
                          {props.page1 ?? (
                            <Fragment>
                              <span className="navbar8-text20">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_M5DPzx'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="thq-body-small">
                          {props.page1Description ?? (
                            <Fragment>
                              <span className="navbar8-text21">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_LThT5A'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                    </div>
                  </a>
                </Link>
                <Link
                  href={
                    typeof props.linkUrlPage2 === 'string'
                      ? props.linkUrlPage2
                      : props.linkUrlPage2?.['url']
                  }
                >
                  <a
                    target={
                      props.linkUrlPage2?.['newTab'] ? '_blank' : undefined
                    }
                    rel={
                      props.linkUrlPage2?.['newTab']
                        ? 'noreferrer noopener'
                        : undefined
                    }
                    data-thq-link-wrapper="true"
                    className="navbar8-link18"
                  >
                    <div className="navbar8-thq-menu-item-elm6">
                      <img
                        loading="lazy"
                        decoding="async"
                        alt={props.page2ImageAlt}
                        src={props.page2ImageSrc}
                        className="navbar8-thq-page2-image-elm2 thq-img-ratio-1-1"
                      />
                      <div className="navbar8-thq-content-elm6">
                        <span className="navbar8-thq-page2-elm2 thq-body-large">
                          {props.page2 ?? (
                            <Fragment>
                              <span className="navbar8-text23">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_0meatR'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="thq-body-small">
                          {props.page2Description ?? (
                            <Fragment>
                              <span className="navbar8-text28">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_xZyeUq'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                    </div>
                  </a>
                </Link>
                <Link
                  href={
                    typeof props.linkUrlPage3 === 'string'
                      ? props.linkUrlPage3
                      : props.linkUrlPage3?.['url']
                  }
                >
                  <a
                    target={
                      props.linkUrlPage3?.['newTab'] ? '_blank' : undefined
                    }
                    rel={
                      props.linkUrlPage3?.['newTab']
                        ? 'noreferrer noopener'
                        : undefined
                    }
                    data-thq-link-wrapper="true"
                    className="navbar8-link19"
                  >
                    <div className="navbar8-thq-menu-item-elm7">
                      <img
                        loading="lazy"
                        decoding="async"
                        alt={props.page3ImageAlt}
                        src={props.page3ImageSrc}
                        className="navbar8-thq-page3-image-elm2 thq-img-ratio-1-1"
                      />
                      <div className="navbar8-thq-content-elm7">
                        <span className="navbar8-thq-page3-elm2 thq-body-large">
                          {props.page3 ?? (
                            <Fragment>
                              <span className="navbar8-text14">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_g5dCeB'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="thq-body-small">
                          {props.page3Description ?? (
                            <Fragment>
                              <span className="navbar8-text25">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_3j28SO'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                    </div>
                  </a>
                </Link>
                <Link
                  href={
                    typeof props.linkUrlPage4 === 'string'
                      ? props.linkUrlPage4
                      : props.linkUrlPage4?.['url']
                  }
                >
                  <a
                    target={
                      props.linkUrlPage4?.['newTab'] ? '_blank' : undefined
                    }
                    rel={
                      props.linkUrlPage4?.['newTab']
                        ? 'noreferrer noopener'
                        : undefined
                    }
                    data-thq-link-wrapper="true"
                    className="navbar8-link20"
                  >
                    <div className="navbar8-thq-menu-item-elm8">
                      <img
                        loading="lazy"
                        decoding="async"
                        alt={props.page4ImageAlt}
                        src={props.page4ImageSrc}
                        className="navbar8-thq-page4-image-elm2 thq-img-ratio-1-1"
                      />
                      <div className="navbar8-thq-content-elm8">
                        <span className="navbar8-thq-page4-elm2 thq-body-large">
                          {props.page4 ?? (
                            <Fragment>
                              <span className="navbar8-text24">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_n12Eaz'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="thq-body-small">
                          {props.page4Description ?? (
                            <Fragment>
                              <span className="navbar8-text18">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_mRgQZQ'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                    </div>
                  </a>
                </Link>
              </div>
            </div>
          )}
        </header>
        {link5DropdownVisible === true && (
          <div
            onClick={() => setLink5DropdownVisible(false)}
            className="navbar8-container9"
          ></div>
        )}
        <nav className="navbar8-thq-navlinks-elm">
          <Link href="/">
            <a>
              {props.text1 ?? (
                <Fragment>
                  <span className="navbar8-text22">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_6nR5Fu'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </a>
          </Link>
          <Link href="/nuestros-proyectos">
            <a>
              {props.text2 ?? (
                <Fragment>
                  <span className="navbar8-text17">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_LxeQYB'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </a>
          </Link>
        </nav>
      </header>
      <style jsx>
        {`
          .navbar8-container1 {
            top: 0;
            width: 100%;
            display: flex;
            z-index: 1000;
            position: sticky;
            justify-content: center;
            background-color: var(--dl-color-theme-neutral-light);
          }
          .navbar8-thq-navbar-interactive-elm {
            width: 100%;
            height: 122px;
            display: flex;
            z-index: 100;
            max-width: var(--dl-layout-size-maxwidth);
            align-items: center;
            padding-top: var(--dl-layout-space-oneandhalfunits);
            padding-left: var(--dl-layout-space-threeunits);
            padding-right: 39px;
            padding-bottom: var(--dl-layout-space-oneandhalfunits);
            justify-content: space-between;
          }
          .navbar8-thq-image1-elm {
            width: 98px;
            height: 103px;
          }
          .navbar8-text10 {
            text-align: left;
          }
          .navbar8-container2 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: space-between;
            flex-direction: column;
          }
          .navbar8-thq-desktop-menu-elm {
            flex: 1;
            display: flex;
            justify-content: space-between;
          }
          .navbar8-thq-links-elm1 {
            gap: var(--dl-layout-space-twounits);
            flex: 1;
            display: flex;
            align-items: center;
            margin-left: var(--dl-layout-space-twounits);
            flex-direction: row;
            justify-content: flex-start;
          }
          .navbar8-thq-link4-dropdown-trigger-elm {
            gap: 4px;
            cursor: pointer;
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: row;
            justify-content: flex-end;
          }
          .navbar8-thq-icon-container-elm1 {
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: flex-end;
          }
          .navbar8-container3 {
            display: flex;
            align-items: center;
            animation-name: rotateInDownLeft;
            flex-direction: row;
            animation-delay: 0s;
            justify-content: flex-end;
            animation-duration: 500ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .navbar8-icon10 {
            width: 24px;
            height: 24px;
          }
          .navbar8-container4 {
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: center;
            animation-name: rotateInDownRight;
            flex-direction: row;
            animation-delay: 0s;
            justify-content: flex-end;
            animation-duration: 500ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .navbar8-thq-buttons-elm1 {
            gap: var(--dl-layout-space-twounits);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: center;
            flex-direction: row;
          }
          .navbar8-image {
            width: 518px;
            height: 90px;
            object-fit: cover;
          }
          .navbar8-thq-burger-menu-elm {
            display: none;
          }
          .navbar8-icon12 {
            width: var(--dl-layout-size-xsmall);
            height: var(--dl-layout-size-xsmall);
          }
          .navbar8-thq-mobile-menu-elm {
            top: 0px;
            left: 0px;
            width: 100%;
            height: 100vh;
            display: none;
            padding: var(--dl-layout-space-twounits);
            z-index: 100;
            position: absolute;
            flex-direction: column;
            justify-content: space-between;
            background-color: var(--dl-color-theme-neutral-light);
          }
          .navbar8-thq-nav-elm {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .navbar8-thq-top-elm {
            width: 100%;
            display: flex;
            align-items: center;
            margin-bottom: var(--dl-layout-space-threeunits);
            justify-content: space-between;
          }
          .navbar8-thq-logo-elm {
            height: 3rem;
          }
          .navbar8-thq-close-menu-elm {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .navbar8-icon14 {
            width: var(--dl-layout-size-xsmall);
            height: var(--dl-layout-size-xsmall);
          }
          .navbar8-thq-links-elm2 {
            gap: var(--dl-layout-space-unit);
            flex: 0 0 auto;
            width: 100%;
            display: flex;
            align-self: flex-start;
            flex-direction: column;
          }
          .navbar8-link10 {
            text-decoration: none;
          }
          .navbar8-link12 {
            text-decoration: none;
          }
          .navbar8-thq-link4-accordion-elm {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .navbar8-thq-trigger-elm {
            width: 100%;
            cursor: pointer;
            display: flex;
            align-items: flex-start;
            flex-direction: row;
            justify-content: space-between;
          }
          .navbar8-thq-icon-container-elm2 {
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: flex-end;
          }
          .navbar8-container5 {
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: flex-end;
          }
          .navbar8-icon16 {
            width: 24px;
            height: 24px;
          }
          .navbar8-container6 {
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: flex-end;
          }
          .navbar8-icon18 {
            width: 24px;
            height: 24px;
          }
          .navbar8-container7 {
            width: 100%;
            display: grid;
            grid-gap: var(--dl-layout-space-halfunit);
            grid-template-columns: 1fr;
          }
          .navbar8-link13 {
            display: contents;
          }
          .navbar8-thq-menu-item-elm1 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .navbar8-thq-page1-image-elm1 {
            width: 50px;
            height: 50px;
          }
          .navbar8-thq-content-elm1 {
            width: 340px;
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .navbar8-thq-page1-elm1 {
            font-style: normal;
            font-weight: 600;
          }
          .navbar8-link14 {
            display: contents;
          }
          .navbar8-thq-menu-item-elm2 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .navbar8-thq-page2-image-elm1 {
            width: 50px;
            height: 50px;
          }
          .navbar8-thq-content-elm2 {
            width: 340px;
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .navbar8-thq-page2-elm1 {
            font-style: normal;
            font-weight: 600;
          }
          .navbar8-link15 {
            display: contents;
          }
          .navbar8-thq-menu-item-elm3 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .navbar8-thq-page3-image-elm1 {
            width: 50px;
            height: 50px;
          }
          .navbar8-thq-content-elm3 {
            width: 340px;
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .navbar8-thq-page3-elm1 {
            font-style: normal;
            font-weight: 600;
          }
          .navbar8-link16 {
            display: contents;
          }
          .navbar8-thq-menu-item-elm4 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .navbar8-thq-page4-image-elm1 {
            width: 50px;
            height: 50px;
          }
          .navbar8-thq-content-elm4 {
            width: 340px;
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .navbar8-thq-page4-elm1 {
            font-style: normal;
            font-weight: 600;
          }
          .navbar8-thq-buttons-elm2 {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            margin-top: var(--dl-layout-space-twounits);
            align-items: center;
            flex-direction: row;
          }
          .navbar8-thq-icon-group-elm {
            gap: var(--dl-layout-space-twounits);
            display: flex;
          }
          .navbar8-container8 {
            top: 100%;
            left: 0px;
            width: 100%;
            display: flex;
            position: absolute;
            align-items: center;
            animation-name: fadeInDownBig;
            animation-delay: 0s;
            justify-content: center;
            background-color: var(--dl-color-theme-neutral-light);
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .navbar8-thq-link5-menu-list-elm {
            width: 100%;
            display: grid;
            padding: var(--dl-layout-space-oneandhalfunits);
            grid-gap: var(--dl-layout-space-halfunit);
            max-width: var(--dl-layout-size-maxwidth);
            grid-template-columns: 1fr 1fr 1fr 1fr;
          }
          .navbar8-link17 {
            display: contents;
          }
          .navbar8-thq-menu-item-elm5 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            text-decoration: none;
          }
          .navbar8-thq-page1-image-elm2 {
            width: 30px;
            height: 30px;
          }
          .navbar8-thq-content-elm5 {
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-direction: column;
          }
          .navbar8-thq-page1-elm2 {
            font-style: normal;
            font-weight: 600;
          }
          .navbar8-link18 {
            display: contents;
          }
          .navbar8-thq-menu-item-elm6 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            text-decoration: none;
          }
          .navbar8-thq-page2-image-elm2 {
            width: 30px;
            height: 30px;
          }
          .navbar8-thq-content-elm6 {
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-direction: column;
          }
          .navbar8-thq-page2-elm2 {
            font-style: normal;
            font-weight: 600;
          }
          .navbar8-link19 {
            display: contents;
          }
          .navbar8-thq-menu-item-elm7 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            text-decoration: none;
          }
          .navbar8-thq-page3-image-elm2 {
            width: 30px;
            height: 30px;
          }
          .navbar8-thq-content-elm7 {
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-direction: column;
          }
          .navbar8-thq-page3-elm2 {
            font-style: normal;
            font-weight: 600;
          }
          .navbar8-link20 {
            display: contents;
          }
          .navbar8-thq-menu-item-elm8 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            cursor: pointer;
            display: flex;
            padding: var(--dl-layout-space-oneandhalfunits);
            align-self: stretch;
            align-items: center;
            text-decoration: none;
          }
          .navbar8-thq-page4-image-elm2 {
            width: 30px;
            height: 30px;
          }
          .navbar8-thq-content-elm8 {
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-direction: column;
          }
          .navbar8-thq-page4-elm2 {
            font-style: normal;
            font-weight: 600;
          }
          .navbar8-container9 {
            top: 0px;
            width: 100%;
            height: 100%;
            display: flex;
            position: fixed;
            align-items: flex-start;
            flex-direction: column;
          }
          .navbar8-thq-navlinks-elm {
            gap: 16px;
            display: flex;
            align-items: center;
          }
          .navbar8-text13 {
            display: inline-block;
            font-style: italic;
            font-weight: 700;
          }
          .navbar8-text14 {
            display: inline-block;
          }
          .navbar8-text15 {
            display: inline-block;
          }
          .navbar8-text16 {
            display: inline-block;
          }
          .navbar8-text17 {
            display: inline-block;
          }
          .navbar8-text18 {
            display: inline-block;
          }
          .navbar8-text19 {
            display: inline-block;
          }
          .navbar8-text20 {
            display: inline-block;
          }
          .navbar8-text21 {
            display: inline-block;
          }
          .navbar8-text22 {
            display: inline-block;
          }
          .navbar8-text23 {
            display: inline-block;
          }
          .navbar8-text24 {
            display: inline-block;
          }
          .navbar8-text25 {
            display: inline-block;
          }
          .navbar8-text26 {
            display: inline-block;
          }
          .navbar8-text27 {
            display: inline-block;
          }
          .navbar8-text28 {
            display: inline-block;
          }
          .navbar8-text29 {
            display: inline-block;
          }
          @media (max-width: 767px) {
            .navbar8-thq-navbar-interactive-elm {
              padding-left: var(--dl-layout-space-twounits);
              padding-right: var(--dl-layout-space-twounits);
            }
            .navbar8-thq-desktop-menu-elm {
              display: none;
            }
            .navbar8-thq-burger-menu-elm {
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .navbar8-thq-mobile-menu-elm {
              padding-top: var(--dl-layout-space-oneandhalfunits);
              padding-bottom: var(--dl-layout-space-oneandhalfunits);
            }
            .navbar8-container7 {
              grid-gap: 0;
            }
            .navbar8-thq-link5-menu-list-elm {
              display: none;
            }
          }
          @media (max-width: 479px) {
            .navbar8-thq-navbar-interactive-elm {
              padding: var(--dl-layout-space-unit);
            }
            .navbar8-thq-mobile-menu-elm {
              padding: var(--dl-layout-space-unit);
            }
          }
        `}
      </style>
    </>
  )
}

Navbar8.defaultProps = {
  imageSrc: '/fotos ya usadas/patreon-200h.png',
  text: undefined,
  logoSrc:
    'https://aheioqhobo.cloudimg.io/v7/_playground-bucket-v2.teleporthq.io_/84ec08e8-34e9-42c7-9445-d2806d156403/fac575ac-7a41-484f-b7ac-875042de11f8?org_if_sml=1&force_format=original',
  linkUrlPage2: {
    url: 'https://www.teleporthq.io',
    newTab: false,
  },
  page3: undefined,
  logoAlt: 'Professional Website Builder Logo',
  link1: undefined,
  imageAlt: 'image',
  page1ImageAlt: 'Home Image',
  link2Url: {
    url: 'https://www.teleporthq.io',
    newTab: false,
  },
  page3ImageSrc:
    'https://images.unsplash.com/photo-1598517834689-bc93b1e300da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2NzI5MHw&ixlib=rb-4.0.3&q=80&w=200',
  page3ImageAlt: 'About Us Image',
  page4ImageSrc:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2NzI5MHw&ixlib=rb-4.0.3&q=80&w=200',
  page4ImageAlt: 'Contact Image',
  link4: undefined,
  link3Url: {
    url: 'https://www.teleporthq.io',
    newTab: false,
  },
  page2ImageAlt: 'Services Image',
  text2: undefined,
  linkUrlPage4: {
    url: 'https://www.teleporthq.io',
    newTab: false,
  },
  page1ImageSrc:
    'https://images.unsplash.com/photo-1638481826540-7710b13f7d53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2NzI5MHw&ixlib=rb-4.0.3&q=80&w=200',
  linkUrlPage1: {
    url: 'https://www.teleporthq.io',
    newTab: false,
  },
  rootClassName: '',
  page4Description: undefined,
  action2: undefined,
  page1: undefined,
  linkUrlPage3: {
    url: 'https://www.teleporthq.io',
    newTab: false,
  },
  page1Description: undefined,
  page2ImageSrc:
    'https://images.unsplash.com/photo-1472289065668-ce650ac443d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2NzI5MHw&ixlib=rb-4.0.3&q=80&w=200',
  text1: undefined,
  page2: undefined,
  page4: undefined,
  page3Description: undefined,
  link3: undefined,
  link2: undefined,
  page2Description: undefined,
  link1Url: {
    url: 'https://www.teleporthq.io',
    newTab: false,
  },
  action1: undefined,
}

Navbar8.propTypes = {
  imageSrc: PropTypes.string,
  text: PropTypes.element,
  logoSrc: PropTypes.string,
  linkUrlPage2: PropTypes.object,
  page3: PropTypes.element,
  logoAlt: PropTypes.string,
  link1: PropTypes.element,
  imageAlt: PropTypes.string,
  page1ImageAlt: PropTypes.string,
  link2Url: PropTypes.object,
  page3ImageSrc: PropTypes.string,
  page3ImageAlt: PropTypes.string,
  page4ImageSrc: PropTypes.string,
  page4ImageAlt: PropTypes.string,
  link4: PropTypes.element,
  link3Url: PropTypes.object,
  page2ImageAlt: PropTypes.string,
  text2: PropTypes.element,
  linkUrlPage4: PropTypes.object,
  page1ImageSrc: PropTypes.string,
  linkUrlPage1: PropTypes.object,
  rootClassName: PropTypes.string,
  page4Description: PropTypes.element,
  action2: PropTypes.element,
  page1: PropTypes.element,
  linkUrlPage3: PropTypes.object,
  page1Description: PropTypes.element,
  page2ImageSrc: PropTypes.string,
  text1: PropTypes.element,
  page2: PropTypes.element,
  page4: PropTypes.element,
  page3Description: PropTypes.element,
  link3: PropTypes.element,
  link2: PropTypes.element,
  page2Description: PropTypes.element,
  link1Url: PropTypes.object,
  action1: PropTypes.element,
}

export default Navbar8
