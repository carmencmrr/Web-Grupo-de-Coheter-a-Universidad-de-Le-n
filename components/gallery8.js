import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Gallery8 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="gallery8-thq-gallery3-elm thq-section-padding">
        <div className="gallery8-thq-max-width-elm thq-section-max-width">
          <div className="gallery8-thq-section-title-elm">
            <h2 className="gallery8-thq-text-elm1 thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="gallery8-text1">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_SjAYyG'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </h2>
            <span className="gallery8-thq-text-elm2 thq-body-large">
              {props.content1 ?? (
                <Fragment>
                  <span className="gallery8-text2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_uTCmIg'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
          <div className="gallery8-container">
            <div className="gallery8-thq-content-elm">
              <div
                data-thq="slider"
                data-navigation="true"
                data-pagination="true"
                className="gallery8-thq-slider-elm swiper"
              >
                <div data-thq="slider-wrapper" className="swiper-wrapper">
                  <div
                    data-thq="slider-slide"
                    className="gallery8-thq-slider-slide-elm1 swiper-slide"
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      alt={props.image1Alt}
                      src={props.image1Src}
                      className="gallery8-image1 thq-img-ratio-4-3"
                    />
                  </div>
                  <div
                    data-thq="slider-slide"
                    className="gallery8-thq-slider-slide-elm2 swiper-slide"
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      alt={props.image2Alt}
                      src={props.image2Src}
                      className="gallery8-image2 thq-img-ratio-4-3"
                    />
                  </div>
                  <div
                    data-thq="slider-slide"
                    className="gallery8-thq-slider-slide-elm3 swiper-slide"
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      alt={props.image3Alt}
                      src={props.image3Src}
                      className="gallery8-image3 thq-img-ratio-4-3"
                    />
                  </div>
                </div>
                <div
                  data-thq="slider-button-prev"
                  className="swiper-button-prev"
                ></div>
                <div
                  data-thq="slider-button-next"
                  className="swiper-button-next"
                ></div>
                <div
                  data-thq="slider-pagination"
                  className="gallery8-thq-slider-pagination-elm swiper-pagination swiper-pagination-bullets swiper-pagination-horizontal"
                >
                  <div
                    data-thq="slider-pagination-bullet"
                    className="swiper-pagination-bullet swiper-pagination-bullet-active"
                  ></div>
                  <div
                    data-thq="slider-pagination-bullet"
                    className="swiper-pagination-bullet"
                  ></div>
                  <div
                    data-thq="slider-pagination-bullet"
                    className="swiper-pagination-bullet"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .gallery8-thq-gallery3-elm {
            width: 100%;
            height: auto;
            display: flex;
            overflow: hidden;
            position: relative;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .gallery8-thq-max-width-elm {
            gap: var(--dl-layout-space-threeunits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .gallery8-thq-section-title-elm {
            gap: 24px;
            width: auto;
            display: flex;
            max-width: 800px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .gallery8-thq-text-elm1 {
            text-align: center;
          }
          .gallery8-thq-text-elm2 {
            text-align: center;
          }
          .gallery8-container {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: row;
          }
          .gallery8-thq-content-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
            justify-content: center;
          }
          .gallery8-thq-slider-elm {
            width: 100%;
            height: 770px;
            display: inline-block;
          }
          .gallery8-thq-slider-slide-elm1 {
            height: calc(100% - 20px);
            display: flex;
          }
          .gallery8-image1 {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .gallery8-thq-slider-slide-elm2 {
            height: calc(100% - 20px);
            display: flex;
          }
          .gallery8-image2 {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .gallery8-thq-slider-slide-elm3 {
            height: calc(100% - 20px);
            display: flex;
          }
          .gallery8-image3 {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .gallery8-thq-slider-pagination-elm {
            display: block;
          }
          .gallery8-text1 {
            display: inline-block;
          }
          .gallery8-text2 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .gallery8-thq-content-elm {
              align-items: center;
              flex-direction: column;
            }
          }
          @media (max-width: 767px) {
            .gallery8-thq-section-title-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
            .gallery8-thq-slider-elm {
              height: 550px;
            }
          }
          @media (max-width: 479px) {
            .gallery8-thq-slider-elm {
              height: 440px;
            }
          }
        `}
      </style>
    </>
  )
}

Gallery8.defaultProps = {
  heading1: undefined,
  image3Alt: 'Obras de arte en exhibición',
  image3Src:
    'https://images.unsplash.com/photo-1557672172-298e090bd0f1?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDEwfHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=1400',
  image1Src:
    'https://images.unsplash.com/photo-1552083974-186346191183?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE1fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=1400',
  image2Src:
    'https://images.unsplash.com/photo-1574169208507-84376144848b?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDN8fGFic3RyYWN0fGVufDB8fHx8MTcxMjc0NTExMHww&ixlib=rb-4.0.3&w=1400',
  content1: undefined,
  image1Alt: 'Imagen de la exposición de arte',
  image2Alt: 'Fotografía de la inauguración',
}

Gallery8.propTypes = {
  heading1: PropTypes.element,
  image3Alt: PropTypes.string,
  image3Src: PropTypes.string,
  image1Src: PropTypes.string,
  image2Src: PropTypes.string,
  content1: PropTypes.element,
  image1Alt: PropTypes.string,
  image2Alt: PropTypes.string,
}

export default Gallery8
