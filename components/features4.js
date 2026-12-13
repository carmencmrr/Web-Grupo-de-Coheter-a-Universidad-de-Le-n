import React from 'react'

import PropTypes from 'prop-types'

const Features4 = (props) => {
  return (
    <>
      <div className="features4-thq-layout301-elm thq-section-padding">
        <img
          loading="lazy"
          decoding="async"
          alt={props.imageAlt1}
          src={props.imageSrc1}
          className="features4-image"
        />
        <div className="features4-thq-max-width-elm thq-section-max-width"></div>
      </div>
      <style jsx>
        {`
          .features4-thq-layout301-elm {
            gap: var(--dl-layout-space-fiveunits);
            width: 100%;
            height: auto;
            display: flex;
            overflow: hidden;
            position: relative;
            box-shadow: 5px 5px 10px 0px #d4d4d4;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
            background-size: cover;
            justify-content: center;
            background-image: url('https://play.teleporthq.io/static/svg/default-img.svg');
          }
          .features4-image {
            width: 318px;
            height: 633px;
            object-fit: cover;
          }
          .features4-thq-max-width-elm {
            gap: var(--dl-layout-space-threeunits);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          @media (max-width: 479px) {
            .features4-thq-max-width-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
          }
        `}
      </style>
    </>
  )
}

Features4.defaultProps = {
  imageAlt1: 'image',
  imageSrc1:
    '/fotos ya usadas/whatsapp%20image%202025-05-05%20at%2015.56.33-400w.jpeg',
}

Features4.propTypes = {
  imageAlt1: PropTypes.string,
  imageSrc1: PropTypes.string,
}

export default Features4
