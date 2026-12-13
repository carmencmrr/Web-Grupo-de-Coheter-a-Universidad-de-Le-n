import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Testimonial5 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className={`thq-section-padding ${props.rootClassName} `}>
        <div className="testimonial5-thq-max-width-elm thq-section-max-width">
          <div
            data-thq="slider"
            data-loop="true"
            data-autoplay="true"
            data-navigation="true"
            data-pagination="true"
            data-autoplay-delay="5000"
            className="testimonial5-thq-slider-elm swiper"
          >
            <div data-thq="slider-wrapper" className="swiper-wrapper">
              <div
                data-thq="slider-slide"
                className="testimonial5-thq-slider-slide-elm1 swiper-slide"
              >
                <div className="testimonial5-container2">
                  <div className="testimonial5-thq-stars-elm1">
                    <span>
                      {props.text ?? (
                        <Fragment>
                          <span className="testimonial5-text7">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_y_wVwg'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <p className="thq-body-large">
                    {props.review1 ?? (
                      <Fragment>
                        <span className="testimonial5-text8">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_fel58B'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </p>
                  <div className="testimonial5-thq-avatar-elm1 thq-flex-row">
                    <div className="testimonial5-thq-avatar-content-elm1"></div>
                  </div>
                </div>
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.imageAlt}
                  src={props.imageSrc}
                  className="testimonial5-image1"
                />
              </div>
              <div
                data-thq="slider-slide"
                className="testimonial5-thq-slider-slide-elm2 swiper-slide"
              >
                <div className="testimonial5-container3">
                  <div className="testimonial5-thq-stars-elm2">
                    <span>
                      {props.text1 ?? (
                        <Fragment>
                          <span className="testimonial5-text9">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_nmQlHR'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <p className="thq-body-large">
                    {props.review2 ?? (
                      <Fragment>
                        <span className="testimonial5-text4">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_ZCZ2aS'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </p>
                  <div className="testimonial5-thq-avatar-elm2 thq-flex-row">
                    <div className="testimonial5-thq-avatar-content-elm2"></div>
                  </div>
                </div>
                <div className="testimonial5-container4">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.imageAlt3}
                    src={props.imageSrc3}
                    className="testimonial5-image2"
                  />
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.imageAlt4}
                    src={props.imageSrc4}
                    className="testimonial5-image3"
                  />
                </div>
              </div>
              <div
                data-thq="slider-slide"
                className="testimonial5-thq-slider-slide-elm3 swiper-slide"
              >
                <div className="testimonial5-container5">
                  <div className="testimonial5-thq-stars-elm3">
                    <span>
                      {props.text11 ?? (
                        <Fragment>
                          <span className="testimonial5-text5">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_B4JOww'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <p className="thq-body-large">
                    {props.review3 ?? (
                      <Fragment>
                        <span className="testimonial5-text6">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_xb3gkY'),
                            }}
                          ></span>
                        </span>
                      </Fragment>
                    )}
                  </p>
                  <div className="testimonial5-thq-avatar-elm3 thq-flex-row">
                    <div className="testimonial5-thq-avatar-content-elm3"></div>
                  </div>
                </div>
              </div>
            </div>
            <div
              data-thq="slider-pagination"
              className="testimonial5-thq-slider-pagination-elm swiper-pagination swiper-pagination-bullets swiper-pagination-horizontal"
            >
              <div
                data-thq="slider-pagination-bullet"
                className="swiper-pagination-bullet swiper-pagination-bullet-active"
              ></div>
              <div
                data-thq="slider-pagination-bullet"
                className="swiper-pagination-bullet swiper-pagination-bullet-active"
              ></div>
              <div
                data-thq="slider-pagination-bullet"
                className="swiper-pagination-bullet swiper-pagination-bullet-active"
              ></div>
            </div>
            <div
              data-thq="slider-button-prev"
              className="testimonial5-thq-slider-button-prev-elm swiper-button-prev"
            ></div>
            <div
              data-thq="slider-button-next"
              className="testimonial5-thq-slider-button-next-elm swiper-button-next"
            ></div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .testimonial5-thq-max-width-elm {
            display: flex;
            position: relative;
            align-items: flex-start;
            flex-direction: column;
          }
          .testimonial5-thq-slider-elm {
            width: 100%;
            height: auto;
            display: inline-block;
            position: relative;
          }
          .testimonial5-thq-slider-slide-elm1 {
            display: flex;
            padding: var(--dl-layout-space-fiveunits);
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .testimonial5-container2 {
            gap: var(--dl-layout-space-twounits);
            flex: 0 0 auto;
            width: auto;
            display: flex;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .testimonial5-thq-stars-elm1 {
            display: flex;
            align-items: center;
            flex-direction: row;
          }
          .testimonial5-thq-avatar-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
          }
          .testimonial5-thq-avatar-content-elm1 {
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .testimonial5-image1 {
            width: 120px;
            height: 95px;
            object-fit: cover;
          }
          .testimonial5-thq-slider-slide-elm2 {
            display: flex;
            padding: var(--dl-layout-space-fiveunits);
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .testimonial5-container3 {
            gap: var(--dl-layout-space-twounits);
            flex: 0 0 auto;
            width: auto;
            display: flex;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .testimonial5-thq-stars-elm2 {
            display: flex;
            align-items: center;
            flex-direction: row;
          }
          .testimonial5-thq-avatar-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
          }
          .testimonial5-thq-avatar-content-elm2 {
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .testimonial5-container4 {
            flex: 0 0 auto;
            width: auto;
            height: 130px;
            display: flex;
            align-items: flex-start;
            justify-content: center;
          }
          .testimonial5-image2 {
            width: 200px;
            object-fit: cover;
          }
          .testimonial5-image3 {
            width: 200px;
            object-fit: cover;
          }
          .testimonial5-thq-slider-slide-elm3 {
            display: flex;
            padding: var(--dl-layout-space-fiveunits);
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .testimonial5-container5 {
            gap: var(--dl-layout-space-twounits);
            flex: 0 0 auto;
            width: auto;
            display: flex;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .testimonial5-thq-stars-elm3 {
            display: flex;
            align-items: center;
            flex-direction: row;
          }
          .testimonial5-thq-avatar-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
          }
          .testimonial5-thq-avatar-content-elm3 {
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .testimonial5-thq-slider-pagination-elm {
            width: 100%;
            display: block;
          }
          .testimonial5-thq-slider-button-prev-elm {
            display: block;
          }
          .testimonial5-thq-slider-button-next-elm {
            display: block;
          }
          .testimonial5-text4 {
            display: inline-block;
          }
          .testimonial5-text5 {
            display: inline-block;
            font-size: 30px;
            font-style: normal;
            font-weight: 500;
          }
          .testimonial5-text6 {
            display: inline-block;
          }
          .testimonial5-text7 {
            display: inline-block;
            font-size: 30px;
            font-style: normal;
            font-weight: 500;
          }
          .testimonial5-text8 {
            display: inline-block;
          }
          .testimonial5-text9 {
            display: inline-block;
            font-size: 30px;
            font-style: normal;
            font-weight: 500;
          }
          @media (max-width: 1600px) {
            .testimonial5-image2 {
              width: 177px;
              height: 121px;
            }
            .testimonial5-text5 {
              font-size: 30px;
              font-style: normal;
              font-weight: 500;
            }
            .testimonial5-text9 {
              font-size: 30px;
              font-style: normal;
              font-weight: 500;
            }
          }
          @media (max-width: 767px) {
            .testimonial5-thq-slider-slide-elm1 {
              padding: var(--dl-layout-space-threeunits);
            }
            .testimonial5-thq-avatar-elm1 {
              flex-direction: column;
            }
            .testimonial5-thq-slider-slide-elm2 {
              padding: var(--dl-layout-space-threeunits);
            }
            .testimonial5-thq-avatar-elm2 {
              flex-direction: column;
            }
            .testimonial5-thq-slider-slide-elm3 {
              padding: var(--dl-layout-space-threeunits);
            }
            .testimonial5-thq-avatar-elm3 {
              flex-direction: column;
            }
          }
          @media (max-width: 479px) {
            .testimonial5-thq-slider-slide-elm1 {
              padding: var(--dl-layout-space-oneandhalfunits);
            }
            .testimonial5-thq-avatar-content-elm1 {
              align-items: center;
              justify-content: center;
            }
            .testimonial5-thq-slider-slide-elm2 {
              padding: var(--dl-layout-space-oneandhalfunits);
            }
            .testimonial5-thq-avatar-content-elm2 {
              align-items: center;
              justify-content: center;
            }
            .testimonial5-thq-slider-slide-elm3 {
              padding: var(--dl-layout-space-oneandhalfunits);
            }
            .testimonial5-thq-avatar-content-elm3 {
              align-items: center;
              justify-content: center;
            }
          }
        `}
      </style>
    </>
  )
}

Testimonial5.defaultProps = {
  imageAlt: 'image',
  imageSrc3: '/fotos ya usadas/escudo-escuela-leon_logo%20(1)-200h.png',
  review2: undefined,
  imageAlt3: 'image',
  imageSrc: '/fotos ya usadas/maingcule-200h.png',
  text11: undefined,
  review3: undefined,
  text: undefined,
  review1: undefined,
  imageSrc4: '/fotos ya usadas/escudo-txtderecha-200h.png',
  text1: undefined,
  rootClassName: '',
  imageAlt4: 'image',
}

Testimonial5.propTypes = {
  imageAlt: PropTypes.string,
  imageSrc3: PropTypes.string,
  review2: PropTypes.element,
  imageAlt3: PropTypes.string,
  imageSrc: PropTypes.string,
  text11: PropTypes.element,
  review3: PropTypes.element,
  text: PropTypes.element,
  review1: PropTypes.element,
  imageSrc4: PropTypes.string,
  text1: PropTypes.element,
  rootClassName: PropTypes.string,
  imageAlt4: PropTypes.string,
}

export default Testimonial5
