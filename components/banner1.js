import React from 'react'

import PropTypes from 'prop-types'

const Banner1 = (props) => {
  return (
    <>
      <div
        className={`banner1-container1 thq-section-padding ${props.rootClassName} `}
      >
        <div className="banner1-thq-max-width-elm thq-section-max-width">
          <div className="banner1-container2"></div>
        </div>
      </div>
      <style jsx>
        {`
          .banner1-container1 {
            gap: var(--dl-layout-space-unit);
            height: 852px;
            display: flex;
            position: relative;
            align-items: center;
            padding-top: var(--dl-layout-space-sixunits);
            padding-left: var(--dl-layout-space-sixunits);
            padding-right: var(--dl-layout-space-sixunits);
            padding-bottom: var(--dl-layout-space-sixunits);
          }
          .banner1-thq-max-width-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner1-container2 {
            gap: var(--dl-layout-space-halfunit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
        `}
      </style>
    </>
  )
}

Banner1.defaultProps = {
  rootClassName: '',
}

Banner1.propTypes = {
  rootClassName: PropTypes.string,
}

export default Banner1
