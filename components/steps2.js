import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

import Steps1 from './steps1'
import Steps11 from './steps11'
import { useGlobalContext } from '@/global-context'

const Steps2 = (props) => {
  const translate = useTranslations()
  const { locale, locales } = useGlobalContext()
  return (
    <>
      <div
        className={`steps2-container thq-section-padding ${props.rootClassName} `}
      >
        <h2 className="steps2-thq-text-elm thq-heading-2">
          <span
            dangerouslySetInnerHTML={{
              __html: translate.raw('text_LuV_Ue'),
            }}
          ></span>
        </h2>
        <Steps1
          imageSrc1="/fotos ya usadas/qrinstagcule-800h.png"
          step1Title3={
            <Fragment>
              <span className="steps2-text10">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_Hw_0IT'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Title31={
            <Fragment>
              <span className="steps2-text11">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_Ria6-C'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          rootClassName="steps1root-class-name"
          step1ImageSrc3="/fotos ya usadas/asl_jdhasd-1400w.png"
          step1ImageSrc4="/fotos ya usadas/vista2-1400w.png"
          step1Title3111={
            <Fragment>
              <span className="steps2-text12">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_pd2LGo'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1ImageSrc31="/fotos ya usadas/qrinstagcule-800h.png"
          step1Description3={
            <Fragment>
              <span className="steps2-text13">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_1vuuWm'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description31={
            <Fragment>
              <span className="steps2-text14">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_qiXaN4'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description32={
            <Fragment>
              <span className="steps2-text15">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_EXw8l3'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description321={
            <Fragment>
              <span className="steps2-text16">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_YMn4-c'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description3111={
            <Fragment>
              <span className="steps2-text17">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_0vzkbN'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description3112={
            <Fragment>
              <span className="steps2-text18">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_GxStxT'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description3211={
            <Fragment>
              <span className="steps2-text19">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_uZpiD7'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description3212={
            <Fragment>
              <span className="steps2-text20">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_ojLS8v'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description32111={
            <Fragment>
              <span className="steps2-text21">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_ow090u'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description32121={
            <Fragment>
              <span className="steps2-text22">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text__YFKWl'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description321111={
            <Fragment>
              <span className="steps2-text23">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_ck9JNH'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description321211={
            <Fragment>
              <span className="steps2-text24">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_54n6Ox'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          locale={props?.locale ?? ''}
        ></Steps1>
        <Steps11
          step1Title3={
            <Fragment>
              <span className="steps2-text25">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_PRgKG4'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Title31={
            <Fragment>
              <span className="steps2-text26">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_DbN2LK'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1ImageSrc3="/fotos ya usadas/photo-2025-04-30-22-35-57-1400w.jpg"
          step1ImageSrc31="/fotos ya usadas/portada5-1400w.png"
          step1Description3={
            <Fragment>
              <span className="steps2-text27">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_HdHLah'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description32={
            <Fragment>
              <span className="steps2-text28">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_jRQM22'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description322={
            <Fragment>
              <span className="steps2-text29">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_gdTX_L'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description3211={
            <Fragment>
              <span className="steps2-text30">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_60anMR'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description3213={
            <Fragment>
              <span className="steps2-text31">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_VBQhL7'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          step1Description32111={
            <Fragment>
              <span className="steps2-text32">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_J1JJ9s'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          locale={props?.locale ?? ''}
        ></Steps11>
      </div>
      <style jsx>
        {`
          .steps2-container {
            width: 100%;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            background-size: cover;
            justify-content: center;
            background-image: url('https://play.teleporthq.io/static/svg/placeholders/no-image.svg');
          }
          .steps2-thq-text-elm {
            fill: var(--dl-color-theme-secondary1);
            color: var(--dl-color-theme-secondary1);
            font-family: 'Montserrat';
            margin-bottom: var(--dl-layout-space-sixunits);
            text-transform: uppercase;
          }
          .steps2-text10 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text11 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text12 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text13 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text14 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text15 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text16 {
            display: inline-block;
            font-family: 'Arial';
          }
          .steps2-text17 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text18 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text19 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text20 {
            display: inline-block;
          }
          .steps2-text21 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text22 {
            display: inline-block;
          }
          .steps2-text23 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text24 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text25 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text26 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text27 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text28 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text29 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text30 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text31 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          .steps2-text32 {
            display: inline-block;
            font-family: 'Montserrat';
          }
          @media (max-width: 1600px) {
            .steps2-text13 {
              fill: var(--dl-color-theme-neutral-dark);
              color: var(--dl-color-theme-neutral-dark);
              font-family: Arial;
            }
            .steps2-text14 {
              font-family: Arial;
            }
            .steps2-text15 {
              font-family: Arial;
            }
            .steps2-text16 {
              font-family: Arial;
            }
            .steps2-text17 {
              font-family: Arial;
            }
            .steps2-text18 {
              font-family: Arial;
            }
            .steps2-text19 {
              font-family: Arial;
              font-weight: 700;
            }
            .steps2-text20 {
              font-family: Arial;
            }
            .steps2-text21 {
              font-family: Arial;
              font-weight: 700;
            }
            .steps2-text22 {
              font-family: Arial;
            }
            .steps2-text23 {
              font-family: Arial;
              font-weight: 700;
            }
            .steps2-text24 {
              font-family: Arial;
            }
            .steps2-text27 {
              fill: var(--dl-color-theme-neutral-dark);
              color: var(--dl-color-theme-neutral-dark);
              font-family: Arial;
            }
            .steps2-text28 {
              font-family: Arial;
            }
            .steps2-text29 {
              font-family: Arial;
            }
            .steps2-text30 {
              font-family: Arial;
              font-weight: 700;
            }
            .steps2-text31 {
              text-align: center;
              font-family: Arial;
            }
            .steps2-text32 {
              font-family: Arial;
              font-weight: 700;
            }
          }
        `}
      </style>
    </>
  )
}

Steps2.defaultProps = {
  rootClassName: '',
}

Steps2.propTypes = {
  rootClassName: PropTypes.string,
}

export default Steps2
