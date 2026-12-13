import React from 'react'

import PropTypes from 'prop-types'

const Footer4 = (props) => {
  return (
    <>
      <footer
        className={`footer4-thq-footer7-elm thq-section-padding ${props.rootClassName} `}
      >
        <div className="footer4-thq-max-width-elm thq-section-max-width">
          <div className="footer4-thq-content-elm">
            <div className="footer4-thq-logo-elm"></div>
            <div className="footer4-thq-links-elm"></div>
          </div>
          <div className="footer4-thq-credits-elm">
            <div className="thq-divider-horizontal"></div>
            <div className="footer4-thq-row-elm">
              <div className="footer4-container"></div>
              <div className="footer4-thq-footer-links-elm"></div>
            </div>
          </div>
        </div>
      </footer>
      <style jsx>
        {`
          .footer4-thq-footer7-elm {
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
          .footer4-thq-max-width-elm {
            gap: var(--dl-layout-space-threeunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .footer4-thq-content-elm {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .footer4-thq-logo-elm {
            gap: 24px;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            overflow: hidden;
            align-items: flex-start;
            flex-direction: column;
          }
          .footer4-thq-links-elm {
            gap: var(--dl-layout-space-twounits);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
          }
          .footer4-thq-credits-elm {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .footer4-thq-row-elm {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: space-between;
          }
          .footer4-container {
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
          }
          .footer4-thq-footer-links-elm {
            gap: 24px;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
          }
          @media (max-width: 767px) {
            .footer4-thq-row-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
              align-items: center;
              flex-direction: column;
              justify-content: center;
            }
          }
          @media (max-width: 479px) {
            .footer4-thq-max-width-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
            .footer4-thq-links-elm {
              flex-direction: column;
            }
            .footer4-thq-footer-links-elm {
              align-items: center;
              flex-direction: column;
              justify-content: center;
            }
          }
        `}
      </style>
    </>
  )
}

Footer4.defaultProps = {
  rootClassName: '',
}

Footer4.propTypes = {
  rootClassName: PropTypes.string,
}

export default Footer4
