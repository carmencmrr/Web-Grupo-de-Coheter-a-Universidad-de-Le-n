import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Team2 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="thq-section-padding">
        <div className="team2-thq-max-width-elm thq-section-max-width">
          <div className="team2-thq-section-title-elm">
            <span className="thq-body-small">
              {props.content1 ?? (
                <Fragment>
                  <span className="team2-text13">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_RV9hXl'),
                      }}
                    ></span>
                  </span>
                </Fragment>
              )}
            </span>
            <div className="team2-thq-content-elm10">
              <h2 className="team2-thq-text-elm11 thq-heading-2">
                {props.heading1 ?? (
                  <Fragment>
                    <span className="team2-text15">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_8uToWm'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h2>
              <p className="team2-thq-text-elm12 thq-body-large">
                {props.content2 ?? (
                  <Fragment>
                    <span className="team2-text27">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_XeuurD'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </p>
            </div>
          </div>
          <div className="team2-thq-content-elm11">
            <div className="team2-thq-content-elm12">
              <div className="team2-thq-row-elm1">
                <div className="team2-thq-card-elm1">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member1Alt}
                    src={props.member1Src}
                    className="thq-img-ratio-1-1 team2-thq-placeholder-image-elm1"
                  />
                  <div className="team2-thq-content-elm13">
                    <div className="team2-thq-title-elm1">
                      <span className="team2-thq-text-elm13 thq-body-small">
                        {props.member1 ?? (
                          <Fragment>
                            <span className="team2-text18">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_KuqiOX'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team2-thq-text-elm14 thq-body-small">
                        {props.member1Job ?? (
                          <Fragment>
                            <span className="team2-text28">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_6DeE6-'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team2-thq-text-elm15 thq-body-small">
                      {props.member1Content ?? (
                        <Fragment>
                          <span className="team2-text14">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_Eut6HU'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team2-thq-social-icons-elm1">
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
                <div className="team2-thq-card-elm2">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member2Alt}
                    src={props.member2Src}
                    className="thq-img-ratio-1-1 team2-thq-placeholder-image-elm2"
                  />
                  <div className="team2-thq-content-elm14">
                    <div className="team2-thq-title-elm2">
                      <span className="team2-thq-text-elm16 thq-body-small">
                        {props.member2 ?? (
                          <Fragment>
                            <span className="team2-text24">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_NGq6t9'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team2-thq-text-elm17 thq-body-small">
                        {props.member2Job ?? (
                          <Fragment>
                            <span className="team2-text21">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_WzDUH4'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team2-thq-text-elm18 thq-body-small">
                      {props.member2Content ?? (
                        <Fragment>
                          <span className="team2-text26">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_XtPrWJ'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team2-thq-social-icons-elm2">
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
                <div className="team2-thq-card-elm3">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member3Alt}
                    src={props.member3Src}
                    className="thq-img-ratio-1-1 team2-thq-placeholder-image-elm3"
                  />
                  <div className="team2-thq-content-elm15">
                    <div className="team2-thq-title-elm3">
                      <span className="team2-thq-text-elm19 thq-body-small">
                        {props.member3 ?? (
                          <Fragment>
                            <span className="team2-text25">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_U8sZsO'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team2-thq-text-elm20 thq-body-small">
                        {props.member3Job ?? (
                          <Fragment>
                            <span className="team2-text22">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_5q7ZIA'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team2-thq-text-elm21 thq-body-small">
                      {props.member3Content ?? (
                        <Fragment>
                          <span className="team2-text19">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_R6-JHJ'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team2-thq-social-icons-elm3">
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
              <div className="team2-thq-row-elm2">
                <div className="team2-thq-card-elm4">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member4Alt}
                    src={props.member4Src}
                    className="thq-img-ratio-1-1 team2-thq-placeholder-image-elm4"
                  />
                  <div className="team2-thq-content-elm16">
                    <div className="team2-thq-title-elm4">
                      <span className="team2-thq-text-elm22 thq-body-small">
                        {props.member4 ?? (
                          <Fragment>
                            <span className="team2-text31">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_UuFqXF'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team2-thq-text-elm23 thq-body-small">
                        {props.member4Job ?? (
                          <Fragment>
                            <span className="team2-text20">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_vwKdC4'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team2-thq-text-elm24 thq-body-small">
                      {props.member4Content ?? (
                        <Fragment>
                          <span className="team2-text33">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_hnQrCl'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team2-thq-social-icons-elm4">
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
                <div className="team2-thq-card-elm5">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member5Alt}
                    src={props.member5Src}
                    className="thq-img-ratio-1-1 team2-thq-placeholder-image-elm5"
                  />
                  <div className="team2-thq-content-elm17">
                    <div className="team2-thq-title-elm5">
                      <span className="team2-thq-text-elm25 thq-body-small">
                        {props.member5 ?? (
                          <Fragment>
                            <span className="team2-text30">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_qymBgY'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team2-thq-text-elm26 thq-body-small">
                        {props.member5Job ?? (
                          <Fragment>
                            <span className="team2-text10">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_J4a6YW'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team2-thq-text-elm27 thq-body-small">
                      {props.member5Content ?? (
                        <Fragment>
                          <span className="team2-text16">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_v2Z0-S'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team2-thq-social-icons-elm5">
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
                <div className="team2-thq-card-elm6">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member6Alt}
                    src={props.member6Src}
                    className="thq-img-ratio-1-1 team2-thq-placeholder-image-elm6"
                  />
                  <div className="team2-thq-content-elm18">
                    <div className="team2-thq-title-elm6">
                      <span className="team2-thq-text-elm28 thq-body-small">
                        {props.member6 ?? (
                          <Fragment>
                            <span className="team2-text23">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_BgiLpz'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team2-thq-text-elm29 thq-body-small">
                        {props.member6Job ?? (
                          <Fragment>
                            <span className="team2-text32">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text__U_Rqg'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team2-thq-text-elm30 thq-body-small">
                      {props.member6Content ?? (
                        <Fragment>
                          <span className="team2-text17">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_NSan12'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team2-thq-social-icons-elm6">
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
            <div className="team2-thq-content-elm19">
              <div className="team2-thq-content-elm20">
                <h2 className="team2-thq-text-elm31 thq-heading-2">
                  {props.heading2 ?? (
                    <Fragment>
                      <span className="team2-text11">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_YylCU0'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </h2>
                <span className="team2-thq-text-elm32 thq-body-small">
                  {props.content3 ?? (
                    <Fragment>
                      <span className="team2-text29">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_ltXYSZ'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
              </div>
              <button className="team2-thq-button-elm thq-button-filled">
                <span className="thq-body-small">
                  {props.actionContent ?? (
                    <Fragment>
                      <span className="team2-text12">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_Shmkzk'),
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
          .team2-thq-max-width-elm {
            gap: var(--dl-layout-space-fiveunits);
            display: flex;
            position: relative;
            align-items: flex-start;
            flex-direction: column;
          }
          .team2-thq-section-title-elm {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            display: flex;
            max-width: 800px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team2-thq-content-elm10 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-text-elm11 {
            align-self: flex-start;
          }
          .team2-thq-text-elm12 {
            align-self: flex-start;
          }
          .team2-thq-content-elm11 {
            gap: 96px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .team2-thq-content-elm12 {
            gap: var(--dl-layout-space-fourunits);
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .team2-thq-row-elm1 {
            gap: 48px;
            display: flex;
            max-width: 1200px;
            align-self: center;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: center;
          }
          .team2-thq-card-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team2-thq-content-elm13 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-title-elm1 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-text-elm13 {
            align-self: flex-start;
            font-style: normal;
            font-weight: 600;
          }
          .team2-thq-text-elm14 {
            align-self: flex-start;
          }
          .team2-thq-text-elm15 {
            align-self: flex-start;
          }
          .team2-thq-social-icons-elm1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team2-thq-card-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team2-thq-content-elm14 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-title-elm2 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-text-elm16 {
            align-self: flex-start;
            font-style: normal;
            font-weight: 600;
          }
          .team2-thq-text-elm17 {
            align-self: flex-start;
          }
          .team2-thq-text-elm18 {
            align-self: flex-start;
          }
          .team2-thq-social-icons-elm2 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team2-thq-card-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team2-thq-content-elm15 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-title-elm3 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-text-elm19 {
            align-self: flex-start;
            font-style: normal;
            font-weight: 600;
          }
          .team2-thq-text-elm20 {
            align-self: flex-start;
          }
          .team2-thq-text-elm21 {
            align-self: flex-start;
          }
          .team2-thq-social-icons-elm3 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team2-thq-row-elm2 {
            gap: 48px;
            display: flex;
            max-width: 1200px;
            align-self: center;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: center;
          }
          .team2-thq-card-elm4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team2-thq-content-elm16 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-title-elm4 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-text-elm22 {
            align-self: flex-start;
            font-style: normal;
            font-weight: 600;
          }
          .team2-thq-text-elm23 {
            align-self: flex-start;
          }
          .team2-thq-text-elm24 {
            align-self: flex-start;
          }
          .team2-thq-social-icons-elm4 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team2-thq-card-elm5 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team2-thq-content-elm17 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-title-elm5 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-text-elm25 {
            align-self: flex-start;
            font-style: normal;
            font-weight: 600;
          }
          .team2-thq-text-elm26 {
            align-self: flex-start;
          }
          .team2-thq-text-elm27 {
            align-self: flex-start;
          }
          .team2-thq-social-icons-elm5 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team2-thq-card-elm6 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: 100%;
            display: flex;
            flex-grow: 1;
            max-width: 600px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team2-thq-content-elm18 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-title-elm6 {
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .team2-thq-text-elm28 {
            align-self: flex-start;
            font-style: normal;
            font-weight: 600;
          }
          .team2-thq-text-elm29 {
            align-self: flex-start;
          }
          .team2-thq-text-elm30 {
            align-self: flex-start;
          }
          .team2-thq-social-icons-elm6 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team2-thq-content-elm19 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            max-width: 800px;
            align-items: flex-start;
            flex-direction: column;
          }
          .team2-thq-content-elm20 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team2-thq-text-elm31 {
            align-self: flex-start;
            font-stretch: normal;
          }
          .team2-thq-text-elm32 {
            align-self: flex-start;
          }
          .team2-thq-button-elm {
            width: 100%;
            max-width: 300px;
          }
          .team2-text10 {
            display: inline-block;
          }
          .team2-text11 {
            display: inline-block;
          }
          .team2-text12 {
            display: inline-block;
          }
          .team2-text13 {
            display: inline-block;
          }
          .team2-text14 {
            display: inline-block;
          }
          .team2-text15 {
            display: inline-block;
          }
          .team2-text16 {
            display: inline-block;
          }
          .team2-text17 {
            display: inline-block;
          }
          .team2-text18 {
            display: inline-block;
          }
          .team2-text19 {
            display: inline-block;
          }
          .team2-text20 {
            display: inline-block;
          }
          .team2-text21 {
            display: inline-block;
          }
          .team2-text22 {
            display: inline-block;
          }
          .team2-text23 {
            display: inline-block;
          }
          .team2-text24 {
            display: inline-block;
          }
          .team2-text25 {
            display: inline-block;
          }
          .team2-text26 {
            display: inline-block;
          }
          .team2-text27 {
            display: inline-block;
          }
          .team2-text28 {
            display: inline-block;
          }
          .team2-text29 {
            display: inline-block;
          }
          .team2-text30 {
            display: inline-block;
          }
          .team2-text31 {
            display: inline-block;
          }
          .team2-text32 {
            display: inline-block;
          }
          .team2-text33 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .team2-thq-row-elm1 {
              align-items: center;
              flex-direction: row;
            }
            .team2-thq-row-elm2 {
              align-items: center;
              flex-direction: row;
            }
          }
          @media (max-width: 767px) {
            .team2-thq-row-elm1 {
              flex-direction: column;
            }
            .team2-thq-row-elm2 {
              flex-direction: column;
            }
          }
          @media (max-width: 479px) {
            .team2-thq-placeholder-image-elm1 {
              height: 450px;
            }
            .team2-thq-placeholder-image-elm2 {
              height: 450px;
            }
            .team2-thq-placeholder-image-elm3 {
              height: 450px;
            }
            .team2-thq-placeholder-image-elm4 {
              height: 450px;
            }
            .team2-thq-placeholder-image-elm5 {
              height: 450px;
            }
            .team2-thq-placeholder-image-elm6 {
              height: 450px;
            }
            .team2-thq-button-elm {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

Team2.defaultProps = {
  member6Src:
    'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDV8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=600',
  member5Job: undefined,
  heading2: undefined,
  member4Src:
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE1fHx1c2VyfGVufDB8fHx8MTcxMDk0MjYxMnww&ixlib=rb-4.0.3&w=600',
  actionContent: undefined,
  member1Alt: 'Foto de Juan Pérez, CEO y Fundador',
  content1: undefined,
  member1Content: undefined,
  heading1: undefined,
  member5Content: undefined,
  member3Alt: 'Foto de Carlos Gómez, Director de Tecnología',
  member6Content: undefined,
  member2Alt: 'Foto de María Rodríguez, Directora de Marketing',
  member1: undefined,
  member3Src:
    'https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE0fHx1c2VyfGVufDB8fHx8MTcxMDk0MjYxMnww&ixlib=rb-4.0.3&w=600',
  member3Content: undefined,
  member4Alt: 'Foto de Laura Martínez, Directora Financiera',
  member6Alt: 'Foto de Ana López, Directora de Recursos Humanos',
  member4Job: undefined,
  member2Job: undefined,
  member3Job: undefined,
  member5Src:
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDR8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=600',
  member5Alt: 'Foto de Pedro Sánchez, Director de Operaciones',
  member6: undefined,
  member2Src:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDN8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=600',
  member2: undefined,
  member3: undefined,
  member2Content: undefined,
  content2: undefined,
  member1Src:
    'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDF8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=600',
  member1Job: undefined,
  content3: undefined,
  member5: undefined,
  member4: undefined,
  member6Job: undefined,
  member4Content: undefined,
}

Team2.propTypes = {
  member6Src: PropTypes.string,
  member5Job: PropTypes.element,
  heading2: PropTypes.element,
  member4Src: PropTypes.string,
  actionContent: PropTypes.element,
  member1Alt: PropTypes.string,
  content1: PropTypes.element,
  member1Content: PropTypes.element,
  heading1: PropTypes.element,
  member5Content: PropTypes.element,
  member3Alt: PropTypes.string,
  member6Content: PropTypes.element,
  member2Alt: PropTypes.string,
  member1: PropTypes.element,
  member3Src: PropTypes.string,
  member3Content: PropTypes.element,
  member4Alt: PropTypes.string,
  member6Alt: PropTypes.string,
  member4Job: PropTypes.element,
  member2Job: PropTypes.element,
  member3Job: PropTypes.element,
  member5Src: PropTypes.string,
  member5Alt: PropTypes.string,
  member6: PropTypes.element,
  member2Src: PropTypes.string,
  member2: PropTypes.element,
  member3: PropTypes.element,
  member2Content: PropTypes.element,
  content2: PropTypes.element,
  member1Src: PropTypes.string,
  member1Job: PropTypes.element,
  content3: PropTypes.element,
  member5: PropTypes.element,
  member4: PropTypes.element,
  member6Job: PropTypes.element,
  member4Content: PropTypes.element,
}

export default Team2
