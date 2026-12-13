import React, { Fragment } from 'react'

import Script from 'dangerous-html/react'
import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Logos9 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div
        className={`logos9-container1 thq-section-padding ${props.rootClassName} `}
      >
        <div className="logos9-thq-max-width-elm thq-section-max-width">
          <h2 className="logos9-text1 thq-heading-2">
            {props.heading1 ?? (
              <Fragment>
                <span className="logos9-text2">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_KIxZvC'),
                    }}
                  ></span>
                </span>
              </Fragment>
            )}
          </h2>
        </div>
        <div className="logos9-container2 thq-mask-image-horizontal thq-animated-group-container-horizontal">
          <div className="thq-animated-group-horizontal">
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo1Alt}
              src={props.logo1Src}
              className="logos9-thq-logo1-elm1 thq-img-ratio-16-9"
            />
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo2Alt}
              src={props.logo2Src}
              className="logos9-thq-logo2-elm1 thq-img-ratio-16-9"
            />
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo3Alt}
              src={props.logo3Src}
              className="logos9-thq-logo3-elm1 thq-img-ratio-16-9"
            />
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo4Alt}
              src={props.logo4Src}
              className="logos9-thq-logo4-elm1 thq-img-ratio-16-9"
            />
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo5Alt}
              src={props.logo5Src}
              className="logos9-thq-logo5-elm1 thq-img-ratio-16-9"
            />
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo6Alt}
              src={props.logo6Src}
              className="logos9-thq-logo6-elm1 thq-img-ratio-16-9"
            />
          </div>
          <div className="thq-animated-group-horizontal">
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo1Alt}
              src={props.logo1Src}
              className="logos9-thq-logo1-elm2 thq-img-ratio-16-9"
            />
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo2Alt}
              src={props.logo2Src}
              className="logos9-thq-logo2-elm2 thq-img-ratio-16-9"
            />
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo3Alt}
              src={props.logo3Src}
              className="logos9-thq-logo3-elm2 thq-img-ratio-16-9"
            />
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo4Alt}
              src={props.logo4Src}
              className="logos9-thq-logo4-elm2 thq-img-ratio-16-9"
            />
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo5Alt}
              src={props.logo5Src}
              className="logos9-thq-logo5-elm2 thq-img-ratio-16-9"
            />
            <img
              loading="lazy"
              decoding="async"
              alt={props.logo6Alt}
              src={props.logo6Src}
              className="logos9-thq-logo6-elm2 thq-img-ratio-16-9"
            />
          </div>
        </div>
        <div>
          <div className="logos9-container6">
            <Script
              html={`<style>
  @keyframes scroll-x {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(calc(-100% - 16px));
    }
  }

  @keyframes scroll-y {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(calc(-100% - 16px));
    }
  }
</style>
`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .logos9-container1 {
            gap: var(--dl-layout-space-threeunits);
            width: 100%;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .logos9-thq-max-width-elm {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .logos9-text1 {
            text-align: center;
          }
          .logos9-container2 {
            width: 100%;
          }
          .logos9-thq-logo1-elm1 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-thq-logo2-elm1 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-thq-logo3-elm1 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-thq-logo4-elm1 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-thq-logo5-elm1 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-thq-logo6-elm1 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-thq-logo1-elm2 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-thq-logo2-elm2 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-thq-logo3-elm2 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-thq-logo4-elm2 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-thq-logo5-elm2 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-thq-logo6-elm2 {
            width: 200px;
            object-fit: contain;
          }
          .logos9-container6 {
            display: contents;
          }
          .logos9-text2 {
            display: inline-block;
          }
          @media (max-width: 767px) {
            .logos9-container1 {
              gap: var(--dl-layout-space-twounits);
            }
            .logos9-thq-max-width-elm {
              gap: var(--dl-layout-space-twounits);
            }
          }
        `}
      </style>
    </>
  )
}

Logos9.defaultProps = {
  logo3Alt: 'Logo de la empresa C',
  logo4Alt: 'Logo de la empresa D',
  logo6Src:
    'https://aheioqhobo.cloudimg.io/v7/_playground-bucket-v2.teleporthq.io_/84ec08e8-34e9-42c7-9445-d2806d156403/07f56a12-c428-4896-8819-194d1fef39f2?org_if_sml=1&q=80&force_format=original',
  logo1Alt: 'Logo de la empresa A',
  logo4Src:
    'https://aheioqhobo.cloudimg.io/v7/_playground-bucket-v2.teleporthq.io_/84ec08e8-34e9-42c7-9445-d2806d156403/c78f8e14-cf7b-4e8b-821c-3d6b89ed8db4?org_if_sml=1&q=80&force_format=original',
  logo2Src:
    'https://aheioqhobo.cloudimg.io/v7/_playground-bucket-v2.teleporthq.io_/84ec08e8-34e9-42c7-9445-d2806d156403/2cf31efa-183b-4247-920e-60025ea69bfe?org_if_sml=1&q=80&force_format=original',
  rootClassName: '',
  logo6Alt: 'Logo de la empresa F',
  logo5Src:
    'https://aheioqhobo.cloudimg.io/v7/_playground-bucket-v2.teleporthq.io_/84ec08e8-34e9-42c7-9445-d2806d156403/97476fa7-08ff-463d-99d2-c4ceb6ae9222?org_if_sml=1&q=80&force_format=original',
  logo5Alt: 'Logo de la empresa E',
  logo1Src:
    'https://aheioqhobo.cloudimg.io/v7/_playground-bucket-v2.teleporthq.io_/84ec08e8-34e9-42c7-9445-d2806d156403/838a2368-6357-4526-a3f3-57fee519d8ec?org_if_sml=1&q=80&force_format=original',
  logo2Alt: 'Logo de la empresa B',
  logo3Src:
    'https://aheioqhobo.cloudimg.io/v7/_playground-bucket-v2.teleporthq.io_/84ec08e8-34e9-42c7-9445-d2806d156403/49215785-2559-40a7-be66-9dd3bdf5eb7a?org_if_sml=1&q=80&force_format=original',
  heading1: undefined,
}

Logos9.propTypes = {
  logo3Alt: PropTypes.string,
  logo4Alt: PropTypes.string,
  logo6Src: PropTypes.string,
  logo1Alt: PropTypes.string,
  logo4Src: PropTypes.string,
  logo2Src: PropTypes.string,
  rootClassName: PropTypes.string,
  logo6Alt: PropTypes.string,
  logo5Src: PropTypes.string,
  logo5Alt: PropTypes.string,
  logo1Src: PropTypes.string,
  logo2Alt: PropTypes.string,
  logo3Src: PropTypes.string,
  heading1: PropTypes.element,
}

export default Logos9
