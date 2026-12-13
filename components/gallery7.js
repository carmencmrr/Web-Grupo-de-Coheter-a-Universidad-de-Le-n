import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Gallery7 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="gallery7-thq-gallery3-elm thq-section-padding">
        <div className="gallery7-thq-max-width-elm">
          <div className="gallery7-thq-section-title-elm">
            <h2 className="gallery7-thq-text-elm1 thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="gallery7-text1">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_84163u'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </h2>
            <span className="gallery7-thq-text-elm2 thq-body-large">
              {props.content1 ?? (
                <Fragment>
                  <span className="gallery7-text2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_1bemUk'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
          <div className="gallery7-container1">
            <div className="gallery7-thq-content-elm">
              <div className="gallery7-container2">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image1Alt}
                  src={props.image1Src}
                  className="gallery7-thq-image1-elm thq-img-ratio-1-1"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image2Alt}
                  src={props.image2Src}
                  className="gallery7-thq-image2-elm thq-img-ratio-1-1"
                />
              </div>
              <div className="gallery7-container3">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image3Alt}
                  src={props.image3Src}
                  className="gallery7-thq-image3-elm thq-img-ratio-4-3"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image4Alt}
                  src={props.image4Src}
                  className="gallery7-thq-image4-elm thq-img-ratio-1-1"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image5Alt}
                  src={props.image5Src}
                  className="gallery7-thq-image5-elm thq-img-ratio-4-3"
                />
              </div>
              <div className="gallery7-container4">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image6Alt}
                  src={props.image6Src}
                  className="gallery7-thq-image6-elm thq-img-ratio-1-1"
                />
                <img
                  loading="lazy"
                  decoding="async"
                  alt={props.image7Alt}
                  src={props.image7Src}
                  className="gallery7-thq-image7-elm thq-img-ratio-1-1"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .gallery7-thq-gallery3-elm {
            width: 100%;
            height: auto;
            display: flex;
            overflow: hidden;
            position: relative;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .gallery7-thq-max-width-elm {
            gap: var(--dl-layout-space-threeunits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .gallery7-thq-section-title-elm {
            gap: 24px;
            width: auto;
            display: flex;
            max-width: 800px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .gallery7-thq-text-elm1 {
            text-align: center;
          }
          .gallery7-thq-text-elm2 {
            text-align: center;
          }
          .gallery7-container1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: row;
          }
          .gallery7-thq-content-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
            justify-content: center;
          }
          .gallery7-container2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            height: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .gallery7-thq-image1-elm {
            width: 100%;
            height: 440px;
            object-fit: cover;
          }
          .gallery7-thq-image2-elm {
            width: 100%;
            height: 440px;
            object-fit: cover;
          }
          .gallery7-container3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            height: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .gallery7-thq-image3-elm {
            width: 100%;
            height: 240px;
            object-fit: cover;
          }
          .gallery7-thq-image4-elm {
            width: 100%;
            height: 440px;
            object-fit: cover;
          }
          .gallery7-thq-image5-elm {
            width: 100%;
            height: 240px;
            object-fit: cover;
          }
          .gallery7-container4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            height: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .gallery7-thq-image6-elm {
            width: 100%;
            height: 440px;
            object-fit: cover;
          }
          .gallery7-thq-image7-elm {
            width: 100%;
            height: 440px;
            object-fit: cover;
          }
          .gallery7-text1 {
            display: inline-block;
          }
          .gallery7-text2 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .gallery7-thq-content-elm {
              align-items: center;
              flex-direction: column;
            }
            .gallery7-container2 {
              width: 100%;
            }
            .gallery7-thq-image1-elm {
              flex: 0 0 auto;
              width: 100%;
            }
            .gallery7-container3 {
              width: 100%;
            }
            .gallery7-container4 {
              width: 100%;
            }
          }
          @media (max-width: 767px) {
            .gallery7-thq-section-title-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
          }
        `}
      </style>
    </>
  )
}

Gallery7.defaultProps = {
  image7Alt: 'Altura de la imagen 7',
  image3Src:
    'https://images.unsplash.com/photo-1552083974-186346191183?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE1fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=1500',
  image2Alt: 'Altura de la imagen 2',
  image4Src:
    'https://images.unsplash.com/photo-1557672172-298e090bd0f1?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDEwfHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=1500',
  heading1: undefined,
  image6Alt: 'Altura de la imagen 6',
  image7Src:
    'https://images.unsplash.com/photo-1564089957880-517edea1afc5?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDc0fHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA5Mjg2MTV8MA&ixlib=rb-4.0.3&w=1500',
  image1Alt: 'Altura de la imagen 1',
  image5Src:
    'https://images.unsplash.com/photo-1574169208507-84376144848b?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDN8fGFic3RyYWN0fGVufDB8fHx8MTcxMjc0NTExMHww&ixlib=rb-4.0.3&w=1500',
  image5Alt: 'Altura de la imagen 5',
  image2Src:
    'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDJ8fGFic3RyYWN0fGVufDB8fHx8MTcxMjc0NTExMHww&ixlib=rb-4.0.3&w=1500',
  image6Src:
    'https://images.unsplash.com/photo-1617140237060-d09a58ba8edd?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDgzfHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA5Mjg2MTV8MA&ixlib=rb-4.0.3&w=1500',
  image1Src:
    'https://images.unsplash.com/photo-1561212044-bac5ef688a07?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDIyfHxhYnN0cmFjdHxlbnwwfHx8fDE3MTA4NzA5MzB8MA&ixlib=rb-4.0.3&w=1500',
  image3Alt: 'Altura de la imagen 3',
  image4Alt: 'Altura de la imagen 4',
  content1: undefined,
}

Gallery7.propTypes = {
  image7Alt: PropTypes.string,
  image3Src: PropTypes.string,
  image2Alt: PropTypes.string,
  image4Src: PropTypes.string,
  heading1: PropTypes.element,
  image6Alt: PropTypes.string,
  image7Src: PropTypes.string,
  image1Alt: PropTypes.string,
  image5Src: PropTypes.string,
  image5Alt: PropTypes.string,
  image2Src: PropTypes.string,
  image6Src: PropTypes.string,
  image1Src: PropTypes.string,
  image3Alt: PropTypes.string,
  image4Alt: PropTypes.string,
  content1: PropTypes.element,
}

export default Gallery7
