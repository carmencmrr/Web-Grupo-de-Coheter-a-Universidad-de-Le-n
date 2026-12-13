import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Steps11 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="steps11-container thq-section-padding">
        <div className="steps11-thq-max-width-elm thq-section-max-width">
          <div className="steps11-thq-container-elm1 thq-card">
            <img
              loading="lazy"
              decoding="async"
              alt={props.step1ImageAlt3}
              src={props.step1ImageSrc3}
              className="steps11-image1 thq-img-ratio-1-1"
            />
            <h2 className="thq-heading-2">
              {props.step1Title3 ?? (
                <Fragment>
                  <span className="steps11-text15">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_nlNU9U'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </h2>
            <span className="steps11-thq-text-elm1 thq-body-small">
              {props.step1Description3 ?? (
                <Fragment>
                  <span className="steps11-text22">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_3hMEoV'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
            <span className="steps11-thq-text-elm2 thq-body-small">
              {props.step1Description32 ?? (
                <Fragment>
                  <span className="steps11-text21">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_MpYju7'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
            <span className="steps11-text11 thq-body-small">
              {props.step1Description3211 ?? (
                <Fragment>
                  <span className="steps11-text19">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_AZ8Hv2'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
          <div className="steps11-thq-container-elm2 thq-card">
            <img
              loading="lazy"
              decoding="async"
              alt={props.step1ImageAlt31}
              src={props.step1ImageSrc31}
              className="steps11-image2 thq-img-ratio-1-1"
            />
            <h2 className="thq-heading-2">
              {props.step1Title31 ?? (
                <Fragment>
                  <span className="steps11-text16">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_cmPuXm'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </h2>
            <span className="steps11-thq-text-elm3 thq-body-small">
              {props.step1Description322 ?? (
                <Fragment>
                  <span className="steps11-text20">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_vxNSLA'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
            <span className="steps11-text13 thq-body-small">
              {props.step1Description3213 ?? (
                <Fragment>
                  <span className="steps11-text18">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_eZLx0E'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
            <span className="steps11-text14 thq-body-small">
              {props.step1Description32111 ?? (
                <Fragment>
                  <span className="steps11-text17">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_wMJjcV'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .steps11-container {
            width: 100%;
            height: auto;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .steps11-thq-max-width-elm {
            gap: var(--dl-layout-space-unit);
            flex: 0 0 auto;
            width: 100%;
            height: auto;
            display: flex;
            align-items: flex-start;
            flex-direction: row;
          }
          .steps11-thq-container-elm1 {
            flex: 1;
            height: 461px;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: center;
            background-color: var(--dl-color-theme-neutral-light);
          }
          .steps11-image1 {
            width: 272px;
            height: var(--dl-layout-size-large);
          }
          .steps11-thq-text-elm1 {
            text-align: center;
          }
          .steps11-thq-text-elm2 {
            font-style: normal;
            text-align: center;
            font-weight: 700;
          }
          .steps11-text11 {
            text-align: center;
          }
          .steps11-thq-container-elm2 {
            flex: 1;
            height: 461px;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: center;
            background-color: var(--dl-color-theme-neutral-light);
          }
          .steps11-image2 {
            width: 272px;
            height: var(--dl-layout-size-large);
          }
          .steps11-thq-text-elm3 {
            text-align: center;
          }
          .steps11-text13 {
            font-style: normal;
            text-align: center;
            font-weight: 700;
          }
          .steps11-text14 {
            text-align: center;
          }
          .steps11-text15 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps11-text16 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps11-text17 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps11-text18 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps11-text19 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps11-text20 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps11-text21 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps11-text22 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          @media (max-width: 1600px) {
            .steps11-thq-container-elm1 {
              height: 605px;
              margin-bottom: 0px;
            }
            .steps11-thq-text-elm1 {
              font-style: normal;
              font-weight: 400;
            }
            .steps11-text11 {
              text-align: center;
            }
            .steps11-thq-container-elm2 {
              height: 612px;
              padding-top: 29px;
            }
            .steps11-text13 {
              padding: 0px;
              text-align: center;
              padding-top: 0px;
              border-radius: var(--dl-layout-radius-radius4);
            }
            .steps11-text14 {
              text-align: center;
            }
            .steps11-text17 {
              font-family: Arial;
              font-weight: 700;
            }
            .steps11-text18 {
              text-align: center;
              font-family: Arial;
            }
            .steps11-text19 {
              font-family: Arial;
              font-weight: 700;
            }
            .steps11-text20 {
              font-family: Arial;
            }
            .steps11-text21 {
              font-family: Arial;
            }
            .steps11-text22 {
              fill: var(--dl-color-theme-neutral-dark);
              color: var(--dl-color-theme-neutral-dark);
              font-family: Arial;
            }
          }
          @media (max-width: 991px) {
            .steps11-thq-max-width-elm {
              flex-direction: column;
            }
          }
          @media (max-width: 767px) {
            .steps11-thq-container-elm1 {
              width: 100%;
            }
            .steps11-thq-container-elm2 {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

Steps11.defaultProps = {
  step1Title3: undefined,
  step1ImageAlt31: 'Template Selection Image',
  step1Title31: undefined,
  step1Description32111: undefined,
  step1ImageAlt3: 'Template Selection Image',
  step1ImageSrc3:
    'https://images.unsplash.com/photo-1709281847981-73a69aa6f770?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2OTg1Mnw&ixlib=rb-4.0.3&q=80&w=1400',
  step1Description3213: undefined,
  step1ImageSrc31:
    'https://images.unsplash.com/photo-1709281847981-73a69aa6f770?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2OTg1Mnw&ixlib=rb-4.0.3&q=80&w=1400',
  step1Description3211: undefined,
  step1Description322: undefined,
  step1Description32: undefined,
  step1Description3: undefined,
}

Steps11.propTypes = {
  step1Title3: PropTypes.element,
  step1ImageAlt31: PropTypes.string,
  step1Title31: PropTypes.element,
  step1Description32111: PropTypes.element,
  step1ImageAlt3: PropTypes.string,
  step1ImageSrc3: PropTypes.string,
  step1Description3213: PropTypes.element,
  step1ImageSrc31: PropTypes.string,
  step1Description3211: PropTypes.element,
  step1Description322: PropTypes.element,
  step1Description32: PropTypes.element,
  step1Description3: PropTypes.element,
}

export default Steps11
