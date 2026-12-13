import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Steps1 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div
        className={`steps1-container1 thq-section-padding ${props.rootClassName} `}
      >
        <div className="steps1-thq-max-width-elm thq-section-max-width">
          <div className="steps1-container2">
            <div className="steps1-container3 thq-card">
              <img
                loading="lazy"
                decoding="async"
                alt={props.step1ImageAlt3}
                src={props.step1ImageSrc3}
                className="steps1-image1 thq-img-ratio-1-1"
              />
              <h2 className="thq-heading-2">
                {props.step1Title3 ?? (
                  <Fragment>
                    <span className="steps1-text24">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_UUyzqA'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h2>
              <span className="steps1-thq-text-elm1 thq-body-small">
                {props.step1Description3 ?? (
                  <Fragment>
                    <span className="steps1-text32">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_Yto8AE'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
              <span className="steps1-thq-text-elm2 thq-body-small">
                {props.step1Description32 ?? (
                  <Fragment>
                    <span className="steps1-text27">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_-OydrB'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
              <span className="steps1-text11 thq-body-small">
                {props.step1Description321 ?? (
                  <Fragment>
                    <span className="steps1-text36">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_hEjkpW'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
              <span className="steps1-text12 thq-body-small">
                {props.step1Description3211 ?? (
                  <Fragment>
                    <span className="steps1-text37">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_CAfElD'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
              <span className="steps1-text13 thq-body-small">
                {props.step1Description3212 ?? (
                  <Fragment>
                    <span className="steps1-text34">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_2ibNWN'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
            </div>
            <div className="steps1-container4 thq-card">
              <h2 className="thq-heading-2">
                {props.step1Title31 ?? (
                  <Fragment>
                    <span className="steps1-text33">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_BOpLkq'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h2>
              <span className="steps1-text15 thq-body-small">
                {props.step1Description31 ?? (
                  <Fragment>
                    <span className="steps1-text30">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_p1foHA'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
              <span className="steps1-text16 thq-body-small">
                {props.step1Description321111 ?? (
                  <Fragment>
                    <span className="steps1-text29">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_WfBzMB'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
              <span className="steps1-text17 thq-body-small">
                {props.step1Description321211 ?? (
                  <Fragment>
                    <span className="steps1-text26">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_F3DElB'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
              <img
                loading="lazy"
                decoding="async"
                alt={props.imageAlt1}
                src={props.imageSrc1}
                className="steps1-image2"
              />
            </div>
            <div className="steps1-thq-container-elm thq-card">
              <img
                loading="lazy"
                decoding="async"
                alt={props.step1ImageAlt4}
                src={props.step1ImageSrc4}
                className="steps1-image3 thq-img-ratio-1-1"
              />
              <h2 className="thq-heading-2 steps1-text18">
                {props.step1Title3111 ?? (
                  <Fragment>
                    <span className="steps1-text28">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_BgfPRW'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h2>
              <span className="steps1-text19 thq-body-small">
                {props.step1Description3111 ?? (
                  <Fragment>
                    <span className="steps1-text25">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_YbySdd'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
              <span className="steps1-text20 thq-body-small">
                {props.step1Description3112 ?? (
                  <Fragment>
                    <span className="steps1-text35">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_coqXKz'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
              <span className="steps1-text21 thq-body-small">
                {props.step1Description32111 ?? (
                  <Fragment>
                    <span className="steps1-text23">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_VzFoDY'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
              <span className="steps1-text22 thq-body-small">
                {props.step1Description32121 ?? (
                  <Fragment>
                    <span className="steps1-text31">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_kWQL-1'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .steps1-container1 {
            width: 100%;
            height: auto;
            display: flex;
            position: relative;
            align-items: center;
            padding-top: 0px;
            padding-left: 0px;
            padding-right: 0px;
            flex-direction: column;
            padding-bottom: 0px;
            justify-content: center;
          }
          .steps1-thq-max-width-elm {
            gap: var(--dl-layout-space-unit);
            flex: 0 0 auto;
            width: 100%;
            height: auto;
            display: flex;
            align-items: flex-start;
            flex-direction: row;
          }
          .steps1-container2 {
            gap: var(--dl-layout-space-unit);
            flex: 1;
            display: flex;
            align-items: flex-start;
            flex-direction: row;
          }
          .steps1-container3 {
            width: 447px;
            height: 461px;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: center;
            background-color: var(--dl-color-theme-neutral-light);
          }
          .steps1-image1 {
            width: 272px;
            height: var(--dl-layout-size-large);
          }
          .steps1-thq-text-elm1 {
            text-align: center;
          }
          .steps1-thq-text-elm2 {
            text-align: center;
          }
          .steps1-text11 {
            text-align: center;
          }
          .steps1-text12 {
            text-align: center;
          }
          .steps1-text13 {
            text-align: center;
          }
          .steps1-container4 {
            flex: 1;
            height: 461px;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: center;
            background-color: var(--dl-color-theme-neutral-light);
          }
          .steps1-text15 {
            text-align: center;
          }
          .steps1-text16 {
            text-align: center;
          }
          .steps1-text17 {
            text-align: center;
          }
          .steps1-image2 {
            width: 200px;
            object-fit: cover;
          }
          .steps1-thq-container-elm {
            flex: 1;
            height: 461px;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: center;
            background-color: var(--dl-color-theme-neutral-light);
          }
          .steps1-image3 {
            width: 272px;
            height: var(--dl-layout-size-large);
          }
          .steps1-text19 {
            text-align: center;
          }
          .steps1-text20 {
            text-align: center;
          }
          .steps1-text21 {
            text-align: center;
          }
          .steps1-text22 {
            text-align: center;
          }
          .steps1-text23 {
            display: inline-block;
          }
          .steps1-text24 {
            display: inline-block;
          }
          .steps1-text25 {
            display: inline-block;
          }
          .steps1-text26 {
            display: inline-block;
          }
          .steps1-text27 {
            display: inline-block;
          }
          .steps1-text28 {
            display: inline-block;
          }
          .steps1-text29 {
            display: inline-block;
          }
          .steps1-text30 {
            display: inline-block;
          }
          .steps1-text31 {
            display: inline-block;
          }
          .steps1-text32 {
            display: inline-block;
          }
          .steps1-text33 {
            display: inline-block;
          }
          .steps1-text34 {
            display: inline-block;
          }
          .steps1-text35 {
            display: inline-block;
          }
          .steps1-text36 {
            display: inline-block;
          }
          .steps1-text37 {
            display: inline-block;
          }
          .steps1root-class-name {
            padding-top: var(--dl-layout-space-sixunits);
            padding-left: var(--dl-layout-space-fourunits);
            padding-right: var(--dl-layout-space-fourunits);
            padding-bottom: var(--dl-layout-space-fourunits);
          }

          @media (max-width: 1600px) {
            .steps1-container3 {
              height: 814px;
            }
            .steps1-thq-text-elm1 {
              font-style: normal;
              font-weight: 400;
            }
            .steps1-text11 {
              text-align: center;
              padding-top: 0px;
              border-radius: var(--dl-layout-radius-radius4);
            }
            .steps1-text12 {
              text-align: center;
            }
            .steps1-text13 {
              text-align: center;
            }
            .steps1-container4 {
              height: 714px;
              padding-top: 75px;
              margin-bottom: 0px;
            }
            .steps1-text16 {
              text-align: center;
            }
            .steps1-text17 {
              text-align: center;
            }
            .steps1-thq-container-elm {
              height: 821px;
              padding-top: 0px;
              padding-bottom: 0px;
            }
            .steps1-text18 {
              text-align: center;
            }
            .steps1-text21 {
              text-align: center;
            }
            .steps1-text22 {
              text-align: center;
            }
            .steps1-text23 {
              font-family: Arial;
              font-weight: 700;
            }
            .steps1-text25 {
              font-family: Arial;
            }
            .steps1-text26 {
              font-family: Arial;
            }
            .steps1-text27 {
              font-family: Arial;
            }
            .steps1-text29 {
              font-family: Arial;
              font-weight: 700;
            }
            .steps1-text30 {
              font-family: Arial;
            }
            .steps1-text31 {
              font-family: Arial;
            }
            .steps1-text32 {
              fill: var(--dl-color-theme-neutral-dark);
              color: var(--dl-color-theme-neutral-dark);
              font-family: Arial;
            }
            .steps1-text34 {
              font-family: Arial;
            }
            .steps1-text35 {
              font-family: Arial;
            }
            .steps1-text36 {
              font-family: Arial;
            }
            .steps1-text37 {
              font-family: Arial;
              font-weight: 700;
            }
            .steps1root-class-name {
              opacity: 1;
            }
          }
          @media (max-width: 991px) {
            .steps1-thq-max-width-elm {
              flex-direction: column;
            }
          }
          @media (max-width: 767px) {
            .steps1-container2 {
              flex-direction: column;
            }
            .steps1-container3 {
              width: 100%;
            }
            .steps1-container4 {
              width: 100%;
            }
            .steps1-thq-container-elm {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

Steps1.defaultProps = {
  step1Description32111: undefined,
  step1Title3: undefined,
  step1Description3111: undefined,
  step1Description321211: undefined,
  step1ImageAlt4: 'Template Selection Image',
  step1Description32: undefined,
  step1Title3111: undefined,
  step1Description321111: undefined,
  step1ImageSrc3:
    'https://images.unsplash.com/photo-1709281847981-73a69aa6f770?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2OTg1Mnw&ixlib=rb-4.0.3&q=80&w=1400',
  imageAlt1: 'image',
  imageSrc1: 'https://play.teleporthq.io/static/svg/default-img.svg',
  step1Description31: undefined,
  step1Description32121: undefined,
  step1Description3: undefined,
  step1ImageAlt3: 'Template Selection Image',
  step1Title31: undefined,
  step1Description3212: undefined,
  step1Description3112: undefined,
  step1Description321: undefined,
  step1Description3211: undefined,
  step1ImageSrc4:
    'https://images.unsplash.com/photo-1709281847981-73a69aa6f770?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2OTg1Mnw&ixlib=rb-4.0.3&q=80&w=1400',
  rootClassName: '',
}

Steps1.propTypes = {
  step1Description32111: PropTypes.element,
  step1Title3: PropTypes.element,
  step1Description3111: PropTypes.element,
  step1Description321211: PropTypes.element,
  step1ImageAlt4: PropTypes.string,
  step1Description32: PropTypes.element,
  step1Title3111: PropTypes.element,
  step1Description321111: PropTypes.element,
  step1ImageSrc3: PropTypes.string,
  imageAlt1: PropTypes.string,
  imageSrc1: PropTypes.string,
  step1Description31: PropTypes.element,
  step1Description32121: PropTypes.element,
  step1Description3: PropTypes.element,
  step1ImageAlt3: PropTypes.string,
  step1Title31: PropTypes.element,
  step1Description3212: PropTypes.element,
  step1Description3112: PropTypes.element,
  step1Description321: PropTypes.element,
  step1Description3211: PropTypes.element,
  step1ImageSrc4: PropTypes.string,
  rootClassName: PropTypes.string,
}

export default Steps1
