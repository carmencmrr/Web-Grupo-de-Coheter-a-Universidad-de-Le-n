import React, { useState, Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

import Hero172 from './hero172'
import { useGlobalContext } from '@/global-context'

const Pricing141 = (props) => {
  const translate = useTranslations()
  const { locale, locales } = useGlobalContext()
  const [isMonthly, setIsMonthly] = useState(true)
  return (
    <>
      <div
        className={`pricing141-thq-pricing23-elm thq-section-padding ${props.rootClassName} `}
      >
        <div className="pricing141-thq-max-width-elm thq-section-max-width">
          <div className="pricing141-thq-section-title-elm">
            <div className="pricing141-thq-content-elm">
              <h1 className="pricing141-thq-text-elm10 thq-heading-2 thq-heading-1">
                {props.heading1 ?? (
                  <Fragment>
                    <span className="pricing141-text37">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_mF9bHI'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h1>
            </div>
          </div>
          {isMonthly === true && (
            <div className="pricing141-container1">
              <div className="pricing141-thq-column-elm1 thq-card">
                <div className="pricing141-thq-price-elm10">
                  <div className="pricing141-thq-price-elm11">
                    <h3 className="pricing141-thq-text-elm11 thq-heading-3">
                      {props.plan2Price ?? (
                        <Fragment>
                          <span className="pricing141-text41">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_dsAKqS'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </h3>
                  </div>
                  <span>
                    {props.text ?? (
                      <Fragment>
                        <span className="pricing141-text22">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_EfgaO2'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                  <div className="pricing141-thq-list-elm1">
                    <div className="pricing141-thq-list-item-elm10"></div>
                  </div>
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.imageAlt1}
                    src={props.imageSrc1}
                    className="pricing141-image1"
                  />
                </div>
              </div>
              <div className="pricing141-thq-column-elm2 thq-card">
                <div className="pricing141-thq-price-elm12">
                  <div className="pricing141-thq-price-elm13">
                    <h3 className="pricing141-thq-text-elm12 thq-heading-3">
                      {props.plan1Price ?? (
                        <Fragment>
                          <span className="pricing141-text33">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_EBBqRn'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </h3>
                  </div>
                  <div className="pricing141-thq-list-elm2">
                    <div className="pricing141-thq-list-item-elm11">
                      <span className="thq-body-small">
                        {props.plan1Feature1 ?? (
                          <Fragment>
                            <span className="pricing141-text18">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_lXODLk'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="pricing141-thq-list-item-elm12"></div>
                  </div>
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.imageAlt}
                    src={props.imageSrc}
                    className="pricing141-image2"
                  />
                </div>
              </div>
              <div className="pricing141-thq-column-elm3 thq-card">
                <div className="pricing141-thq-price-elm14">
                  <div className="pricing141-thq-price-elm15">
                    <h3 className="pricing141-thq-text-elm14 thq-heading-3">
                      {props.plan3Price ?? (
                        <Fragment>
                          <span className="pricing141-text36">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_R0t0qO'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </h3>
                  </div>
                </div>
                <span className="pricing141-text11">
                  {props.text1 ?? (
                    <Fragment>
                      <span className="pricing141-text30">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_97tcp8'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
                <div className="pricing141-thq-list-item-elm13"></div>
              </div>
            </div>
          )}
          {isMonthly === false && (
            <div className="pricing141-container2">
              <div className="pricing141-thq-column-elm4 thq-card">
                <div className="pricing141-thq-price-elm16">
                  <div className="pricing141-thq-price-elm17">
                    <span className="pricing141-thq-text-elm15 thq-body-large">
                      {props.plan11 ?? (
                        <Fragment>
                          <span className="pricing141-text34">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_RQXMjI'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                    <h3 className="pricing141-thq-text-elm16 thq-heading-3">
                      {props.plan1Price1 ?? (
                        <Fragment>
                          <span className="pricing141-text39">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_65dLqw'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <span className="thq-body-large">
                      {props.plan1Yearly1 ?? (
                        <Fragment>
                          <span className="pricing141-text26">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_80e721'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="pricing141-thq-list-elm3">
                    <div className="pricing141-thq-list-item-elm14">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan1Feature11 ?? (
                          <Fragment>
                            <span className="pricing141-text38">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_MTAF0_'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="pricing141-thq-list-item-elm15">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan1Feature21 ?? (
                          <Fragment>
                            <span className="pricing141-text29">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_JKzMO5'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="pricing141-thq-list-item-elm16">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan1Feature31 ?? (
                          <Fragment>
                            <span className="pricing141-text32">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_RgzJt6'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="pricing141-thq-button-elm1 thq-button-animated thq-button-outline">
                  <span className="thq-body-small">
                    {props.plan1Action1 ?? (
                      <Fragment>
                        <span className="pricing141-text35">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_mOTT3F'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
              </div>
              <div className="pricing141-thq-column-elm5 thq-card">
                <div className="pricing141-thq-price-elm18">
                  <div className="pricing141-thq-price-elm19">
                    <span className="pricing141-thq-text-elm22 thq-body-large">
                      {props.plan21 ?? (
                        <Fragment>
                          <span className="pricing141-text12">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_nrFtij'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                    <h3 className="pricing141-thq-text-elm23 thq-heading-3">
                      {props.plan2Price1 ?? (
                        <Fragment>
                          <span className="pricing141-text13">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_fmytv2'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <span className="thq-body-large">
                      {props.plan2Yearly1 ?? (
                        <Fragment>
                          <span className="pricing141-text27">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_mZTm6w'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="pricing141-thq-list-elm4">
                    <div className="pricing141-thq-list-item-elm17">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan2Feature11 ?? (
                          <Fragment>
                            <span className="pricing141-text19">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_bONG0_'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="pricing141-thq-list-item-elm18">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan2Feature21 ?? (
                          <Fragment>
                            <span className="pricing141-text25">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_pt7msV'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="pricing141-thq-list-item-elm19">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan2Feature31 ?? (
                          <Fragment>
                            <span className="pricing141-text42">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_xTKzZ2'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="pricing141-thq-list-item-elm20">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan2Feature41 ?? (
                          <Fragment>
                            <span className="pricing141-text28">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_40i2du'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="pricing141-thq-button-elm2 thq-button-animated thq-button-filled">
                  <span className="thq-body-small">
                    {props.plan2Action1 ?? (
                      <Fragment>
                        <span className="pricing141-text23">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_-aaYBf'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
              </div>
              <div className="pricing141-thq-column-elm6 thq-card">
                <div className="pricing141-thq-price-elm20">
                  <div className="pricing141-thq-price-elm21">
                    <span className="pricing141-thq-text-elm30 thq-body-large">
                      {props.plan31 ?? (
                        <Fragment>
                          <span className="pricing141-text21">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_BYw671'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                    <h3 className="pricing141-thq-text-elm31 thq-heading-3">
                      {props.plan3Price1 ?? (
                        <Fragment>
                          <span className="pricing141-text14">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_3siGRm'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <span className="thq-body-large">
                      {props.plan3Yearly1 ?? (
                        <Fragment>
                          <span className="pricing141-text15">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_vAjXSz'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="pricing141-thq-list-elm5">
                    <div className="pricing141-thq-list-item-elm21">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan3Feature11 ?? (
                          <Fragment>
                            <span className="pricing141-text24">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_9K1tQP'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="pricing141-thq-list-item-elm22">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan3Feature21 ?? (
                          <Fragment>
                            <span className="pricing141-text40">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_2gGA2O'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="pricing141-thq-list-item-elm23">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan3Feature31 ?? (
                          <Fragment>
                            <span className="pricing141-text20">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_eUBJMk'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="pricing141-thq-list-item-elm24">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan3Feature41 ?? (
                          <Fragment>
                            <span className="pricing141-text16">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_VFrklu'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="pricing141-thq-list-item-elm25">
                      <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                        <path d="M384 690l452-452 60 60-512 512-238-238 60-60z"></path>
                      </svg>
                      <span className="thq-body-small">
                        {props.plan3Feature51 ?? (
                          <Fragment>
                            <span className="pricing141-text17">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_Z9tBCl'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="pricing141-thq-button-elm3 thq-button-animated thq-button-filled">
                  <span className="thq-body-small">
                    {props.plan3Action1 ?? (
                      <Fragment>
                        <span className="pricing141-text31">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_7n9wYm'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
        <Hero172
          rootClassName="hero172root-class-name"
          locale={props?.locale ?? ''}
        ></Hero172>
      </div>
      <style jsx>
        {`
          .pricing141-thq-pricing23-elm {
            width: 100%;
            height: auto;
            display: flex;
            overflow: hidden;
            position: relative;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .pricing141-thq-max-width-elm {
            gap: var(--dl-layout-space-threeunits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-section-title-elm {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            display: flex;
            max-width: 800px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .pricing141-thq-content-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            max-width: 800px;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-text-elm10 {
            text-align: center;
          }
          .pricing141-container1 {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            animation-name: fadeIn;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .pricing141-thq-column-elm1 {
            gap: var(--dl-layout-space-twounits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            align-self: stretch;
            align-items: center;
            border-color: var(--dl-color-theme-neutral-dark);
            border-style: solid;
            border-width: 1px;
            flex-direction: column;
            background-color: var(--dl-color-theme-accent1);
          }
          .pricing141-thq-price-elm10 {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            flex-grow: 1;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-price-elm11 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-text-elm11 {
            font-size: 48px;
          }
          .pricing141-thq-list-elm1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .pricing141-thq-list-item-elm10 {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-image1 {
            width: 200px;
            object-fit: cover;
          }
          .pricing141-thq-column-elm2 {
            gap: var(--dl-layout-space-twounits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            align-self: stretch;
            align-items: center;
            border-color: var(--dl-color-theme-neutral-dark);
            border-style: solid;
            border-width: 1px;
            flex-direction: column;
          }
          .pricing141-thq-price-elm12 {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            flex-grow: 1;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-price-elm13 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-text-elm12 {
            font-size: 48px;
          }
          .pricing141-thq-list-elm2 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .pricing141-thq-list-item-elm11 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-list-item-elm12 {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-image2 {
            width: 200px;
            object-fit: cover;
          }
          .pricing141-thq-column-elm3 {
            gap: var(--dl-layout-space-twounits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            align-items: center;
            flex-shrink: 0;
            border-color: var(--dl-color-theme-neutral-dark);
            border-style: solid;
            border-width: 1px;
            flex-direction: column;
            background-color: var(--dl-color-theme-accent2);
          }
          .pricing141-thq-price-elm14 {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-price-elm15 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-text-elm14 {
            font-size: 48px;
          }
          .pricing141-text11 {
            font-family: 'Montserrat';
          }
          .pricing141-thq-list-item-elm13 {
            gap: var(--dl-layout-space-unit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-container2 {
            gap: 32px;
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            animation-name: fadeIn;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .pricing141-thq-column-elm4 {
            gap: var(--dl-layout-space-twounits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            align-self: stretch;
            align-items: center;
            border-color: var(--dl-color-theme-neutral-dark);
            border-style: solid;
            border-width: 1px;
            flex-direction: column;
          }
          .pricing141-thq-price-elm16 {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            flex-grow: 1;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-price-elm17 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-text-elm15 {
            font-style: normal;
            font-weight: 600;
          }
          .pricing141-thq-text-elm16 {
            font-size: 48px;
          }
          .pricing141-thq-list-elm3 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .pricing141-thq-list-item-elm14 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-list-item-elm15 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-list-item-elm16 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-button-elm1 {
            width: 100%;
          }
          .pricing141-thq-column-elm5 {
            gap: var(--dl-layout-space-twounits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            align-self: stretch;
            align-items: center;
            border-color: var(--dl-color-theme-neutral-dark);
            border-style: solid;
            border-width: 1px;
            flex-direction: column;
            background-color: var(--dl-color-theme-accent1);
          }
          .pricing141-thq-price-elm18 {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            flex-grow: 1;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-price-elm19 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-text-elm22 {
            font-style: normal;
            font-weight: 600;
          }
          .pricing141-thq-text-elm23 {
            font-size: 48px;
          }
          .pricing141-thq-list-elm4 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .pricing141-thq-list-item-elm17 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-list-item-elm18 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-list-item-elm19 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-list-item-elm20 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-button-elm2 {
            width: 100%;
          }
          .pricing141-thq-column-elm6 {
            gap: var(--dl-layout-space-twounits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            align-items: center;
            flex-shrink: 0;
            border-color: var(--dl-color-theme-neutral-dark);
            border-style: solid;
            border-width: 1px;
            flex-direction: column;
            background-color: var(--dl-color-theme-accent2);
          }
          .pricing141-thq-price-elm20 {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-price-elm21 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .pricing141-thq-text-elm30 {
            font-style: normal;
            font-weight: 600;
          }
          .pricing141-thq-text-elm31 {
            font-size: 48px;
          }
          .pricing141-thq-list-elm5 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .pricing141-thq-list-item-elm21 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-list-item-elm22 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-list-item-elm23 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-list-item-elm24 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-list-item-elm25 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .pricing141-thq-button-elm3 {
            width: 100%;
          }
          .pricing141-text12 {
            display: inline-block;
          }
          .pricing141-text13 {
            display: inline-block;
          }
          .pricing141-text14 {
            display: inline-block;
          }
          .pricing141-text15 {
            display: inline-block;
          }
          .pricing141-text16 {
            display: inline-block;
          }
          .pricing141-text17 {
            display: inline-block;
          }
          .pricing141-text18 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .pricing141-text19 {
            display: inline-block;
          }
          .pricing141-text20 {
            display: inline-block;
          }
          .pricing141-text21 {
            display: inline-block;
          }
          .pricing141-text22 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .pricing141-text23 {
            display: inline-block;
          }
          .pricing141-text24 {
            display: inline-block;
          }
          .pricing141-text25 {
            display: inline-block;
          }
          .pricing141-text26 {
            display: inline-block;
          }
          .pricing141-text27 {
            display: inline-block;
          }
          .pricing141-text28 {
            display: inline-block;
          }
          .pricing141-text29 {
            display: inline-block;
          }
          .pricing141-text30 {
            display: inline-block;
          }
          .pricing141-text31 {
            display: inline-block;
          }
          .pricing141-text32 {
            display: inline-block;
          }
          .pricing141-text33 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .pricing141-text34 {
            display: inline-block;
          }
          .pricing141-text35 {
            display: inline-block;
          }
          .pricing141-text36 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .pricing141-text37 {
            display: inline-block;
          }
          .pricing141-text38 {
            display: inline-block;
          }
          .pricing141-text39 {
            display: inline-block;
          }
          .pricing141-text40 {
            display: inline-block;
          }
          .pricing141-text41 {
            display: inline-block;
          }
          .pricing141-text42 {
            display: inline-block;
          }
          @media (max-width: 1600px) {
            .pricing141-thq-pricing23-elm {
              height: 1663px;
            }
            .pricing141-thq-text-elm10 {
              font-size: 80px;
            }
            .pricing141-thq-column-elm2 {
              height: 444px;
            }
            .pricing141-thq-price-elm12 {
              height: 371px;
            }
            .pricing141-image2 {
              width: 145px;
              height: 124px;
            }
            .pricing141-thq-column-elm3 {
              height: 448px;
            }
            .pricing141-text37 {
              color: var(--dl-color-theme-neutral-dark);
            }
          }
          @media (max-width: 1200px) {
            .pricing141-thq-column-elm1 {
              height: auto;
            }
            .pricing141-thq-column-elm2 {
              height: auto;
            }
            .pricing141-image2 {
              max-width: 100%;
            }
            .pricing141-thq-column-elm3 {
              height: auto;
              max-width: auto;
            }
          }
          @media (max-width: 991px) {
            .pricing141-container1 {
              flex-direction: column;
            }
            .pricing141-thq-column-elm3 {
              width: 100%;
            }
            .pricing141-container2 {
              flex-direction: column;
            }
            .pricing141-thq-column-elm6 {
              width: 100%;
            }
          }
          @media (max-width: 479px) {
            .pricing141-thq-max-width-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
          }
        `}
      </style>
    </>
  )
}

Pricing141.defaultProps = {
  plan21: undefined,
  plan2Price1: undefined,
  plan3Price1: undefined,
  plan3Yearly1: undefined,
  plan3Feature41: undefined,
  imageSrc: '/fotos ya usadas/maingcule-200h.png',
  plan3Feature51: undefined,
  imageSrc1: '/fotos ya usadas/escudo-escuela-leon_logo%20(1)-200h.png',
  plan1Feature1: undefined,
  plan2Feature11: undefined,
  plan3Feature31: undefined,
  plan31: undefined,
  text: undefined,
  plan2Action1: undefined,
  imageAlt1: 'image',
  plan3Feature11: undefined,
  plan2Feature21: undefined,
  plan1Yearly1: undefined,
  plan2Yearly1: undefined,
  plan2Feature41: undefined,
  plan1Feature21: undefined,
  text1: undefined,
  imageAlt: 'image',
  plan3Action1: undefined,
  plan1Feature31: undefined,
  plan1Price: undefined,
  plan11: undefined,
  plan1Action1: undefined,
  plan3Price: undefined,
  heading1: undefined,
  plan1Feature11: undefined,
  plan1Price1: undefined,
  rootClassName: '',
  plan3Feature21: undefined,
  plan2Price: undefined,
  plan2Feature31: undefined,
}

Pricing141.propTypes = {
  plan21: PropTypes.element,
  plan2Price1: PropTypes.element,
  plan3Price1: PropTypes.element,
  plan3Yearly1: PropTypes.element,
  plan3Feature41: PropTypes.element,
  imageSrc: PropTypes.string,
  plan3Feature51: PropTypes.element,
  imageSrc1: PropTypes.string,
  plan1Feature1: PropTypes.element,
  plan2Feature11: PropTypes.element,
  plan3Feature31: PropTypes.element,
  plan31: PropTypes.element,
  text: PropTypes.element,
  plan2Action1: PropTypes.element,
  imageAlt1: PropTypes.string,
  plan3Feature11: PropTypes.element,
  plan2Feature21: PropTypes.element,
  plan1Yearly1: PropTypes.element,
  plan2Yearly1: PropTypes.element,
  plan2Feature41: PropTypes.element,
  plan1Feature21: PropTypes.element,
  text1: PropTypes.element,
  imageAlt: PropTypes.string,
  plan3Action1: PropTypes.element,
  plan1Feature31: PropTypes.element,
  plan1Price: PropTypes.element,
  plan11: PropTypes.element,
  plan1Action1: PropTypes.element,
  plan3Price: PropTypes.element,
  heading1: PropTypes.element,
  plan1Feature11: PropTypes.element,
  plan1Price1: PropTypes.element,
  rootClassName: PropTypes.string,
  plan3Feature21: PropTypes.element,
  plan2Price: PropTypes.element,
  plan2Feature31: PropTypes.element,
}

export default Pricing141
