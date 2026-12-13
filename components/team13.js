import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Team13 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="thq-section-padding team13-thq-team8-elm">
        <div className="team13-thq-max-width-elm thq-section-max-width">
          <div className="team13-thq-section-title-elm">
            <div className="team13-thq-content-elm10">
              <h2 className="thq-heading-2">
                {props.heading1 ?? (
                  <Fragment>
                    <span className="team13-text21">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_HhHCOu'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h2>
            </div>
          </div>
          <div
            data-thq="slider"
            data-loop="true"
            data-autoplay="true"
            data-navigation="true"
            data-pagination="true"
            className="team13-thq-slider-elm1 swiper"
          >
            <div data-thq="slider-wrapper" className="swiper-wrapper">
              <div
                data-thq="slider-slide"
                className="team13-thq-slider-slide-elm1 swiper-slide"
              >
                <div className="team13-thq-card-elm10">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member1Alt}
                    src={props.member1Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm11">
                    <div className="team13-thq-title-elm10">
                      <span className="team13-thq-text-elm11 thq-body-small">
                        {props.member1 ?? (
                          <Fragment>
                            <span className="team13-text29">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_mW6mir'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team13-thq-text-elm12 thq-body-small">
                        {props.member1Job ?? (
                          <Fragment>
                            <span className="team13-text26">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_7BIinE'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team13-thq-text-elm13 thq-body-small">
                      {props.member1Content ?? (
                        <Fragment>
                          <span className="team13-text23">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_ZqoFrg'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm10">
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
                <div className="team13-thq-card-elm11">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member2Alt}
                    src={props.member2Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm12">
                    <div className="team13-thq-title-elm11">
                      <span className="team13-thq-text-elm14 thq-body-small">
                        {props.member2 ?? (
                          <Fragment>
                            <span className="team13-text31">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_uJTLeI'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team13-thq-text-elm15 thq-body-small">
                        {props.member2Job ?? (
                          <Fragment>
                            <span className="team13-text30">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_sMICfU'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team13-thq-text-elm16 thq-body-small">
                      {props.member2Content ?? (
                        <Fragment>
                          <span className="team13-text22">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_rVBgHk'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm11">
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
                <div className="team13-thq-card-elm12">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member3Alt}
                    src={props.member3Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm13">
                    <div className="team13-thq-title-elm12">
                      <span className="team13-thq-text-elm17 thq-body-small">
                        {props.member3 ?? (
                          <Fragment>
                            <span className="team13-text35">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_ntsbqB'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team13-thq-text-elm18 thq-body-small">
                        {props.member3Job ?? (
                          <Fragment>
                            <span className="team13-text27">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_WGIdJ9'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team13-thq-text-elm19 thq-body-small">
                      {props.member3Content ?? (
                        <Fragment>
                          <span className="team13-text33">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text__4EldA'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm12">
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
              <div
                data-thq="slider-slide"
                className="team13-thq-slider-slide-elm2 swiper-slide"
              >
                <div className="team13-thq-card-elm13">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member4Alt}
                    src={props.member4Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm14">
                    <div className="team13-thq-title-elm13">
                      <span className="team13-thq-text-elm20 thq-body-small">
                        {props.member4 ?? (
                          <Fragment>
                            <span className="team13-text36">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_tbVSiB'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team13-thq-text-elm21 thq-body-small">
                        {props.member4Job ?? (
                          <Fragment>
                            <span className="team13-text37">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_1LElhx'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team13-thq-text-elm22 thq-body-small">
                      {props.member4Content ?? (
                        <Fragment>
                          <span className="team13-text32">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_Ip9ac3'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm13">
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
                <div className="team13-thq-card-elm14">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member5Alt}
                    src={props.member5Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm15">
                    <div className="team13-thq-title-elm14">
                      <span className="team13-thq-text-elm23 thq-body-small">
                        {props.member5 ?? (
                          <Fragment>
                            <span className="team13-text28">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_GoEsjj'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team13-thq-text-elm24 thq-body-small">
                        {props.member5Job ?? (
                          <Fragment>
                            <span className="team13-text34">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_QqmzC_'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team13-thq-text-elm25 thq-body-small">
                      {props.member5Content ?? (
                        <Fragment>
                          <span className="team13-text24">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_HrYYu3'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm14">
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
                <div className="team13-thq-card-elm15">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member6Alt}
                    src={props.member6Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm16">
                    <div className="team13-thq-title-elm15">
                      <span className="team13-thq-text-elm26 thq-body-small">
                        {props.member6 ?? (
                          <Fragment>
                            <span className="team13-text39">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_gaGON0'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team13-thq-text-elm27 thq-body-small">
                        {props.member6Job ?? (
                          <Fragment>
                            <span className="team13-text25">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_tnZtJ2'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team13-thq-text-elm28 thq-body-small">
                      {props.member6Content ?? (
                        <Fragment>
                          <span className="team13-text38">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_VX59Qd'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm15">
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
            <div
              data-thq="slider-pagination"
              className="team13-thq-slider-pagination-elm1 swiper-pagination swiper-pagination-bullets swiper-pagination-horizontal"
            >
              <div
                data-thq="slider-pagination-bullet"
                className="swiper-pagination-bullet swiper-pagination-bullet-active"
              ></div>
              <div
                data-thq="slider-pagination-bullet"
                className="swiper-pagination-bullet"
              ></div>
            </div>
            <div
              data-thq="slider-button-prev"
              className="swiper-button-prev"
            ></div>
            <div
              data-thq="slider-button-next"
              className="swiper-button-next"
            ></div>
          </div>
          <div
            data-thq="slider"
            data-navigation="true"
            data-pagination="true"
            className="team13-thq-slider-elm2 swiper"
          >
            <div data-thq="slider-wrapper" className="swiper-wrapper">
              <div
                data-thq="slider-slide"
                className="team13-thq-slider-slide-elm3 swiper-slide"
              >
                <div className="team13-thq-card-elm16">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member1Alt}
                    src={props.member1Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm17">
                    <div className="team13-thq-title-elm16">
                      <span className="team13-thq-text-elm29 thq-body-small">
                        <span>
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_PHrNyV'),
                            }}
                          ></span>
                        </span>
                        {props.member1 ?? (
                          <Fragment>
                            <span className="team13-text29">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_mW6mir'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team13-thq-text-elm30 thq-body-small">
                        <span>
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_k9buo9'),
                            }}
                          ></span>
                        </span>
                        {props.member1Job ?? (
                          <Fragment>
                            <span className="team13-text26">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_7BIinE'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team13-thq-text-elm31 thq-body-small">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_KWRWrY'),
                        }}
                      ></span>
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm16">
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
              <div
                data-thq="slider-slide"
                className="team13-thq-slider-slide-elm4 swiper-slide"
              >
                <div className="team13-thq-card-elm17">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member2Alt}
                    src={props.member2Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm18">
                    <div className="team13-thq-title-elm17">
                      <span className="team13-thq-text-elm32 thq-body-small">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_cDl4lj'),
                          }}
                        ></span>
                      </span>
                      <span className="team13-thq-text-elm33 thq-body-small">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_Wl7e7U'),
                          }}
                        ></span>
                      </span>
                    </div>
                    <span className="team13-thq-text-elm34 thq-body-small">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_e6DrTn'),
                          }}
                        ></span>
                      </span>
                      {props.member2Content ?? (
                        <Fragment>
                          <span className="team13-text22">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_rVBgHk'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm17">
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
              <div
                data-thq="slider-slide"
                className="team13-thq-slider-slide-elm5 swiper-slide"
              >
                <div className="team13-thq-card-elm18">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member3Alt}
                    src={props.member3Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm19">
                    <div className="team13-thq-title-elm18">
                      <span className="team13-thq-text-elm35 thq-body-small">
                        <span>
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_wuNBco'),
                            }}
                          ></span>
                        </span>
                        {props.member3 ?? (
                          <Fragment>
                            <span className="team13-text35">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_ntsbqB'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team13-thq-text-elm36 thq-body-small">
                        <span>
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_BGy8ik'),
                            }}
                          ></span>
                        </span>
                        {props.member3Job ?? (
                          <Fragment>
                            <span className="team13-text27">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_WGIdJ9'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team13-thq-text-elm37 thq-body-small">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_X35jBM'),
                          }}
                        ></span>
                      </span>
                      {props.member3Content ?? (
                        <Fragment>
                          <span className="team13-text33">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text__4EldA'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm18">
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
              <div
                data-thq="slider-slide"
                className="team13-thq-slider-slide-elm6 swiper-slide"
              >
                <div className="team13-thq-card-elm19">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member4Alt}
                    src={props.member4Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm20">
                    <div className="team13-thq-title-elm19">
                      <span className="team13-thq-text-elm38 thq-body-small">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_oBww_k'),
                          }}
                        ></span>
                      </span>
                      <span className="team13-thq-text-elm39 thq-body-small">
                        <span>
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_WUoj63'),
                            }}
                          ></span>
                        </span>
                        {props.member4Job ?? (
                          <Fragment>
                            <span className="team13-text37">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_1LElhx'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team13-thq-text-elm40 thq-body-small">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_a4TTHX'),
                        }}
                      ></span>
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm19">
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
              <div
                data-thq="slider-slide"
                className="team13-thq-slider-slide-elm7 swiper-slide"
              >
                <div className="team13-thq-card-elm20">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member5Alt}
                    src={props.member5Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm21">
                    <div className="team13-thq-title-elm20">
                      <span className="team13-thq-text-elm41 thq-body-small">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_T9xgoe'),
                          }}
                        ></span>
                      </span>
                      <span className="team13-thq-text-elm42 thq-body-small">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_vDScOH'),
                          }}
                        ></span>
                      </span>
                    </div>
                    <span className="team13-thq-text-elm43 thq-body-small">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_Eh26du'),
                          }}
                        ></span>
                      </span>
                      {props.member5Content ?? (
                        <Fragment>
                          <span className="team13-text24">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_HrYYu3'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm20">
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
              <div
                data-thq="slider-slide"
                className="team13-thq-slider-slide-elm8 swiper-slide"
              >
                <div className="team13-thq-card-elm21">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={props.member6Alt}
                    src={props.member6Src}
                    className="thq-img-ratio-1-1"
                  />
                  <div className="team13-thq-content-elm22">
                    <div className="team13-thq-title-elm21">
                      <span className="team13-thq-text-elm44 thq-body-small">
                        <span>
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_nJDxma'),
                            }}
                          ></span>
                        </span>
                        {props.member6 ?? (
                          <Fragment>
                            <span className="team13-text39">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_gaGON0'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                      <span className="team13-thq-text-elm45 thq-body-small">
                        <span>
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw('text_JkEeYZ'),
                            }}
                          ></span>
                        </span>
                        {props.member6Job ?? (
                          <Fragment>
                            <span className="team13-text25">
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: translate.raw('text_tnZtJ2'),
                                }}
                              ></span>
                            </span>
                          </Fragment>
                        )}
                      </span>
                    </div>
                    <span className="team13-thq-text-elm46 thq-body-small">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_c9A5T9'),
                          }}
                        ></span>
                      </span>
                      {props.member6Content ?? (
                        <Fragment>
                          <span className="team13-text38">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_VX59Qd'),
                              }}
                            ></span>
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                  <div className="team13-thq-social-icons-elm21">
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
            <div
              data-thq="slider-pagination"
              className="team13-thq-slider-pagination-elm2 swiper-pagination swiper-pagination-bullets swiper-pagination-horizontal"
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
              <div
                data-thq="slider-pagination-bullet"
                className="swiper-pagination-bullet"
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
            <div
              data-thq="slider-button-prev"
              className="swiper-button-prev"
            ></div>
            <div
              data-thq="slider-button-next"
              className="swiper-button-next"
            ></div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .team13-thq-max-width-elm {
            gap: var(--dl-layout-space-twounits);
            height: auto;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-section-title-elm {
            gap: var(--dl-layout-space-unit);
            width: 100%;
            display: flex;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .team13-thq-content-elm10 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-slider-elm1 {
            width: 100%;
            height: auto;
            display: inline-block;
            position: relative;
          }
          .team13-thq-slider-slide-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            padding-left: var(--dl-layout-space-threeunits);
            padding-right: var(--dl-layout-space-threeunits);
            padding-bottom: var(--dl-layout-space-threeunits);
          }
          .team13-thq-card-elm10 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-content-elm11 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-title-elm10 {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-text-elm11 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm12 {
            text-align: center;
          }
          .team13-thq-text-elm13 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: left;
          }
          .team13-thq-social-icons-elm10 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-card-elm11 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-content-elm12 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-title-elm11 {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-text-elm14 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm15 {
            text-align: center;
          }
          .team13-thq-text-elm16 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: left;
          }
          .team13-thq-social-icons-elm11 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-card-elm12 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-content-elm13 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-title-elm12 {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-text-elm17 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm18 {
            text-align: center;
          }
          .team13-thq-text-elm19 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: left;
          }
          .team13-thq-social-icons-elm12 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-slider-slide-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            padding-left: var(--dl-layout-space-threeunits);
            padding-right: var(--dl-layout-space-threeunits);
            padding-bottom: var(--dl-layout-space-threeunits);
          }
          .team13-thq-card-elm13 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-content-elm14 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-title-elm13 {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-text-elm20 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm21 {
            text-align: center;
          }
          .team13-thq-text-elm22 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: center;
          }
          .team13-thq-social-icons-elm13 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-card-elm14 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-content-elm15 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-title-elm14 {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-text-elm23 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm24 {
            text-align: center;
          }
          .team13-thq-text-elm25 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: left;
          }
          .team13-thq-social-icons-elm14 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-card-elm15 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-content-elm16 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-title-elm15 {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .team13-thq-text-elm26 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm27 {
            text-align: center;
          }
          .team13-thq-text-elm28 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: center;
          }
          .team13-thq-social-icons-elm15 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-slider-pagination-elm1 {
            display: block;
          }
          .team13-thq-slider-elm2 {
            width: 100%;
            height: auto;
            display: none;
            position: relative;
          }
          .team13-thq-slider-slide-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            padding-left: var(--dl-layout-space-threeunits);
            padding-right: var(--dl-layout-space-threeunits);
            padding-bottom: var(--dl-layout-space-threeunits);
          }
          .team13-thq-card-elm16 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-content-elm17 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-title-elm16 {
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-text-elm29 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm30 {
            text-align: center;
          }
          .team13-thq-text-elm31 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: left;
          }
          .team13-thq-social-icons-elm16 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-slider-slide-elm4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            padding-left: var(--dl-layout-space-threeunits);
            padding-right: var(--dl-layout-space-threeunits);
            padding-bottom: var(--dl-layout-space-threeunits);
          }
          .team13-thq-card-elm17 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-content-elm18 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-title-elm17 {
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-text-elm32 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm33 {
            text-align: center;
          }
          .team13-thq-text-elm34 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: left;
          }
          .team13-thq-social-icons-elm17 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-slider-slide-elm5 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            padding-left: var(--dl-layout-space-threeunits);
            padding-right: var(--dl-layout-space-threeunits);
            padding-bottom: var(--dl-layout-space-threeunits);
          }
          .team13-thq-card-elm18 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-content-elm19 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-title-elm18 {
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-text-elm35 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm36 {
            text-align: center;
          }
          .team13-thq-text-elm37 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: left;
          }
          .team13-thq-social-icons-elm18 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-slider-slide-elm6 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            padding-left: var(--dl-layout-space-threeunits);
            padding-right: var(--dl-layout-space-threeunits);
            padding-bottom: var(--dl-layout-space-threeunits);
          }
          .team13-thq-card-elm19 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-content-elm20 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-title-elm19 {
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-text-elm38 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm39 {
            text-align: center;
          }
          .team13-thq-text-elm40 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: center;
          }
          .team13-thq-social-icons-elm19 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-slider-slide-elm7 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            padding-left: var(--dl-layout-space-threeunits);
            padding-right: var(--dl-layout-space-threeunits);
            padding-bottom: var(--dl-layout-space-threeunits);
          }
          .team13-thq-card-elm20 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-content-elm21 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-title-elm20 {
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-text-elm41 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm42 {
            text-align: center;
          }
          .team13-thq-text-elm43 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: left;
          }
          .team13-thq-social-icons-elm20 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-slider-slide-elm8 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            padding-left: var(--dl-layout-space-threeunits);
            padding-right: var(--dl-layout-space-threeunits);
            padding-bottom: var(--dl-layout-space-threeunits);
          }
          .team13-thq-card-elm21 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-content-elm22 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-title-elm21 {
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .team13-thq-text-elm44 {
            font-style: normal;
            font-weight: 600;
          }
          .team13-thq-text-elm45 {
            text-align: center;
          }
          .team13-thq-text-elm46 {
            overflow: auto;
            max-height: var(--dl-layout-size-medium);
            text-align: center;
          }
          .team13-thq-social-icons-elm21 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .team13-thq-slider-pagination-elm2 {
            display: block;
          }
          .team13-text21 {
            display: inline-block;
          }
          .team13-text22 {
            display: inline-block;
          }
          .team13-text23 {
            display: inline-block;
          }
          .team13-text24 {
            display: inline-block;
          }
          .team13-text25 {
            display: inline-block;
          }
          .team13-text26 {
            display: inline-block;
          }
          .team13-text27 {
            display: inline-block;
          }
          .team13-text28 {
            display: inline-block;
          }
          .team13-text29 {
            display: inline-block;
          }
          .team13-text30 {
            display: inline-block;
          }
          .team13-text31 {
            display: inline-block;
          }
          .team13-text32 {
            display: inline-block;
          }
          .team13-text33 {
            display: inline-block;
          }
          .team13-text34 {
            display: inline-block;
          }
          .team13-text35 {
            display: inline-block;
          }
          .team13-text36 {
            display: inline-block;
          }
          .team13-text37 {
            display: inline-block;
          }
          .team13-text38 {
            display: inline-block;
          }
          .team13-text39 {
            display: inline-block;
          }
          @media (max-width: 767px) {
            .team13-thq-team8-elm {
              padding: var(--dl-layout-space-threeunits);
            }
            .team13-thq-max-width-elm {
              padding: var(--dl-layout-space-threeunits);
            }
            .team13-thq-slider-elm1 {
              display: none;
            }
            .team13-thq-slider-elm2 {
              display: block;
            }
          }
          @media (max-width: 479px) {
            .team13-thq-team8-elm {
              padding: var(--dl-layout-space-oneandhalfunits);
            }
            .team13-thq-max-width-elm {
              padding: var(--dl-layout-space-oneandhalfunits);
            }
          }
        `}
      </style>
    </>
  )
}

Team13.defaultProps = {
  heading1: undefined,
  member6Src:
    'https://images.unsplash.com/photo-1619895862022-09114b41f16f?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE2fHx1c2VyfGVufDB8fHx8MTcxMDk0MjYxMnww&ixlib=rb-4.0.3&w=1400',
  member2Content: undefined,
  member1Content: undefined,
  member1Src:
    'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDF8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=1400',
  member3Src:
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDJ8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=1400',
  member5Content: undefined,
  member5Alt: 'Foto de Pedro Rodríguez, Director de Operaciones',
  member6Job: undefined,
  member1Job: undefined,
  member5Src:
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDR8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=1400',
  member3Job: undefined,
  member5: undefined,
  member1: undefined,
  member2Job: undefined,
  member2: undefined,
  member1Alt: 'Foto de Juan Pérez, CEO de la empresa',
  member4Content: undefined,
  member3Content: undefined,
  member4Alt: 'Foto de Ana Martínez, Directora Financiera',
  member5Job: undefined,
  member3: undefined,
  member2Alt: 'Foto de María García, Directora de Marketing',
  member4: undefined,
  member2Src:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDN8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=1400',
  member4Job: undefined,
  member3Alt: 'Foto de Carlos López, Director de Desarrollo',
  member6Content: undefined,
  member6Alt: 'Foto de Laura Sánchez, Directora de Recursos Humanos',
  member6: undefined,
  member4Src:
    'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDV8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=1400',
}

Team13.propTypes = {
  heading1: PropTypes.element,
  member6Src: PropTypes.string,
  member2Content: PropTypes.element,
  member1Content: PropTypes.element,
  member1Src: PropTypes.string,
  member3Src: PropTypes.string,
  member5Content: PropTypes.element,
  member5Alt: PropTypes.string,
  member6Job: PropTypes.element,
  member1Job: PropTypes.element,
  member5Src: PropTypes.string,
  member3Job: PropTypes.element,
  member5: PropTypes.element,
  member1: PropTypes.element,
  member2Job: PropTypes.element,
  member2: PropTypes.element,
  member1Alt: PropTypes.string,
  member4Content: PropTypes.element,
  member3Content: PropTypes.element,
  member4Alt: PropTypes.string,
  member5Job: PropTypes.element,
  member3: PropTypes.element,
  member2Alt: PropTypes.string,
  member4: PropTypes.element,
  member2Src: PropTypes.string,
  member4Job: PropTypes.element,
  member3Alt: PropTypes.string,
  member6Content: PropTypes.element,
  member6Alt: PropTypes.string,
  member6: PropTypes.element,
  member4Src: PropTypes.string,
}

export default Team13
