import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Team1 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="thq-section-padding">
        <div className="team1-thq-max-width-elm thq-section-max-width">
          <div className="team1-thq-section-title-elm">
            <span className="thq-body-small team1-thq-text-elm10">
              {props.content1 ?? (
                <Fragment>
                  <span className="team1-text25">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_WxXrQp'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
            <div className="team1-thq-content-elm10">
              <h2 className="thq-heading-2 team1-thq-text-elm11">
                {props.heading1 ?? (
                  <Fragment>
                    <span className="team1-text39">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_9UaI4Y'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h2>
              <p className="thq-body-large team1-thq-text-elm12">
                {props.content2 ?? (
                  <Fragment>
                    <span className="team1-text19">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_-5U2Mr'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </p>
            </div>
          </div>
          <div className="team1-thq-content-elm11">
            <div className="team1-thq-content-elm12">
              <div className="team1-thq-row-elm1">
                <div className="team1-container1">
                  <div className="team1-thq-card-elm1">
                    <img
                      loading="lazy"
                      decoding="async"
                      alt={props.member1Alt}
                      src={props.member1Src}
                      className="team1-thq-placeholder-image-elm1 thq-img-round thq-img-ratio-1-1"
                    />
                    <div className="team1-thq-content-elm13">
                      <div className="team1-thq-title-elm1">
                        <span className="team1-thq-text-elm13 thq-body-small">
                          {props.member1 ?? (
                            <Fragment>
                              <span className="team1-text28">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_x2iTXb'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="team1-thq-text-elm14 thq-body-small">
                          {props.member1Job ?? (
                            <Fragment>
                              <span className="team1-text34">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_I-7jTi'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                      <span className="team1-thq-text-elm15 thq-body-small">
                        {props.member1Content ?? (
                          <Fragment>
                            <span className="team1-text15">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_coRoS2'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="team1-thq-social-icons-elm1">
                      <svg
                        viewBox="0 0 877.7142857142857 1024"
                        className="thq-icon-small"
                      >
                        <path d="M135.429 808h132v-396.571h-132v396.571zM276 289.143c-0.571-38.857-28.571-68.571-73.714-68.571s-74.857 29.714-74.857 68.571c0 37.714 28.571 68.571 73.143 68.571h0.571c46.286 0 74.857-30.857 74.857-68.571zM610.286 808h132v-227.429c0-121.714-65.143-178.286-152-178.286-70.857 0-102.286 39.429-119.429 66.857h1.143v-57.714h-132s1.714 37.143 0 396.571v0h132v-221.714c0-11.429 0.571-23.429 4-32 9.714-23.429 31.429-48 68-48 47.429 0 66.286 36 66.286 89.714v212zM877.714 237.714v548.571c0 90.857-73.714 164.571-164.571 164.571h-548.571c-90.857 0-164.571-73.714-164.571-164.571v-548.571c0-90.857 73.714-164.571 164.571-164.571h548.571c90.857 0 164.571 73.714 164.571 164.571z"></path>
                      </svg>
                      <svg
                        viewBox="0 0 950.8571428571428 1024"
                        className="thq-icon-small"
                      >
                        <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="team1-thq-card-elm2">
                    <img
                      loading="lazy"
                      decoding="async"
                      alt={props.member2Alt}
                      src={props.member2Src}
                      className="team1-thq-placeholder-image-elm2 thq-img-round thq-img-ratio-1-1"
                    />
                    <div className="team1-thq-content-elm14">
                      <div className="team1-thq-title-elm2">
                        <span className="team1-thq-text-elm16 thq-body-small">
                          {props.member2 ?? (
                            <Fragment>
                              <span className="team1-text26">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_RBfMvg'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="team1-thq-text-elm17 thq-body-small">
                          {props.member2Job ?? (
                            <Fragment>
                              <span className="team1-text24">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_YBTP3t'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                      <span className="team1-thq-text-elm18 thq-body-small">
                        {props.member2Content ?? (
                          <Fragment>
                            <span className="team1-text18">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_vvu_8W'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="team1-thq-social-icons-elm2">
                      <svg
                        viewBox="0 0 877.7142857142857 1024"
                        className="thq-icon-small"
                      >
                        <path d="M135.429 808h132v-396.571h-132v396.571zM276 289.143c-0.571-38.857-28.571-68.571-73.714-68.571s-74.857 29.714-74.857 68.571c0 37.714 28.571 68.571 73.143 68.571h0.571c46.286 0 74.857-30.857 74.857-68.571zM610.286 808h132v-227.429c0-121.714-65.143-178.286-152-178.286-70.857 0-102.286 39.429-119.429 66.857h1.143v-57.714h-132s1.714 37.143 0 396.571v0h132v-221.714c0-11.429 0.571-23.429 4-32 9.714-23.429 31.429-48 68-48 47.429 0 66.286 36 66.286 89.714v212zM877.714 237.714v548.571c0 90.857-73.714 164.571-164.571 164.571h-548.571c-90.857 0-164.571-73.714-164.571-164.571v-548.571c0-90.857 73.714-164.571 164.571-164.571h548.571c90.857 0 164.571 73.714 164.571 164.571z"></path>
                      </svg>
                      <svg
                        viewBox="0 0 950.8571428571428 1024"
                        className="thq-icon-small"
                      >
                        <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="team1-container2">
                  <div className="team1-thq-card-elm3">
                    <img
                      loading="lazy"
                      decoding="async"
                      alt={props.member3Alt}
                      src={props.member3Src}
                      className="team1-thq-placeholder-image-elm3 thq-img-round thq-img-ratio-1-1"
                    />
                    <div className="team1-thq-content-elm15">
                      <div className="team1-thq-title-elm3">
                        <span className="team1-thq-text-elm19 thq-body-small">
                          {props.member3 ?? (
                            <Fragment>
                              <span className="team1-text33">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_exqjek'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="team1-thq-text-elm20 thq-body-small">
                          {props.member3Job ?? (
                            <Fragment>
                              <span className="team1-text22">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_qFSIGP'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                      <span className="team1-thq-text-elm21 thq-body-small">
                        {props.member3Content ?? (
                          <Fragment>
                            <span className="team1-text23">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_FLNh2O'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="team1-thq-social-icons-elm3">
                      <svg
                        viewBox="0 0 877.7142857142857 1024"
                        className="thq-icon-small"
                      >
                        <path d="M135.429 808h132v-396.571h-132v396.571zM276 289.143c-0.571-38.857-28.571-68.571-73.714-68.571s-74.857 29.714-74.857 68.571c0 37.714 28.571 68.571 73.143 68.571h0.571c46.286 0 74.857-30.857 74.857-68.571zM610.286 808h132v-227.429c0-121.714-65.143-178.286-152-178.286-70.857 0-102.286 39.429-119.429 66.857h1.143v-57.714h-132s1.714 37.143 0 396.571v0h132v-221.714c0-11.429 0.571-23.429 4-32 9.714-23.429 31.429-48 68-48 47.429 0 66.286 36 66.286 89.714v212zM877.714 237.714v548.571c0 90.857-73.714 164.571-164.571 164.571h-548.571c-90.857 0-164.571-73.714-164.571-164.571v-548.571c0-90.857 73.714-164.571 164.571-164.571h548.571c90.857 0 164.571 73.714 164.571 164.571z"></path>
                      </svg>
                      <svg
                        viewBox="0 0 950.8571428571428 1024"
                        className="thq-icon-small"
                      >
                        <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="team1-thq-card-elm4">
                    <img
                      loading="lazy"
                      decoding="async"
                      alt={props.member4Alt}
                      src={props.member4Src}
                      className="team1-thq-placeholder-image-elm4 thq-img-round thq-img-ratio-1-1"
                    />
                    <div className="team1-thq-content-elm16">
                      <div className="team1-thq-title-elm4">
                        <span className="team1-thq-text-elm22 thq-body-small">
                          {props.member4 ?? (
                            <Fragment>
                              <span className="team1-text27">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_0Y_l1I'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="team1-thq-text-elm23 thq-body-small">
                          {props.member4Job ?? (
                            <Fragment>
                              <span className="team1-text12">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_IYkI1J'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                      <span className="team1-thq-text-elm24 thq-body-small">
                        {props.member4Content ?? (
                          <Fragment>
                            <span className="team1-text30">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_vt6z-O'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="team1-thq-social-icons-elm4">
                      <svg
                        viewBox="0 0 877.7142857142857 1024"
                        className="thq-icon-small"
                      >
                        <path d="M135.429 808h132v-396.571h-132v396.571zM276 289.143c-0.571-38.857-28.571-68.571-73.714-68.571s-74.857 29.714-74.857 68.571c0 37.714 28.571 68.571 73.143 68.571h0.571c46.286 0 74.857-30.857 74.857-68.571zM610.286 808h132v-227.429c0-121.714-65.143-178.286-152-178.286-70.857 0-102.286 39.429-119.429 66.857h1.143v-57.714h-132s1.714 37.143 0 396.571v0h132v-221.714c0-11.429 0.571-23.429 4-32 9.714-23.429 31.429-48 68-48 47.429 0 66.286 36 66.286 89.714v212zM877.714 237.714v548.571c0 90.857-73.714 164.571-164.571 164.571h-548.571c-90.857 0-164.571-73.714-164.571-164.571v-548.571c0-90.857 73.714-164.571 164.571-164.571h548.571c90.857 0 164.571 73.714 164.571 164.571z"></path>
                      </svg>
                      <svg
                        viewBox="0 0 950.8571428571428 1024"
                        className="thq-icon-small"
                      >
                        <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="team1-thq-row-elm2">
                <div className="team1-container3">
                  <div className="team1-thq-card-elm5">
                    <img
                      loading="lazy"
                      decoding="async"
                      alt={props.member5Alt}
                      src={props.member5Src}
                      className="team1-thq-placeholder-image-elm5 thq-img-round thq-img-ratio-1-1"
                    />
                    <div className="team1-thq-content-elm17">
                      <div className="team1-thq-title-elm5">
                        <span className="team1-thq-text-elm25 thq-body-small">
                          {props.member5 ?? (
                            <Fragment>
                              <span className="team1-text32">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_C5r1bK'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="team1-thq-text-elm26 thq-body-small">
                          {props.member5Job ?? (
                            <Fragment>
                              <span className="team1-text17">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_Mia-Nx'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                      <span className="team1-thq-text-elm27 thq-body-small">
                        {props.member5Content ?? (
                          <Fragment>
                            <span className="team1-text14">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_BcdM79'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="team1-thq-social-icons-elm5">
                      <svg
                        viewBox="0 0 877.7142857142857 1024"
                        className="thq-icon-small"
                      >
                        <path d="M135.429 808h132v-396.571h-132v396.571zM276 289.143c-0.571-38.857-28.571-68.571-73.714-68.571s-74.857 29.714-74.857 68.571c0 37.714 28.571 68.571 73.143 68.571h0.571c46.286 0 74.857-30.857 74.857-68.571zM610.286 808h132v-227.429c0-121.714-65.143-178.286-152-178.286-70.857 0-102.286 39.429-119.429 66.857h1.143v-57.714h-132s1.714 37.143 0 396.571v0h132v-221.714c0-11.429 0.571-23.429 4-32 9.714-23.429 31.429-48 68-48 47.429 0 66.286 36 66.286 89.714v212zM877.714 237.714v548.571c0 90.857-73.714 164.571-164.571 164.571h-548.571c-90.857 0-164.571-73.714-164.571-164.571v-548.571c0-90.857 73.714-164.571 164.571-164.571h548.571c90.857 0 164.571 73.714 164.571 164.571z"></path>
                      </svg>
                      <svg
                        viewBox="0 0 950.8571428571428 1024"
                        className="thq-icon-small"
                      >
                        <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="team1-thq-card-elm6">
                    <img
                      loading="lazy"
                      decoding="async"
                      alt={props.member6Alt}
                      src={props.member6Src}
                      className="team1-thq-placeholder-image-elm6 thq-img-round thq-img-ratio-1-1"
                    />
                    <div className="team1-thq-content-elm18">
                      <div className="team1-thq-title-elm6">
                        <span className="team1-thq-text-elm28 thq-body-small">
                          {props.member6 ?? (
                            <Fragment>
                              <span className="team1-text20">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_HhZdoH'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="team1-thq-text-elm29 thq-body-small">
                          {props.member6Job ?? (
                            <Fragment>
                              <span className="team1-text35">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_3pAa4l'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                      <span className="team1-thq-text-elm30 thq-body-small">
                        {props.member6Content ?? (
                          <Fragment>
                            <span className="team1-text21">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_DCiinO'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="team1-thq-social-icons-elm6">
                      <svg
                        viewBox="0 0 877.7142857142857 1024"
                        className="thq-icon-small"
                      >
                        <path d="M135.429 808h132v-396.571h-132v396.571zM276 289.143c-0.571-38.857-28.571-68.571-73.714-68.571s-74.857 29.714-74.857 68.571c0 37.714 28.571 68.571 73.143 68.571h0.571c46.286 0 74.857-30.857 74.857-68.571zM610.286 808h132v-227.429c0-121.714-65.143-178.286-152-178.286-70.857 0-102.286 39.429-119.429 66.857h1.143v-57.714h-132s1.714 37.143 0 396.571v0h132v-221.714c0-11.429 0.571-23.429 4-32 9.714-23.429 31.429-48 68-48 47.429 0 66.286 36 66.286 89.714v212zM877.714 237.714v548.571c0 90.857-73.714 164.571-164.571 164.571h-548.571c-90.857 0-164.571-73.714-164.571-164.571v-548.571c0-90.857 73.714-164.571 164.571-164.571h548.571c90.857 0 164.571 73.714 164.571 164.571z"></path>
                      </svg>
                      <svg
                        viewBox="0 0 950.8571428571428 1024"
                        className="thq-icon-small"
                      >
                        <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="team1-container4">
                  <div className="team1-thq-card-elm7">
                    <img
                      loading="lazy"
                      decoding="async"
                      alt={props.member7Alt}
                      src={props.member7Src}
                      className="team1-thq-placeholder-image-elm7 thq-img-round thq-img-ratio-1-1"
                    />
                    <div className="team1-thq-content-elm19">
                      <div className="team1-thq-title-elm7">
                        <span className="team1-thq-text-elm31 thq-body-small">
                          {props.member7 ?? (
                            <Fragment>
                              <span className="team1-text37">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text__hdHgH'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="team1-thq-text-elm32 thq-body-small">
                          {props.member7Job ?? (
                            <Fragment>
                              <span className="team1-text31">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_UA4pgI'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                      <span className="team1-thq-text-elm33 thq-body-small">
                        {props.member7Content ?? (
                          <Fragment>
                            <span className="team1-text29">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_LO--2h'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="team1-thq-social-icons-elm7">
                      <svg
                        viewBox="0 0 877.7142857142857 1024"
                        className="thq-icon-small"
                      >
                        <path d="M135.429 808h132v-396.571h-132v396.571zM276 289.143c-0.571-38.857-28.571-68.571-73.714-68.571s-74.857 29.714-74.857 68.571c0 37.714 28.571 68.571 73.143 68.571h0.571c46.286 0 74.857-30.857 74.857-68.571zM610.286 808h132v-227.429c0-121.714-65.143-178.286-152-178.286-70.857 0-102.286 39.429-119.429 66.857h1.143v-57.714h-132s1.714 37.143 0 396.571v0h132v-221.714c0-11.429 0.571-23.429 4-32 9.714-23.429 31.429-48 68-48 47.429 0 66.286 36 66.286 89.714v212zM877.714 237.714v548.571c0 90.857-73.714 164.571-164.571 164.571h-548.571c-90.857 0-164.571-73.714-164.571-164.571v-548.571c0-90.857 73.714-164.571 164.571-164.571h548.571c90.857 0 164.571 73.714 164.571 164.571z"></path>
                      </svg>
                      <svg
                        viewBox="0 0 950.8571428571428 1024"
                        className="thq-icon-small"
                      >
                        <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="team1-thq-card-elm8">
                    <img
                      loading="lazy"
                      decoding="async"
                      alt={props.member8Alt}
                      src={props.member8Src}
                      className="team1-thq-placeholder-image-elm8 thq-img-round thq-img-ratio-1-1"
                    />
                    <div className="team1-thq-content-elm20">
                      <div className="team1-thq-title-elm8">
                        <span className="team1-thq-text-elm34 thq-body-small">
                          {props.member8 ?? (
                            <Fragment>
                              <span className="team1-text36">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_w4eYJW'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                        <span className="team1-thq-text-elm35 thq-body-small">
                          {props.member8Job ?? (
                            <Fragment>
                              <span className="team1-text11">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: translate.raw('text_1AhEnj'),
                                  }}
                                ></span>
                              </span>
                            </Fragment>
                          )}
                        </span>
                      </div>
                      <span className="team1-thq-text-elm36 thq-body-small">
                        {props.member8Content ?? (
                          <Fragment>
                            <span className="team1-text16">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_37E9s2'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <div className="team1-thq-social-icons-elm8">
                      <svg
                        viewBox="0 0 877.7142857142857 1024"
                        className="thq-icon-small"
                      >
                        <path d="M135.429 808h132v-396.571h-132v396.571zM276 289.143c-0.571-38.857-28.571-68.571-73.714-68.571s-74.857 29.714-74.857 68.571c0 37.714 28.571 68.571 73.143 68.571h0.571c46.286 0 74.857-30.857 74.857-68.571zM610.286 808h132v-227.429c0-121.714-65.143-178.286-152-178.286-70.857 0-102.286 39.429-119.429 66.857h1.143v-57.714h-132s1.714 37.143 0 396.571v0h132v-221.714c0-11.429 0.571-23.429 4-32 9.714-23.429 31.429-48 68-48 47.429 0 66.286 36 66.286 89.714v212zM877.714 237.714v548.571c0 90.857-73.714 164.571-164.571 164.571h-548.571c-90.857 0-164.571-73.714-164.571-164.571v-548.571c0-90.857 73.714-164.571 164.571-164.571h548.571c90.857 0 164.571 73.714 164.571 164.571z"></path>
                      </svg>
                      <svg
                        viewBox="0 0 950.8571428571428 1024"
                        className="thq-icon-small"
                      >
                        <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="team1-thq-content-elm21">
              <div className="team1-thq-content-elm22">
                <h2 className="thq-heading-2 team1-thq-text-elm37">
                  {props.heading2 ?? (
                    <Fragment>
                      <span className="team1-text10">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_-8UZaB'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </h2>
                <span className="thq-body-small team1-thq-text-elm38">
                  {props.content3 ?? (
                    <Fragment>
                      <span className="team1-text13">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_bDYx7k'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
              </div>
              <button className="team1-thq-button-elm thq-button-filled">
                <span className="thq-body-small">
                  {props.actionContent ?? (
                    <Fragment>
                      <span className="team1-text38">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_tBaKR5'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .team1-thq-max-width-elm {
            gap: var(--dl-layout-space-fiveunits);
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-section-title-elm {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            display: flex;
            max-width: 800px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team1-thq-content-elm10 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-content-elm11 {
            gap: var(--dl-layout-space-sixunits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-content-elm12 {
            gap: 64px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .team1-thq-row-elm1 {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: center;
          }
          .team1-container1 {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            justify-content: center;
          }
          .team1-thq-card-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 500px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team1-thq-placeholder-image-elm1 {
            width: 80px;
            height: 80px;
          }
          .team1-thq-content-elm13 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-title-elm1 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-text-elm13 {
            font-style: normal;
            font-weight: 600;
          }
          .team1-thq-text-elm14 {
            text-align: center;
          }
          .team1-thq-text-elm15 {
            text-align: center;
          }
          .team1-thq-social-icons-elm1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team1-thq-card-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 500px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team1-thq-placeholder-image-elm2 {
            width: 80px;
            height: 80px;
          }
          .team1-thq-content-elm14 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-title-elm2 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-text-elm16 {
            font-style: normal;
            font-weight: 600;
          }
          .team1-thq-text-elm17 {
            text-align: center;
          }
          .team1-thq-text-elm18 {
            text-align: center;
          }
          .team1-thq-social-icons-elm2 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team1-container2 {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            justify-content: center;
          }
          .team1-thq-card-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 500px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team1-thq-placeholder-image-elm3 {
            width: 80px;
            height: 80px;
          }
          .team1-thq-content-elm15 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-title-elm3 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-text-elm19 {
            font-style: normal;
            font-weight: 600;
          }
          .team1-thq-text-elm20 {
            text-align: center;
          }
          .team1-thq-text-elm21 {
            text-align: center;
          }
          .team1-thq-social-icons-elm3 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team1-thq-card-elm4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 500px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team1-thq-placeholder-image-elm4 {
            width: 80px;
            height: 80px;
          }
          .team1-thq-content-elm16 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-title-elm4 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-text-elm22 {
            font-style: normal;
            font-weight: 600;
          }
          .team1-thq-text-elm23 {
            text-align: center;
          }
          .team1-thq-text-elm24 {
            text-align: center;
          }
          .team1-thq-social-icons-elm4 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team1-thq-row-elm2 {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: center;
          }
          .team1-container3 {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            justify-content: center;
          }
          .team1-thq-card-elm5 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 500px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team1-thq-placeholder-image-elm5 {
            width: 80px;
            height: 80px;
          }
          .team1-thq-content-elm17 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-title-elm5 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-text-elm25 {
            font-style: normal;
            font-weight: 600;
          }
          .team1-thq-text-elm26 {
            text-align: center;
          }
          .team1-thq-text-elm27 {
            text-align: center;
          }
          .team1-thq-social-icons-elm5 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team1-thq-card-elm6 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 500px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team1-thq-placeholder-image-elm6 {
            width: 80px;
            height: 80px;
          }
          .team1-thq-content-elm18 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-title-elm6 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-text-elm28 {
            font-style: normal;
            font-weight: 600;
          }
          .team1-thq-text-elm29 {
            text-align: center;
          }
          .team1-thq-text-elm30 {
            text-align: center;
          }
          .team1-thq-social-icons-elm6 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team1-container4 {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            justify-content: center;
          }
          .team1-thq-card-elm7 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 500px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team1-thq-placeholder-image-elm7 {
            width: 80px;
            height: 80px;
          }
          .team1-thq-content-elm19 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-title-elm7 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-text-elm31 {
            font-style: normal;
            font-weight: 600;
          }
          .team1-thq-text-elm32 {
            text-align: center;
          }
          .team1-thq-text-elm33 {
            text-align: center;
          }
          .team1-thq-social-icons-elm7 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team1-thq-card-elm8 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 500px;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team1-thq-placeholder-image-elm8 {
            width: 80px;
            height: 80px;
          }
          .team1-thq-content-elm20 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-title-elm8 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-text-elm34 {
            font-style: normal;
            font-weight: 600;
          }
          .team1-thq-text-elm35 {
            text-align: center;
          }
          .team1-thq-text-elm36 {
            text-align: center;
          }
          .team1-thq-social-icons-elm8 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team1-thq-content-elm21 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            max-width: 800px;
            align-items: center;
            flex-direction: column;
          }
          .team1-thq-content-elm22 {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            display: flex;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team1-thq-button-elm {
            width: 100%;
            max-width: 300px;
          }
          .team1-text10 {
            display: inline-block;
          }
          .team1-text11 {
            display: inline-block;
          }
          .team1-text12 {
            display: inline-block;
          }
          .team1-text13 {
            display: inline-block;
          }
          .team1-text14 {
            display: inline-block;
          }
          .team1-text15 {
            display: inline-block;
          }
          .team1-text16 {
            display: inline-block;
          }
          .team1-text17 {
            display: inline-block;
          }
          .team1-text18 {
            display: inline-block;
          }
          .team1-text19 {
            display: inline-block;
          }
          .team1-text20 {
            display: inline-block;
          }
          .team1-text21 {
            display: inline-block;
          }
          .team1-text22 {
            display: inline-block;
          }
          .team1-text23 {
            display: inline-block;
          }
          .team1-text24 {
            display: inline-block;
          }
          .team1-text25 {
            display: inline-block;
          }
          .team1-text26 {
            display: inline-block;
          }
          .team1-text27 {
            display: inline-block;
          }
          .team1-text28 {
            display: inline-block;
          }
          .team1-text29 {
            display: inline-block;
          }
          .team1-text30 {
            display: inline-block;
          }
          .team1-text31 {
            display: inline-block;
          }
          .team1-text32 {
            display: inline-block;
          }
          .team1-text33 {
            display: inline-block;
          }
          .team1-text34 {
            display: inline-block;
          }
          .team1-text35 {
            display: inline-block;
          }
          .team1-text36 {
            display: inline-block;
          }
          .team1-text37 {
            display: inline-block;
          }
          .team1-text38 {
            display: inline-block;
          }
          .team1-text39 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .team1-thq-content-elm11 {
              gap: var(--dl-layout-space-fourunits);
            }
          }
          @media (max-width: 767px) {
            .team1-thq-row-elm1 {
              align-items: center;
              flex-direction: column;
            }
            .team1-thq-row-elm2 {
              align-items: center;
              flex-direction: column;
            }
          }
          @media (max-width: 479px) {
            .team1-thq-text-elm10 {
              text-align: center;
            }
            .team1-thq-text-elm11 {
              text-align: center;
            }
            .team1-thq-text-elm12 {
              text-align: center;
            }
            .team1-container1 {
              flex-direction: column;
            }
            .team1-container2 {
              flex-direction: column;
            }
            .team1-container3 {
              flex-direction: column;
            }
            .team1-container4 {
              flex-direction: column;
            }
            .team1-thq-text-elm37 {
              text-align: center;
            }
            .team1-thq-text-elm38 {
              text-align: center;
            }
            .team1-thq-button-elm {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

Team1.defaultProps = {
  member4Alt: 'Alt del miembro 4',
  heading2: undefined,
  member8Job: undefined,
  member4Job: undefined,
  member8Src:
    'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDExfHx1c2VyfGVufDB8fHx8MTcxMDk0MjYxMnww&ixlib=rb-4.0.3&w=500',
  content3: undefined,
  member6Src:
    'https://images.unsplash.com/photo-1619895862022-09114b41f16f?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE2fHx1c2VyfGVufDB8fHx8MTcxMDk0MjYxMnww&ixlib=rb-4.0.3&w=500',
  member8Alt: 'Alt del miembro 8',
  member5Alt: 'Alt del miembro 5',
  member5Content: undefined,
  member1Content: undefined,
  member8Content: undefined,
  member5Job: undefined,
  member2Content: undefined,
  content2: undefined,
  member5Src:
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDR8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=500',
  member6: undefined,
  member7Src:
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDd8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=500',
  member6Content: undefined,
  member1Alt: 'Alt del miembro 1',
  member3Job: undefined,
  member3Content: undefined,
  member2Job: undefined,
  member7Alt: 'Alt del miembro 7',
  member3Src:
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDJ8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=500',
  member1Src:
    'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDF8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=500',
  content1: undefined,
  member2Src:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDN8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=500',
  member2: undefined,
  member4: undefined,
  member1: undefined,
  member7Content: undefined,
  member4Src:
    'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDV8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=500',
  member4Content: undefined,
  member7Job: undefined,
  member5: undefined,
  member3Alt: 'Alt del miembro 3',
  member3: undefined,
  member2Alt: 'Alt del miembro 2',
  member1Job: undefined,
  member6Alt: 'Alt del miembro 6',
  member6Job: undefined,
  member8: undefined,
  member7: undefined,
  actionContent: undefined,
  heading1: undefined,
}

Team1.propTypes = {
  member4Alt: PropTypes.string,
  heading2: PropTypes.element,
  member8Job: PropTypes.element,
  member4Job: PropTypes.element,
  member8Src: PropTypes.string,
  content3: PropTypes.element,
  member6Src: PropTypes.string,
  member8Alt: PropTypes.string,
  member5Alt: PropTypes.string,
  member5Content: PropTypes.element,
  member1Content: PropTypes.element,
  member8Content: PropTypes.element,
  member5Job: PropTypes.element,
  member2Content: PropTypes.element,
  content2: PropTypes.element,
  member5Src: PropTypes.string,
  member6: PropTypes.element,
  member7Src: PropTypes.string,
  member6Content: PropTypes.element,
  member1Alt: PropTypes.string,
  member3Job: PropTypes.element,
  member3Content: PropTypes.element,
  member2Job: PropTypes.element,
  member7Alt: PropTypes.string,
  member3Src: PropTypes.string,
  member1Src: PropTypes.string,
  content1: PropTypes.element,
  member2Src: PropTypes.string,
  member2: PropTypes.element,
  member4: PropTypes.element,
  member1: PropTypes.element,
  member7Content: PropTypes.element,
  member4Src: PropTypes.string,
  member4Content: PropTypes.element,
  member7Job: PropTypes.element,
  member5: PropTypes.element,
  member3Alt: PropTypes.string,
  member3: PropTypes.element,
  member2Alt: PropTypes.string,
  member1Job: PropTypes.element,
  member6Alt: PropTypes.string,
  member6Job: PropTypes.element,
  member8: PropTypes.element,
  member7: PropTypes.element,
  actionContent: PropTypes.element,
  heading1: PropTypes.element,
}

export default Team1
