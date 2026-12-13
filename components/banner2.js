import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Banner2 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div
        className={`banner2-container1 thq-section-padding ${props.rootClassName} `}
      >
        <div className="banner2-thq-max-width-elm thq-section-max-width">
          <div className="banner2-container2">
            <h2 className="banner2-thq-title-elm thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="banner2-text3">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_52-Ni7'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </h2>
            <h3 className="banner2-text1 thq-heading-3">
              {props.content1 ?? (
                <Fragment>
                  <span className="banner2-text2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_3Bwq3S'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </h3>
          </div>
          <video
            src={props.video1Src}
            loop
            muted
            poster={props.video1Poster}
            autoPlay
            className="banner2-video"
          ></video>
        </div>
      </div>
      <style jsx>
        {`
          .banner2-container1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .banner2-thq-max-width-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner2-container2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            z-index: 100;
            align-items: center;
            flex-direction: column;
          }
          .banner2-thq-title-elm {
            text-align: center;
          }
          .banner2-text1 {
            text-align: center;
          }
          .banner2-video {
            top: 0px;
            left: 0px;
            width: 100%;
            height: 100%;
            position: absolute;
            object-fit: cover;
          }
          .banner2-text2 {
            display: inline-block;
          }
          .banner2-text3 {
            display: inline-block;
          }
        `}
      </style>
    </>
  )
}

Banner2.defaultProps = {
  content1: undefined,
  heading1: undefined,
  video1Poster:
    'https://images.pexels.com/videos/9772299/pictures/preview-0.jpeg',
  rootClassName: '',
  video1Src:
    'https://videos.pexels.com/video-files/9772299/9772299-hd_1280_720_25fps.mp4',
}

Banner2.propTypes = {
  content1: PropTypes.element,
  heading1: PropTypes.element,
  video1Poster: PropTypes.string,
  rootClassName: PropTypes.string,
  video1Src: PropTypes.string,
}

export default Banner2
