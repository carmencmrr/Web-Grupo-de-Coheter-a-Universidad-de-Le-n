import React, { useState, Fragment } from 'react'
import Link from 'next/link'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navbar8 from '../components/navbar8'
import { useGlobalContext } from '@/global-context'

const PropulsionDepartment = (props) => {
  const translate = useTranslations()
  const { locale, locales } = useGlobalContext()
  const [activeTab, setActiveTab] = useState(0)
  return (
    <>
      <div className="propulsion-department-container10">
        <Head>
          <title>
            Propulsion-Department - Grupo Cohetería Universidad de León
          </title>
          <meta
            property="og:title"
            content="Propulsion-Department - Grupo Cohetería Universidad de León"
          />
          <meta property="og:type" content="website" />
          <meta
            name="twitter:title"
            content="Propulsion-Department - Grupo Cohetería Universidad de León"
          />
          <link
            rel="canonical"
            href="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/propulsion-department"
          />
          <meta
            property="og:url"
            content="https://webbed-tall-ostrich-vkoaxk.teleporthq.app/propulsion-department"
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html:
                '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app"},{"@type":"ListItem","position":2,"name":"Propulsion-Department","item":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app/propulsion-department"}]}',
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                '@id':
                  'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/propulsion-department#webpage',
                url: 'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/propulsion-department',
                name: 'Propulsion-Department - Grupo Cohetería Universidad de León',
                isPartOf: {
                  '@id':
                    'https://webbed-tall-ostrich-vkoaxk.teleporthq.app/#website',
                },
              }).replace(/</g, '\\u003c'),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html:
                '{"@context":"https://schema.org","@type":"Organization","@id":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app/#organization","name":"Grupo Cohetería Universidad de León","url":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app","sameAs":["https://www.instagram.com/gc_ule?igsh=aHVsMWh3YXVsOTU1","https://www.linkedin.com/company/grupo-coheteria/"]}',
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html:
                '{"@context":"https://schema.org","@type":"WebSite","@id":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app/#website","name":"Grupo Cohetería Universidad de León","url":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app","publisher":{"@id":"https://webbed-tall-ostrich-vkoaxk.teleporthq.app/#organization"}}',
            }}
          />
        </Head>
        <Navbar8
          text={
            <Fragment>
              <span className="propulsion-department-text10">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_J1Ud7w'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          link1={
            <Fragment>
              <span className="propulsion-department-text11">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_LGMHs5'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          link2={
            <Fragment>
              <span className="propulsion-department-text12">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_E5T28Y'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          link3={
            <Fragment>
              <span className="propulsion-department-text13">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_3DN3cr'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          link4={
            <Fragment>
              <span className="propulsion-department-text14">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_5RL6GO'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          page1={
            <Fragment>
              <span className="propulsion-department-text15">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_7h4ECN'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          page2={
            <Fragment>
              <span className="propulsion-department-text16">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_q7zkpf'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          page3={
            <Fragment>
              <span className="propulsion-department-text17">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_aOwZ8b'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          page4={
            <Fragment>
              <span className="propulsion-department-text18">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_RjeIUe'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          text1={
            <Fragment>
              <span className="propulsion-department-text19">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text__uNApx'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          text2={
            <Fragment>
              <span className="propulsion-department-text20">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_DOqjSX'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          action1={
            <Fragment>
              <span className="propulsion-department-text21">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_ttK1qo'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          action2={
            <Fragment>
              <span className="propulsion-department-text22">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_S6wqUT'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          page1Description={
            <Fragment>
              <span className="propulsion-department-text23">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_CdiM8p'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          page2Description={
            <Fragment>
              <span className="propulsion-department-text24">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_1VqE4o'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          page3Description={
            <Fragment>
              <span className="propulsion-department-text25">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_CconZu'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          page4Description={
            <Fragment>
              <span className="propulsion-department-text26">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_J37Kuz'),
                  }}
                ></span>
              </span>
            </Fragment>
          }
          locale={props?.locale ?? ''}
        ></Navbar8>
        <section className="hero-propulsion">
          <div className="hero-propulsion__video-container">
            <video
              src="https://videos.pexels.com/video-files/7615672/7615672-hd_1280_720_30fps.mp4"
              loop
              muted
              autoPlay
              playsInline
              className="hero-propulsion__video"
            ></video>
            <div className="hero-propulsion__overlay"></div>
          </div>
          <div className="hero-propulsion__content">
            <h1 className="propulsion-department-thq-hero-propulsiontitle-elm hero-propulsion__title">
              <span
                dangerouslySetInnerHTML={{
                  __html: translate.raw('HeroPropulsion__title_eBf-ar'),
                }}
              ></span>
            </h1>
            <p className="propulsion-department-thq-hero-propulsionsubtitle-elm hero-propulsion__subtitle">
              <span
                dangerouslySetInnerHTML={{
                  __html: translate.raw('HeroPropulsion__subtitle_xzmlzz'),
                }}
              ></span>
            </p>
            <div className="hero-propulsion__cta-group">
              <a
                href="#overview"
                data-thq-link-box="true"
                className="hero-propulsion__btn--primary hero-propulsion__btn"
              >
                <span className="propulsion-department-text27">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_ZXMdwJ'),
                    }}
                  ></span>
                </span>
              </a>
              <a
                href="#projects"
                data-thq-link-box="true"
                className="hero-propulsion__btn hero-propulsion__btn--secondary"
              >
                <span className="propulsion-department-text28">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_E7lBu4'),
                    }}
                  ></span>
                </span>
              </a>
            </div>
          </div>
          <div className="hero-propulsion__scroll-indicator">
            <div className="hero-propulsion__mouse">
              <div className="hero-propulsion__wheel"></div>
            </div>
          </div>
        </section>
        <section className="rd-section">
          <div className="rd-section__container">
            <div className="rd-section__content">
              <h2 className="rd-section__title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('RdSection__title_jQ0JqE'),
                  }}
                ></span>
              </h2>
              <p className="rd-section__lead">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('RdSection__lead_7d819Z'),
                  }}
                ></span>
              </p>
              <div className="rd-section__bento">
                <div className="rd-section__bento-item--large rd-section__bento-item">
                  <div className="rd-section__bento-inner">
                    <div className="rd-section__bento-icon">
                      <svg
                        fill="none"
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2 20h.01"></path>
                        <path d="M7 20h.01"></path>
                        <path d="M12 20h.01"></path>
                        <path d="M17 20h.01"></path>
                        <path d="M22 20h.01"></path>
                        <path d="M2 16h.01"></path>
                        <path d="M7 16h.01"></path>
                        <path d="M12 16h.01"></path>
                        <path d="M17 16h.01"></path>
                        <path d="M22 16h.01"></path>
                        <path d="M2 12h.01"></path>
                        <path d="M7 12h.01"></path>
                        <path d="M12 12h.01"></path>
                        <path d="M17 12h.01"></path>
                        <path d="M22 12h.01"></path>
                        <path d="M2 8h.01"></path>
                        <path d="M7 8h.01"></path>
                        <path d="M12 8h.01"></path>
                        <path d="M17 8h.01"></path>
                        <path d="M22 8h.01"></path>
                        <path d="M2 4h.01"></path>
                        <path d="M7 4h.01"></path>
                        <path d="M12 4h.01"></path>
                        <path d="M17 4h.01"></path>
                        <path d="M22 4h.01"></path>
                      </svg>
                    </div>
                    <h3>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_0KNQ2d'),
                        }}
                      ></span>
                    </h3>
                    <p>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_uIS1bH'),
                        }}
                      ></span>
                    </p>
                  </div>
                </div>
                <div className="rd-section__bento-item">
                  <div className="rd-section__bento-inner">
                    <h3>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_GEj8g1'),
                        }}
                      ></span>
                    </h3>
                    <p>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_V_t0CV'),
                        }}
                      ></span>
                    </p>
                  </div>
                </div>
                <div className="rd-section__bento-item">
                  <div className="rd-section__bento-inner">
                    <h3>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_op23MV'),
                        }}
                      ></span>
                    </h3>
                    <p>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_ohf1G5'),
                        }}
                      ></span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="overview" className="overview-section">
          <div className="overview-section__container">
            <div className="overview-section__grid">
              <div className="overview-section__text-col">
                <h2 className="overview-section__heading">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('OverviewSection__heading_VNL5lL'),
                    }}
                  ></span>
                </h2>
                <p className="overview-section__paragraph">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw(
                        'OverviewSection__paragraph_PQRfMW'
                      ),
                    }}
                  ></span>
                </p>
                <p className="overview-section__paragraph">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw(
                        'OverviewSection__paragraph_WcA6RZ'
                      ),
                    }}
                  ></span>
                </p>
                <ul className="overview-section__list">
                  <li>
                    <span className="overview-section__list-icon"></span>
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_0ZFNyn'),
                        }}
                      ></span>
                    </span>
                  </li>
                  <li>
                    <span className="overview-section__list-icon"></span>
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_mGdftN'),
                        }}
                      ></span>
                    </span>
                  </li>
                  <li>
                    <span className="overview-section__list-icon"></span>
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_3ZDuVf'),
                        }}
                      ></span>
                    </span>
                  </li>
                </ul>
              </div>
              <div className="overview-section__visual-col">
                <div className="overview-section__image-wrapper">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Aerospace Engineering"
                    src="https://images.pexels.com/photos/586093/pexels-photo-586093.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                    className="overview-section__img"
                  />
                  <div className="overview-section__floating-card">
                    <div className="overview-section__card-val">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_2ss4zl'),
                          }}
                        ></span>
                      </span>
                    </div>
                    <div className="overview-section__card-label">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_AdzZRH'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="projects" className="projects-section">
          <div className="projects-section__container">
            <div className="projects-section__header">
              <h2 className="projects-section__title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('ProjectsSection__title_dYL9BI'),
                  }}
                ></span>
              </h2>
              <p className="projects-section__desc">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('ProjectsSection__desc_Z-leHl'),
                  }}
                ></span>
              </p>
            </div>
            <div className="projects-section__grid">
              <div className="projects-section__card">
                <div className="propulsion-department-thq-projects-sectioncard-bg-elm1 projects-section__card-bg"></div>
                <div className="projects-section__card-content">
                  <div className="projects-section__card-type">
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_MOYizr'),
                        }}
                      ></span>
                    </span>
                  </div>
                  <h3 className="projects-section__card-title">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw(
                          'ProjectsSection__cardTitle_IIShQv'
                        ),
                      }}
                    ></span>
                  </h3>
                  <p className="projects-section__card-text">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw(
                          'ProjectsSection__cardText_3fqy6Z'
                        ),
                      }}
                    ></span>
                  </p>
                  <div className="projects-section__specs">
                    <div className="projects-section__spec-item">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_mvMwQK'),
                          }}
                        ></span>
                      </span>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_sJGNoh'),
                          }}
                        ></span>
                      </span>
                    </div>
                    <div className="projects-section__spec-item">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_zavWqj'),
                          }}
                        ></span>
                      </span>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_iuExDl'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="projects-section__card">
                <div className="propulsion-department-thq-projects-sectioncard-bg-elm2 projects-section__card-bg"></div>
                <div className="projects-section__card-content">
                  <div className="projects-section__card-type">
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_x0324y'),
                        }}
                      ></span>
                    </span>
                  </div>
                  <h3 className="projects-section__card-title">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw(
                          'ProjectsSection__cardTitle_Yq-eV_'
                        ),
                      }}
                    ></span>
                  </h3>
                  <p className="projects-section__card-text">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw(
                          'ProjectsSection__cardText_3DwxjV'
                        ),
                      }}
                    ></span>
                  </p>
                  <div className="projects-section__specs">
                    <div className="projects-section__spec-item">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_OfA_nx'),
                          }}
                        ></span>
                      </span>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_pKTfXT'),
                          }}
                        ></span>
                      </span>
                    </div>
                    <div className="projects-section__spec-item">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_XsEMcT'),
                          }}
                        ></span>
                      </span>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_LlVGJY'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="projects-section__card">
                <div className="propulsion-department-thq-projects-sectioncard-bg-elm3 projects-section__card-bg"></div>
                <div className="projects-section__card-content">
                  <div className="projects-section__card-type">
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_T9F7xi'),
                        }}
                      ></span>
                    </span>
                  </div>
                  <h3 className="projects-section__card-title">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw(
                          'ProjectsSection__cardTitle_fN0Cyh'
                        ),
                      }}
                    ></span>
                  </h3>
                  <p className="projects-section__card-text">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw(
                          'ProjectsSection__cardText_MTPTJs'
                        ),
                      }}
                    ></span>
                  </p>
                  <div className="projects-section__specs">
                    <div className="projects-section__spec-item">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_mfdgEN'),
                          }}
                        ></span>
                      </span>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_V13rVB'),
                          }}
                        ></span>
                      </span>
                    </div>
                    <div className="projects-section__spec-item">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_S1hxCl'),
                          }}
                        ></span>
                      </span>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_B8zgBW'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="team-section">
          <div className="team-section__container">
            <div className="team-section__inner">
              <div className="team-section__stats">
                <div className="team-section__stat">
                  <div className="team-section__stat-num">
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_hJpuKn'),
                        }}
                      ></span>
                    </span>
                  </div>
                  <div className="team-section__stat-label">
                    <span className="propulsion-department-text56">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_zv41s1'),
                        }}
                      ></span>
                    </span>
                  </div>
                </div>
                <div className="team-section__stat">
                  <div className="team-section__stat-num">
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_OZ-_8L'),
                        }}
                      ></span>
                    </span>
                  </div>
                  <div className="team-section__stat-label">
                    <span className="propulsion-department-text58">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_KwjL3M'),
                        }}
                      ></span>
                    </span>
                  </div>
                </div>
                <div className="team-section__stat">
                  <div className="team-section__stat-num">
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_Yvrhbh'),
                        }}
                      ></span>
                    </span>
                  </div>
                  <div className="team-section__stat-label">
                    <span className="propulsion-department-text60">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_gxSrVy'),
                        }}
                      ></span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="team-section__collaboration">
                <div className="team-section__collab-text">
                  <h3>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_Rjmg9a'),
                      }}
                    ></span>
                  </h3>
                  <p className="propulsion-department-text62">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_mgbQeq'),
                      }}
                    ></span>
                  </p>
                  <a href="#">
                    <div className="team-section__join-link">
                      <span className="propulsion-department-text63">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_bVmsKY'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="team-section__join-link">
                      <span className="propulsion-department-text64">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_Ywzg5b'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="propulsion-department-container11">
          <div className="propulsion-department-container12">
            <Script
              html={`<style>
        @keyframes scrollMouse {0% {transform: translate(-50%, 0);
opacity: 0;}
50% {opacity: 1;}
100% {transform: translate(-50%, 15px);
opacity: 0;}}@keyframes fadeInUp {from {opacity: 0;
transform: translateY(30px);}
to {opacity: 1;
transform: translateY(0);}}@keyframes fadeInDown {from {opacity: 0;
transform: translateY(-20px);}
to {opacity: 1;
transform: translateY(0);}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="propulsion-department-container13">
          <div className="propulsion-department-container14">
            <Script
              html={`<script defer data-name="propulsion-effects">
(function(){
  document.addEventListener("DOMContentLoaded", () => {
    // Parallax Effect for Hero
    const heroVideo = document.querySelector(".hero-propulsion__video")
    window.addEventListener("scroll", () => {
      const scroll = window.pageYOffset
      if (heroVideo) {
        heroVideo.style.transform = \`translateY(\${scroll * 0.5}px)\`
      }
    })

    // Intersection Observer for Animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    // Apply reveal effect to sections and cards
    const revealElements = document.querySelectorAll(".projects-section__card, .rd-section__bento-item, .team-section__stat")
    revealElements.forEach((el) => {
      el.style.opacity = "0"
      el.style.transform = "translateY(30px)"
      el.style.transition = "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
      observer.observe(el)
    })

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault()
        const targetId = this.getAttribute("href")
        const targetElement = document.querySelector(targetId)
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }
      })
    })

    // Floating Card Animation
    const floatingCard = document.querySelector(".overview-section__floating-card")
    if (floatingCard) {
      window.addEventListener("mousemove", (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25
        floatingCard.style.transform = \`rotateY(\${xAxis}deg) rotateX(\${yAxis}deg) translateY(-2rem) translateX(-2rem)\`
      })
    }
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
        <div className="propulsion-department-thq-container-nuestros-departamentos-elm thq-section-padding">
          <div className="propulsion-department-container15 thq-section-padding">
            <div className="propulsion-department-thq-max-width-elm1 thq-section-max-width">
              <h2 className="propulsion-department-thq-text-elm10 thq-heading-2">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_R1_D5w'),
                  }}
                ></span>
              </h2>
              <div className="propulsion-department-container16">
                <div className="propulsion-department-container17 thq-card">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Template Selection Image"
                    src="/fotos ya usadas/asl_jdhasd-1400w.png"
                    className="propulsion-department-image10 thq-img-ratio-1-1"
                  />
                  <h2 className="propulsion-department-text65 thq-heading-2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_pu3qEf'),
                      }}
                    ></span>
                  </h2>
                  <span className="propulsion-department-thq-text-elm11 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('Text_gEuhT4'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-thq-text-elm12 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('Text_v7D_lm'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-text66 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_FZpQll'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-text67 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_4aOcqh'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-text68 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_AvbXx1'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="propulsion-department-container18 thq-card">
                  <h2 className="propulsion-department-text69 thq-heading-2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_MBOPpC'),
                      }}
                    ></span>
                  </h2>
                  <span className="propulsion-department-text70 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_1YwK2u'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-text71 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_RC65cD'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-text72 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_6RCd2Z'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="propulsion-department-thq-container-elm1 thq-card">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Template Selection Image"
                    src="/fotos ya usadas/photo-2025-04-30-22-35-57-1400w.jpg"
                    className="propulsion-department-image11 thq-img-ratio-1-1"
                  />
                  <h2 className="propulsion-department-text73 thq-heading-2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_ma4nAW'),
                      }}
                    ></span>
                  </h2>
                  <span className="propulsion-department-thq-text-elm13 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('Text_GyByLC'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-thq-text-elm14 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('Text_YbhPNv'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-text74 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_tGhAu1'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="propulsion-department-thq-container-elm2 thq-card">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Template Selection Image"
                    src="/fotos ya usadas/vista2-1400w.png"
                    className="propulsion-department-image12 thq-img-ratio-1-1"
                  />
                  <h2 className="propulsion-department-text75 thq-heading-2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_JV6kGs'),
                      }}
                    ></span>
                  </h2>
                  <span className="propulsion-department-text76 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_RLl4Jo'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-text77 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_Tk_qw4'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-text78 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_p6vkHA'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-text79 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text__I6Nhy'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="propulsion-department-thq-container-elm3 thq-card">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Template Selection Image"
                    src="/fotos ya usadas/portada5-1400w.png"
                    className="propulsion-department-image13 thq-img-ratio-1-1"
                  />
                  <h2 className="propulsion-department-text80 thq-heading-2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_dITTcx'),
                      }}
                    ></span>
                  </h2>
                  <span className="propulsion-department-thq-text-elm15 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('Text_BDWHFn'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-text81 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_zxSaLh'),
                      }}
                    ></span>
                  </span>
                  <span className="propulsion-department-text82 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_3IYBgM'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="propulsion-department-thq-container-nuestros-cohetes-elm thq-section-padding">
          <div className="propulsion-department-thq-max-width-elm2 thq-section-max-width">
            <div className="propulsion-department-container19">
              <h2 className="propulsion-department-thq-title-elm thq-heading-2">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('Title_bcw2AT'),
                  }}
                ></span>
              </h2>
              <h3 className="propulsion-department-text83 thq-heading-3">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('text_2kIbSi'),
                  }}
                ></span>
              </h3>
              <Link href="/nuestros-proyectos">
                <a className="propulsion-department-link3 thq-button-outline">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('action2_4ilLWk'),
                      }}
                    ></span>
                  </span>
                </a>
              </Link>
            </div>
            <video
              src="/fotos ya usadas/whatsapp%20video%202025-04-12%20at%2011.20.30%20(1)%20(1).mp4"
              loop
              muted
              poster="/fotos ya usadas/whatsapp%20video%202025-04-12%20at%2011.20.30%20(1)%20(1).mp4"
              autoPlay
              className="propulsion-department-video"
            ></video>
          </div>
        </div>
        <div className="propulsion-department-thq-container-leon12-elm thq-section-padding">
          <div className="propulsion-department-container20 thq-section-max-width">
            <div className="propulsion-department-thq-tabs-menu-elm1">
              <div
                onClick={() => setActiveTab(0)}
                className="propulsion-department-thq-tab-horizontal-elm1"
              >
                <div className="propulsion-department-thq-divider-container-elm1">
                  {activeTab === 0 && (
                    <div className="propulsion-department-container21"></div>
                  )}
                </div>
                <div className="propulsion-department-thq-content-elm10">
                  <h2 className="propulsion-department-thq-feature1-title-elm1 thq-heading-2">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('feature1Title_SDZ9ir'),
                      }}
                    ></span>
                  </h2>
                  <span className="propulsion-department-thq-feature1-description-elm1 thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('feature1Description_KsjwTK'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div
                onClick={() => setActiveTab(1)}
                className="propulsion-department-thq-tab-horizontal-elm2"
              >
                <div className="propulsion-department-thq-divider-container-elm2">
                  {activeTab === 1 && (
                    <div className="propulsion-department-container22"></div>
                  )}
                </div>
                <div className="propulsion-department-thq-content-elm11"></div>
              </div>
              <div
                onClick={() => setActiveTab(2)}
                className="propulsion-department-thq-tab-horizontal-elm3"
              >
                <div className="propulsion-department-thq-divider-container-elm3">
                  {activeTab === 2 && (
                    <div className="propulsion-department-container23"></div>
                  )}
                </div>
              </div>
              <div className="propulsion-department-thq-image-container-elm1">
                {activeTab === 0 && (
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Professional website templates"
                    src="/fotos ya usadas/imagen%20de%20whatsapp%202024-03-01%20a%20las%2018.02.42_e4fed0a5-1400w.jpg"
                    className="propulsion-department-image14 thq-img-ratio-16-9"
                  />
                )}
                {activeTab === 1 && (
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Drag and Drop Editor"
                    src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?crop=entropy&amp;cs=tinysrgb&amp;fit=max&amp;fm=jpg&amp;ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2NzI5MXw&amp;ixlib=rb-4.0.3&amp;q=80&amp;w=1400"
                    className="propulsion-department-image15 thq-img-ratio-16-9"
                  />
                )}
                {activeTab === 2 && (
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Custom Domain Name"
                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?crop=entropy&amp;cs=tinysrgb&amp;fit=max&amp;fm=jpg&amp;ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2NzI5MHw&amp;ixlib=rb-4.0.3&amp;q=80&amp;w=1400"
                    className="propulsion-department-image16 thq-img-ratio-16-9"
                  />
                )}
              </div>
            </div>
          </div>
          <div className="propulsion-department-container24 thq-section-padding">
            <div className="propulsion-department-container25 thq-section-max-width">
              <div className="propulsion-department-thq-image-container-elm2">
                {activeTab === 0 && (
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Customizable Templates Image Alt Text"
                    src="/fotos ya usadas/leon24-1400w.png"
                    className="propulsion-department-image17 thq-img-ratio-16-9"
                  />
                )}
                {activeTab === 1 && (
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="SEO Optimization Image Alt Text"
                    src="https://images.unsplash.com/photo-1560264280-88b68371db39?crop=entropy&amp;cs=tinysrgb&amp;fit=max&amp;fm=jpg&amp;ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2NzI5MXw&amp;ixlib=rb-4.0.3&amp;q=80&amp;w=1400"
                    className="propulsion-department-image18 thq-img-ratio-16-9"
                  />
                )}
                {activeTab === 2 && (
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Client Testimonials Image Alt Text"
                    src="https://images.unsplash.com/photo-1505409859467-3a796fd5798e?crop=entropy&amp;cs=tinysrgb&amp;fit=max&amp;fm=jpg&amp;ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc0NTc2NzI5MHw&amp;ixlib=rb-4.0.3&amp;q=80&amp;w=1400"
                    className="propulsion-department-image19 thq-img-ratio-16-9"
                  />
                )}
              </div>
              <div className="propulsion-department-thq-tabs-menu-elm2">
                <div
                  onClick={() => setActiveTab(0)}
                  className="propulsion-department-thq-tab-horizontal-elm4"
                >
                  <div className="propulsion-department-thq-divider-container-elm4">
                    {activeTab === 0 && (
                      <div className="propulsion-department-container26"></div>
                    )}
                  </div>
                  <div className="propulsion-department-thq-content-elm12">
                    <h2 className="propulsion-department-thq-feature1-title-elm2 thq-heading-2">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('feature1Title_qlQyff'),
                        }}
                      ></span>
                    </h2>
                    <span className="propulsion-department-thq-feature1-description-elm2 thq-body-small">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('feature1Description_gjiQTq'),
                        }}
                      ></span>
                    </span>
                  </div>
                </div>
                <div
                  onClick={() => setActiveTab(1)}
                  className="propulsion-department-thq-tab-horizontal-elm5"
                >
                  <div className="propulsion-department-thq-divider-container-elm5">
                    {activeTab === 1 && (
                      <div className="propulsion-department-container27"></div>
                    )}
                  </div>
                </div>
                <div
                  onClick={() => setActiveTab(2)}
                  className="propulsion-department-thq-tab-horizontal-elm6"
                >
                  <div className="propulsion-department-thq-divider-container-elm6">
                    {activeTab === 2 && (
                      <div className="propulsion-department-container28"></div>
                    )}
                  </div>
                  <div className="propulsion-department-thq-content-elm13"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="propulsion-department-thq-contact11-contacto-elm thq-section-padding">
          <div className="propulsion-department-thq-max-width-elm4 thq-section-max-width">
            <div className="propulsion-department-thq-section-title-elm thq-card">
              <div className="propulsion-department-thq-content-elm15">
                <h2 className="propulsion-department-thq-text-elm16 thq-heading-2">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_TQ_kgp'),
                    }}
                  ></span>
                </h2>
              </div>
            </div>
            <div className="propulsion-department-thq-content-elm16">
              <form
                data-form-id="d3f1fd93-6312-423e-b7fa-a54f03da0cb2"
                className="propulsion-department-form thq-card"
              >
                <div className="propulsion-department-thq-input-elm1">
                  <label
                    htmlFor="contact-form-9-name"
                    className="propulsion-department-thq-text-elm17 thq-body-small"
                  >
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_TQ_WUI'),
                      }}
                    ></span>
                  </label>
                  <input
                    type="text"
                    id="contact-form-9-name"
                    name="nombre"
                    placeholder="Nombre completo"
                    data-form-field-id="contact-form-9-name"
                    className="propulsion-department-thq-text-input-elm1 thq-input"
                  />
                </div>
                <div className="propulsion-department-thq-input-elm2">
                  <label
                    htmlFor="contact-form-9-email"
                    className="propulsion-department-thq-text-elm18 thq-body-small"
                  >
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_TQ_3nE'),
                      }}
                    ></span>
                  </label>
                  <input
                    type="text"
                    id="contact-form-9-email"
                    name="correo electrnico"
                    required
                    placeholder="Email"
                    data-form-field-id="contact-form-9-email"
                    className="propulsion-department-thq-text-input-elm2 thq-input"
                  />
                </div>
                <div className="propulsion-department-container31"></div>
                <div className="propulsion-department-thq-input-elm3">
                  <label
                    htmlFor="contact-form-9-message"
                    className="propulsion-department-thq-text-elm19 thq-body-small"
                  >
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_TQ_K51'),
                      }}
                    ></span>
                  </label>
                  <textarea
                    id="contact-form-9-message"
                    name="mensaje"
                    rows="3"
                    placeholder="Escribe tu mensaje"
                    data-form-field-id="contact-form-9-message"
                    className="propulsion-department-textarea thq-input"
                  ></textarea>
                </div>
                <button
                  id="thq_button 1vduao5xz_q78y"
                  name="button 1vduao5xz"
                  type="submit"
                  data-form-field-id="thq_button 1vduao5xz_q78y"
                  className="propulsion-department-thq-button-elm2 thq-button-filled"
                >
                  <span className="propulsion-department-thq-action1-elm thq-body-small">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_TQ_0MT'),
                      }}
                    ></span>
                  </span>
                </button>
              </form>
              <div className="propulsion-department-thq-content-elm17 thq-card">
                <div className="propulsion-department-thq-row-elm2 thq-flex-row">
                  <div className="propulsion-department-thq-content-elm18">
                    <svg
                      viewBox="0 0 1024 1024"
                      className="propulsion-department-icon46 thq-icon-small"
                    >
                      <path d="M854 342v-86l-342 214-342-214v86l342 212zM854 170q34 0 59 26t25 60v512q0 34-25 60t-59 26h-684q-34 0-59-26t-25-60v-512q0-34 25-60t59-26h684z"></path>
                    </svg>
                    <div className="propulsion-department-thq-contact-info-elm1">
                      <h3 className="propulsion-department-thq-text-elm20 thq-heading-3">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_TQ_pMu'),
                          }}
                        ></span>
                      </h3>
                      <span className="propulsion-department-thq-email-elm1 thq-body-small">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_TQ_JrY'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </div>
                  <div className="propulsion-department-thq-content-elm19">
                    <svg
                      viewBox="0 0 1024 1024"
                      className="propulsion-department-icon48 thq-icon-small"
                    >
                      <path d="M282 460q96 186 282 282l94-94q20-20 44-10 72 24 152 24 18 0 30 12t12 30v150q0 18-12 30t-30 12q-300 0-513-213t-213-513q0-18 12-30t30-12h150q18 0 30 12t12 30q0 80 24 152 8 26-10 44z"></path>
                    </svg>
                    <div className="propulsion-department-thq-contact-info-elm2">
                      <h3 className="propulsion-department-thq-text-elm21 thq-heading-3">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_TQ_lv6'),
                          }}
                        ></span>
                      </h3>
                      <span className="propulsion-department-thq-phone-elm thq-body-small">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_TQ_hb_'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="thq-flex-row propulsion-department-thq-row-elm3">
                  <div className="propulsion-department-thq-content-elm20">
                    <svg
                      viewBox="0 0 1024 1024"
                      className="propulsion-department-icon50 thq-icon-small"
                    >
                      <path d="M512 0c-176.732 0-320 143.268-320 320 0 320 320 704 320 704s320-384 320-704c0-176.732-143.27-320-320-320zM512 512c-106.040 0-192-85.96-192-192s85.96-192 192-192 192 85.96 192 192-85.96 192-192 192z"></path>
                    </svg>
                    <div className="propulsion-department-thq-contact-info-elm3">
                      <h3 className="propulsion-department-thq-text-elm22 thq-heading-3">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_TQ_Noz'),
                          }}
                        ></span>
                      </h3>
                      <span className="propulsion-department-thq-address-elm thq-body-small">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_TQ_M2x'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </div>
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Imagen de contacto"
                    src="https://images.unsplash.com/photo-1574169208507-84376144848b?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDN8fGFic3RyYWN0fGVufDB8fHx8MTcxMDg3MDkzMHww&amp;ixlib=rb-4.0.3&amp;w=1400"
                    className="propulsion-department-image20 thq-img-ratio-1-1"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="propulsion-department-thq-content-elm21">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              className="propulsion-department-icon52"
            >
              <defs>
                <mask id="ipSInstagram0">
                  <g fill="none">
                    <path
                      d="M34 6H14a8 8 0 0 0-8 8v20a8 8 0 0 0 8 8h20a8 8 0 0 0 8-8V14a8 8 0 0 0-8-8Z"
                      fill="#fff"
                      stroke="#fff"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M24 32a8 8 0 1 0 0-16a8 8 0 0 0 0 16Z"
                      fill="#000"
                      stroke="#000"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M35 15a2 2 0 1 0 0-4a2 2 0 0 0 0 4"
                      fill="#000"
                    ></path>
                  </g>
                </mask>
              </defs>
              <path
                d="M0 0h48v48H0z"
                fill="currentColor"
                mask="url(#ipSInstagram0)"
              ></path>
            </svg>
            <div className="propulsion-department-thq-contact-info-elm4">
              <div className="propulsion-department-thq-content-elm22">
                <h1 className="propulsion-department-thq-text-elm23 thq-heading-3">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_TQ_H5S'),
                    }}
                  ></span>
                </h1>
              </div>
              <h1 className="propulsion-department-thq-email-elm2 thq-body-small">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('email_TQ_Lsu'),
                  }}
                ></span>
              </h1>
            </div>
          </div>
          <div className="propulsion-department-thq-content-elm23">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              className="propulsion-department-icon60"
            >
              <g fill="currentColor" stroke="currentColor" strokeWidth="4">
                <circle r="4" cx="9" cy="8"></circle>
                <path
                  d="M5 18h8v25H5zm16 9.5V43h7V29c0-2.5 1.5-4.5 4-4.5s4 2.5 4 4.5v14h7V27.5c0-3-3.5-9.5-11-9.5s-11 6.5-11 9.5Z"
                  strokeLinejoin="round"
                ></path>
              </g>
            </svg>
            <div className="propulsion-department-thq-contact-info-elm5">
              <div className="propulsion-department-thq-content-elm24">
                <h1 className="propulsion-department-thq-text-elm24 thq-heading-3">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_TQ_gBL'),
                    }}
                  ></span>
                </h1>
                <h1 className="propulsion-department-thq-email-elm3 thq-body-small">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('email_TQ_cSl'),
                    }}
                  ></span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .propulsion-department-container10 {
            width: 100%;
            min-height: 100vh;
          }
          .propulsion-department-text10 {
            display: inline-block;
            font-style: italic;
            font-weight: 700;
          }
          .propulsion-department-text11 {
            display: inline-block;
          }
          .propulsion-department-text12 {
            display: inline-block;
          }
          .propulsion-department-text13 {
            display: inline-block;
          }
          .propulsion-department-text14 {
            display: inline-block;
          }
          .propulsion-department-text15 {
            display: inline-block;
          }
          .propulsion-department-text16 {
            display: inline-block;
          }
          .propulsion-department-text17 {
            display: inline-block;
          }
          .propulsion-department-text18 {
            display: inline-block;
          }
          .propulsion-department-text19 {
            display: inline-block;
          }
          .propulsion-department-text20 {
            display: inline-block;
          }
          .propulsion-department-text21 {
            display: inline-block;
          }
          .propulsion-department-text22 {
            display: inline-block;
          }
          .propulsion-department-text23 {
            display: inline-block;
          }
          .propulsion-department-text24 {
            display: inline-block;
          }
          .propulsion-department-text25 {
            display: inline-block;
          }
          .propulsion-department-text26 {
            display: inline-block;
          }
          .propulsion-department-thq-hero-propulsiontitle-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-hero-propulsionsubtitle-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-text27 {
            font-family: 'Montserrat';
          }
          .propulsion-department-text28 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-projects-sectioncard-bg-elm1 {
            background-image: url('https://images.pexels.com/photos/586032/pexels-photo-586032.jpeg?auto=compress&cs=tinysrgb&w=1500');
          }
          .propulsion-department-thq-projects-sectioncard-bg-elm2 {
            background-image: url('https://images.pexels.com/photos/6969575/pexels-photo-6969575.jpeg?auto=compress&cs=tinysrgb&w=1500');
          }
          .propulsion-department-thq-projects-sectioncard-bg-elm3 {
            background-image: url('https://images.pexels.com/photos/586103/pexels-photo-586103.jpeg?auto=compress&cs=tinysrgb&w=1500');
          }
          .propulsion-department-text56 {
            font-family: 'Montserrat';
          }
          .propulsion-department-text58 {
            font-family: 'Montserrat';
          }
          .propulsion-department-text60 {
            font-family: 'Montserrat';
          }
          .propulsion-department-text62 {
            font-family: 'Montserrat';
          }
          .propulsion-department-text63 {
            font-family: 'Montserrat';
          }
          .propulsion-department-text64 {
            font-family: 'Montserrat';
          }
          .propulsion-department-container11 {
            display: none;
          }
          .propulsion-department-container12 {
            display: contents;
          }
          .propulsion-department-container13 {
            display: none;
          }
          .propulsion-department-container14 {
            display: contents;
          }
          .propulsion-department-thq-container-nuestros-departamentos-elm {
            width: 100%;
            display: flex;
            position: relative;
            margin-top: 0px;
            margin-bottom: 0px;
            background-color: #ffffff;
          }
          .propulsion-department-container15 {
            width: auto;
            height: auto;
            display: flex;
            position: relative;
            flex-wrap: wrap;
            align-items: center;
            padding-top: var(--dl-layout-space-sixunits);
            padding-left: var(--dl-layout-space-fourunits);
            padding-right: var(--dl-layout-space-fourunits);
            flex-direction: column;
            padding-bottom: var(--dl-layout-space-fourunits);
            justify-content: center;
          }
          .propulsion-department-thq-max-width-elm1 {
            gap: var(--dl-layout-space-unit);
            flex: 0 0 auto;
            width: 100%;
            height: auto;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .propulsion-department-thq-text-elm10 {
            fill: var(--dl-color-theme-neutral-dark);
            color: var(--dl-color-theme-neutral-dark);
            font-size: clamp(2rem, 3vw, 2.5rem);
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
            margin-bottom: var(--dl-layout-space-sixunits);
            text-transform: uppercase;
          }
          .propulsion-department-container16 {
            gap: var(--dl-layout-space-unit);
            flex: 1;
            display: flex;
            flex-wrap: wrap;
            align-items: stretch;
            flex-direction: row;
          }
          .propulsion-department-container17 {
            flex: 1;
            width: auto;
            height: auto;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: center;
            background-color: #e42728;
          }
          .propulsion-department-image10 {
            width: 272px;
            height: var(--dl-layout-size-large);
          }
          .propulsion-department-text65 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .propulsion-department-thq-text-elm11 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-thq-text-elm12 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-text66 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-text67 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-text68 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-container18 {
            flex: 1;
            height: auto;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: flex-start;
            background-color: #e42728;
          }
          .propulsion-department-text69 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .propulsion-department-text70 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-text71 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-text72 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-thq-container-elm1 {
            flex: 1;
            height: auto;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: flex-start;
            background-color: #e42728;
          }
          .propulsion-department-image11 {
            width: 272px;
            height: var(--dl-layout-size-large);
          }
          .propulsion-department-text73 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .propulsion-department-thq-text-elm13 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-thq-text-elm14 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-text74 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-thq-container-elm2 {
            flex: 1;
            height: auto;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: flex-start;
            background-color: #e42728;
          }
          .propulsion-department-image12 {
            width: 272px;
            height: var(--dl-layout-size-large);
          }
          .propulsion-department-text75 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .propulsion-department-text76 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-text77 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-text78 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-text79 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-thq-container-elm3 {
            flex: 1;
            height: auto;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: flex-start;
            background-color: #e42728;
          }
          .propulsion-department-image13 {
            width: 272px;
            height: var(--dl-layout-size-large);
          }
          .propulsion-department-text80 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .propulsion-department-thq-text-elm15 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-text81 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-text82 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            font-style: normal;
            text-align: center;
            font-family: 'Montserrat';
            font-weight: 400;
          }
          .propulsion-department-thq-container-nuestros-cohetes-elm {
            gap: var(--dl-layout-space-unit);
            fill: var(--dl-color-theme-neutral-dark);
            color: var(--dl-color-theme-neutral-dark);
            display: flex;
            opacity: 1;
            position: relative;
            flex-wrap: wrap;
            align-items: center;
            padding-top: 300px;
            aspect-ratio: 16/9;
            flex-direction: column;
            background-color: var(--dl-color-theme-neutral-dark);
          }
          .propulsion-department-thq-max-width-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .propulsion-department-container19 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            z-index: 100;
            align-items: center;
            flex-direction: column;
          }
          .propulsion-department-thq-title-elm {
            text-align: center;
          }
          .propulsion-department-text83 {
            text-align: center;
          }
          .propulsion-department-link3 {
            fill: var(--dl-color-theme-neutral-light);
            color: var(--dl-color-theme-neutral-light);
            text-align: center;
            border-color: var(--dl-color-theme-neutral-light);
            border-width: 3px;
            text-decoration: none;
            background-color: #e42728;
          }
          .propulsion-department-video {
            top: 0px;
            left: 0px;
            width: 100%;
            height: 100%;
            position: absolute;
            object-fit: cover;
          }
          .propulsion-department-thq-container-leon12-elm {
            gap: var(--dl-layout-space-sixunits);
            width: 100%;
            flex-wrap: wrap;
            margin-top: 0px;
            padding-top: 250px;
            background-color: #ffffff;
          }
          .propulsion-department-container20 {
            width: 100%;
            display: flex;
            grid-gap: var(--dl-layout-space-fiveunits);
            position: relative;
            flex-wrap: wrap;
            text-align: left;
            flex-direction: column;
          }
          .propulsion-department-thq-tabs-menu-elm1 {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
            justify-content: center;
          }
          .propulsion-department-thq-tab-horizontal-elm1 {
            gap: var(--dl-layout-space-twounits);
            cursor: pointer;
            display: flex;
            overflow: hidden;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .propulsion-department-thq-divider-container-elm1 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
          }
          .propulsion-department-container21 {
            width: 2px;
            align-self: stretch;
            background-color: var(--dl-color-theme-secondary1);
          }
          .propulsion-department-thq-content-elm10 {
            gap: 16px;
            flex: 1;
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .propulsion-department-thq-feature1-title-elm1 {
            fill: var(--dl-color-theme-neutral-dark);
            color: var(--dl-color-theme-neutral-dark);
            font-size: clamp(1.2rem, 2.2vw, 1.7rem);
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .propulsion-department-thq-feature1-description-elm1 {
            fill: var(--dl-color-theme-neutral-dark);
            color: var(--dl-color-theme-neutral-dark);
            font-size: clamp(0.95rem, 1.4vw, 1.1rem);
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-tab-horizontal-elm2 {
            gap: var(--dl-layout-space-twounits);
            cursor: pointer;
            display: flex;
            overflow: hidden;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .propulsion-department-thq-divider-container-elm2 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
          }
          .propulsion-department-container22 {
            width: 2px;
            align-self: stretch;
            background-color: var(--dl-color-theme-neutral-dark);
          }
          .propulsion-department-thq-content-elm11 {
            gap: 16px;
            flex: 1;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .propulsion-department-thq-tab-horizontal-elm3 {
            gap: var(--dl-layout-space-twounits);
            cursor: pointer;
            display: flex;
            overflow: hidden;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .propulsion-department-thq-divider-container-elm3 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
          }
          .propulsion-department-container23 {
            width: 2px;
            align-self: stretch;
            background-color: var(--dl-color-theme-neutral-dark);
          }
          .propulsion-department-thq-image-container-elm1 {
            height: 100%;
            display: flex;
            position: relative;
            flex-wrap: wrap;
          }
          .propulsion-department-image14 {
            animation-name: fadeIn;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .propulsion-department-image15 {
            animation-name: fadeIn;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .propulsion-department-image16 {
            animation-name: fadeIn;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .propulsion-department-container24 {
            flex-wrap: wrap;
            text-align: left;
          }
          .propulsion-department-container25 {
            width: auto;
            display: flex;
            grid-gap: var(--dl-layout-space-fiveunits);
            position: relative;
            flex-wrap: wrap;
            flex-direction: column-reverse;
            grid-template-columns: 1fr;
          }
          .propulsion-department-thq-image-container-elm2 {
            height: 100%;
            display: flex;
            position: relative;
            flex-wrap: wrap;
          }
          .propulsion-department-image17 {
            animation-name: fadeIn;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .propulsion-department-image18 {
            animation-name: fadeIn;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .propulsion-department-image19 {
            animation-name: fadeIn;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .propulsion-department-thq-tabs-menu-elm2 {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
            justify-content: flex-start;
          }
          .propulsion-department-thq-tab-horizontal-elm4 {
            gap: var(--dl-layout-space-twounits);
            order: -1;
            cursor: pointer;
            display: flex;
            overflow: hidden;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .propulsion-department-thq-divider-container-elm4 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
          }
          .propulsion-department-container26 {
            width: 2px;
            align-self: stretch;
            background-color: var(--dl-color-theme-secondary1);
          }
          .propulsion-department-thq-content-elm12 {
            gap: 16px;
            flex: 1;
            order: -1;
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            align-items: stretch;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .propulsion-department-thq-feature1-title-elm2 {
            fill: var(--dl-color-theme-neutral-dark);
            color: var(--dl-color-theme-neutral-dark);
            font-size: 3vw;
            font-style: normal;
            font-family: 'Montserrat';
            font-weight: 800;
          }
          .propulsion-department-thq-feature1-description-elm2 {
            fill: var(--dl-color-theme-neutral-dark);
            color: var(--dl-color-theme-neutral-dark);
            font-size: 2vw;
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-tab-horizontal-elm5 {
            gap: var(--dl-layout-space-twounits);
            cursor: pointer;
            display: flex;
            overflow: hidden;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .propulsion-department-thq-divider-container-elm5 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
          }
          .propulsion-department-container27 {
            width: 2px;
            align-self: stretch;
            background-color: var(--dl-color-theme-neutral-dark);
          }
          .propulsion-department-thq-tab-horizontal-elm6 {
            gap: var(--dl-layout-space-twounits);
            cursor: pointer;
            display: flex;
            overflow: hidden;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .propulsion-department-thq-divider-container-elm6 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
          }
          .propulsion-department-container28 {
            width: 2px;
            align-self: stretch;
            background-color: var(--dl-color-theme-neutral-dark);
          }
          .propulsion-department-thq-content-elm13 {
            gap: 16px;
            flex: 1;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .propulsion-department-thq-container-pie-de-pagina-elm {
            width: 100%;
            height: auto;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .propulsion-department-thq-max-width-elm3 {
            gap: var(--dl-layout-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-content-elm14 {
            gap: var(--dl-layout-space-fourunits);
            width: 100%;
            display: flex;
            padding: var(--dl-layout-space-twounits);
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            border-color: var(--dl-color-theme-neutral-dark);
            border-width: 1px;
            border-radius: var(--dl-layout-radius-radius4);
            margin-bottom: var(--dl-layout-space-twounits);
          }
          .propulsion-department-container29 {
            flex: 0 0 auto;
            width: 500px;
            height: auto;
            display: flex;
            flex-direction: column;
          }
          .propulsion-department-thq-image1-elm {
            width: 449px;
            height: 233px;
            display: flex;
            flex-wrap: wrap;
          }
          .propulsion-department-thq-links-elm {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            justify-content: flex-end;
          }
          .propulsion-department-container30 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: flex-end;
            flex-direction: column;
          }
          .propulsion-department-thq-column1-elm1 {
            gap: var(--dl-layout-space-unit);
            width: auto;
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            max-width: 300px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .propulsion-department-thq-column1-title-elm1 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-footer-links-elm1 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-link1-elm1 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-column1-elm2 {
            gap: var(--dl-layout-space-unit);
            width: auto;
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            max-width: 300px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .propulsion-department-thq-column1-title-elm2 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-footer-links-elm2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-link1-elm2 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-column2-elm {
            gap: var(--dl-layout-space-unit);
            width: auto;
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            max-width: 300px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .propulsion-department-thq-column2-title-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-footer-links-elm3 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-link6-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-column3-elm {
            gap: var(--dl-layout-space-unit);
            width: auto;
            display: flex;
            overflow: hidden;
            flex-grow: 1;
            max-width: 300px;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .propulsion-department-thq-social-link1-title-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-social-links-elm {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-link-elm1 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .propulsion-department-thq-social-link1-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-link-elm2 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .propulsion-department-thq-social-link2-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-link-elm3 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .propulsion-department-thq-social-link3-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-link-elm4 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .propulsion-department-thq-social-link4-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-link-elm5 {
            gap: 12px;
            display: flex;
            padding: 8px 0;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
          }
          .propulsion-department-thq-social-link5-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-credits-elm {
            gap: var(--dl-layout-space-twounits);
            width: 100%;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-row-elm1 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: space-between;
          }
          .propulsion-department-thq-footer-links-elm4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: flex-start;
          }
          .propulsion-department-thq-contact11-contacto-elm {
            gap: var(--dl-layout-space-threeunits);
            display: flex;
            overflow: hidden;
            position: relative;
            flex-direction: column;
            background-color: #f6af15;
          }
          .propulsion-department-thq-max-width-elm4 {
            display: flex;
            flex-direction: column;
          }
          .propulsion-department-thq-section-title-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
            flex-direction: column;
          }
          .propulsion-department-thq-content-elm15 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-text-elm16 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-content-elm16 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
          }
          .propulsion-department-form {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .propulsion-department-thq-input-elm1 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-text-elm17 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-text-input-elm1 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-input-elm2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-text-elm18 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-text-input-elm2 {
            font-family: 'Montserrat';
          }
          .propulsion-department-container31 {
            flex: 0 0 auto;
            width: 100%;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-input-elm3 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-text-elm19 {
            font-family: 'Montserrat';
          }
          .propulsion-department-textarea {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-button-elm2 {
            border-color: #e42728;
            background-color: #e42728;
          }
          .propulsion-department-thq-action1-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-content-elm17 {
            flex: 1;
            align-items: stretch;
          }
          .propulsion-department-thq-row-elm2 {
            align-items: flex-start;
          }
          .propulsion-department-thq-content-elm18 {
            flex: 1;
          }
          .propulsion-department-icon46 {
            width: 32px;
            height: 32px;
          }
          .propulsion-department-thq-contact-info-elm1 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-text-elm20 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-email-elm1 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-content-elm19 {
            flex: 1;
          }
          .propulsion-department-icon48 {
            width: 32px;
            height: 32px;
          }
          .propulsion-department-thq-contact-info-elm2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-text-elm21 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-phone-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-content-elm20 {
            flex: 1;
          }
          .propulsion-department-icon50 {
            width: 32px;
            height: 32px;
          }
          .propulsion-department-thq-contact-info-elm3 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .propulsion-department-thq-text-elm22 {
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-address-elm {
            font-family: 'Montserrat';
          }
          .propulsion-department-image20 {
            flex: 1;
            width: 50%;
          }
          .propulsion-department-thq-content-elm21 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            flex-grow: 1;
            flex-wrap: wrap;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .propulsion-department-thq-contact-info-elm4 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .propulsion-department-thq-content-elm22 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .propulsion-department-thq-text-elm23 {
            fill: var(--dl-color-theme-neutral-dark);
            color: var(--dl-color-theme-neutral-dark);
            align-self: stretch;
            text-align: center;
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-email-elm2 {
            font-size: clamp(1rem, 1.8vw, 1.25rem);
            text-align: center;
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-content-elm23 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            width: auto;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
          }
          .propulsion-department-thq-contact-info-elm5 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .propulsion-department-thq-content-elm24 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .propulsion-department-thq-text-elm24 {
            fill: var(--dl-color-theme-neutral-dark);
            color: var(--dl-color-theme-neutral-dark);
            align-self: stretch;
            text-align: center;
            font-family: 'Montserrat';
          }
          .propulsion-department-thq-email-elm3 {
            fill: var(--dl-color-theme-neutral-dark);
            color: var(--dl-color-theme-neutral-dark);
            font-size: clamp(1rem, 1.8vw, 1.25rem);
            text-align: center;
            font-family: 'Montserrat';
          }
          @media (max-width: 1600px) {
            .propulsion-department-thq-container-nuestros-departamentos-elm {
              margin-top: 0px;
              margin-bottom: 0px;
            }
            .propulsion-department-container15 {
              opacity: 1;
            }
            .propulsion-department-thq-max-width-elm1 {
              align-items: center;
              flex-direction: column;
            }
            .propulsion-department-thq-text-elm10 {
              font-size: clamp(1.6rem, 3vw, 2.3rem);
            }
            .propulsion-department-container16 {
              flex-wrap: wrap;
              align-items: stretch;
            }
            .propulsion-department-container17 {
              width: auto;
              height: auto;
            }
            .propulsion-department-thq-text-elm11 {
              font-style: normal;
              font-weight: 400;
            }
            .propulsion-department-text66 {
              text-align: center;
              padding-top: 0px;
              border-radius: var(--dl-layout-radius-radius4);
            }
            .propulsion-department-text67 {
              text-align: center;
            }
            .propulsion-department-text68 {
              text-align: center;
            }
            .propulsion-department-container18 {
              width: auto;
              height: auto;
              padding-top: 75px;
              margin-bottom: 0px;
              justify-content: flex-start;
            }
            .propulsion-department-text71 {
              text-align: center;
            }
            .propulsion-department-text72 {
              text-align: center;
            }
            .propulsion-department-thq-container-elm1 {
              width: auto;
              height: auto;
              margin-bottom: 0px;
              justify-content: flex-start;
            }
            .propulsion-department-thq-text-elm13 {
              font-style: normal;
              font-weight: 400;
            }
            .propulsion-department-text74 {
              text-align: center;
            }
            .propulsion-department-thq-container-elm2 {
              width: auto;
              height: auto;
              padding-top: 0px;
              padding-bottom: 0px;
              justify-content: flex-start;
            }
            .propulsion-department-text75 {
              text-align: center;
            }
            .propulsion-department-text78 {
              text-align: center;
            }
            .propulsion-department-text79 {
              text-align: center;
            }
            .propulsion-department-thq-container-elm3 {
              width: auto;
              height: auto;
              padding-top: 29px;
              justify-content: flex-start;
            }
            .propulsion-department-text81 {
              padding: 0px;
              text-align: center;
              padding-top: 0px;
              border-radius: var(--dl-layout-radius-radius4);
            }
            .propulsion-department-text82 {
              text-align: center;
            }
            .propulsion-department-thq-container-nuestros-cohetes-elm {
              flex-wrap: wrap;
            }
            .propulsion-department-thq-container-leon12-elm {
              gap: var(--dl-layout-space-sixunits);
            }
            .propulsion-department-container20 {
              width: 100%;
              display: flex;
              flex-wrap: wrap;
            }
            .propulsion-department-thq-tabs-menu-elm1 {
              flex-wrap: wrap;
              align-items: center;
            }
            .propulsion-department-thq-feature1-title-elm1 {
              font-size: clamp(1.2rem, 2.2vw, 1.7rem);
            }
            .propulsion-department-thq-feature1-description-elm1 {
              font-size: clamp(0.95rem, 1.4vw, 1.1rem);
            }
            .propulsion-department-thq-image-container-elm1 {
              flex-wrap: wrap;
            }
            .propulsion-department-container24 {
              width: 100%;
              padding: 0px;
              flex-wrap: wrap;
              align-items: center;
            }
            .propulsion-department-container25 {
              width: auto;
              display: flex;
              flex-wrap: wrap;
            }
            .propulsion-department-thq-image-container-elm2 {
              flex-wrap: wrap;
            }
            .propulsion-department-thq-tabs-menu-elm2 {
              flex-wrap: wrap;
            }
            .propulsion-department-thq-feature1-title-elm2 {
              font-size: 3vw;
            }
            .propulsion-department-thq-feature1-description-elm2 {
              font-size: 2vw;
            }
            .propulsion-department-thq-content-elm21 {
              width: 465px;
              height: 204px;
            }
            .propulsion-department-icon52 {
              width: 111px;
              height: 76px;
            }
            .propulsion-department-thq-email-elm2 {
              font-style: italic;
              font-weight: 800;
              line-height: var(--dl-layout-size-xsmall);
            }
            .propulsion-department-icon60 {
              width: 82px;
              height: 78px;
              margin-bottom: 0px;
            }
            .propulsion-department-thq-contact-info-elm5 {
              padding-top: 0px;
            }
            .propulsion-department-thq-email-elm3 {
              font-style: italic;
              font-weight: 800;
              line-height: var(--dl-layout-size-xsmall);
            }
          }
          @media (max-width: 991px) {
            .propulsion-department-thq-container-nuestros-departamentos-elm {
              margin-top: 0px;
            }
            .propulsion-department-thq-max-width-elm1 {
              flex-direction: column;
            }
            .propulsion-department-container20 {
              grid-gap: var(--dl-layout-space-twounits);
              grid-template-columns: 1fr;
            }
            .propulsion-department-container25 {
              grid-gap: var(--dl-layout-space-twounits);
              grid-template-columns: 1fr;
            }
            .propulsion-department-thq-tabs-menu-elm2 {
              order: 2;
            }
            .propulsion-department-form {
              width: 50%;
            }
            .propulsion-department-container31 {
              gap: var(--dl-layout-space-twounits);
              width: 100%;
              flex-direction: row;
            }
            .propulsion-department-thq-content-elm17 {
              width: 50%;
            }
            .propulsion-department-thq-content-elm18 {
              width: 50%;
            }
            .propulsion-department-thq-contact-info-elm1 {
              width: 50%;
            }
            .propulsion-department-thq-content-elm19 {
              width: 50%;
            }
            .propulsion-department-thq-row-elm3 {
              width: 100%;
              align-items: flex-start;
            }
          }
          @media (max-width: 767px) {
            .propulsion-department-container16 {
              flex-direction: column;
            }
            .propulsion-department-container17 {
              width: 100%;
            }
            .propulsion-department-container18 {
              width: 100%;
            }
            .propulsion-department-thq-container-elm1 {
              width: 100%;
            }
            .propulsion-department-thq-container-elm2 {
              width: 100%;
            }
            .propulsion-department-thq-container-elm3 {
              width: 100%;
            }
            .propulsion-department-thq-content-elm14 {
              flex-direction: column;
            }
            .propulsion-department-thq-links-elm {
              width: 100%;
              align-items: flex-start;
              justify-content: center;
            }
            .propulsion-department-thq-column1-elm1 {
              align-items: center;
            }
            .propulsion-department-thq-column1-title-elm1 {
              text-align: center;
            }
            .propulsion-department-thq-footer-links-elm1 {
              align-self: center;
            }
            .propulsion-department-thq-column1-elm2 {
              align-items: center;
            }
            .propulsion-department-thq-column1-title-elm2 {
              text-align: center;
            }
            .propulsion-department-thq-footer-links-elm2 {
              align-self: center;
            }
            .propulsion-department-thq-column2-elm {
              align-items: center;
            }
            .propulsion-department-thq-column2-title-elm {
              text-align: center;
            }
            .propulsion-department-thq-footer-links-elm3 {
              align-self: center;
            }
            .propulsion-department-thq-column3-elm {
              align-items: center;
            }
            .propulsion-department-thq-social-link1-title-elm {
              text-align: center;
            }
            .propulsion-department-thq-social-links-elm {
              align-self: center;
            }
            .propulsion-department-thq-row-elm1 {
              flex-direction: column;
            }
            .propulsion-department-thq-row-elm3 {
              width: 100%;
            }
            .propulsion-department-thq-content-elm21 {
              align-self: center;
              justify-content: flex-start;
            }
          }
          @media (max-width: 479px) {
            .propulsion-department-link3 {
              width: 100%;
            }
            .propulsion-department-thq-image1-elm {
              align-self: flex-start;
              justify-content: flex-start;
            }
            .propulsion-department-thq-links-elm {
              flex-direction: column;
            }
            .propulsion-department-thq-column1-elm1 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .propulsion-department-thq-footer-links-elm1 {
              align-items: center;
              justify-content: center;
            }
            .propulsion-department-thq-column1-elm2 {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .propulsion-department-thq-footer-links-elm2 {
              align-items: center;
              justify-content: center;
            }
            .propulsion-department-thq-column2-elm {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .propulsion-department-thq-footer-links-elm3 {
              align-items: center;
              justify-content: center;
            }
            .propulsion-department-thq-column3-elm {
              width: 100%;
              max-width: 100%;
              align-items: center;
              justify-content: center;
            }
            .propulsion-department-thq-social-links-elm {
              align-items: center;
              justify-content: center;
            }
            .propulsion-department-thq-credits-elm {
              gap: 0;
            }
            .propulsion-department-thq-row-elm1 {
              gap: var(--dl-layout-space-oneandhalfunits);
              align-items: center;
              justify-content: center;
            }
            .propulsion-department-thq-footer-links-elm4 {
              align-items: center;
              flex-direction: column;
              justify-content: center;
            }
            .propulsion-department-thq-content-elm16 {
              flex-direction: column;
            }
            .propulsion-department-form {
              width: 100%;
            }
            .propulsion-department-thq-content-elm17 {
              width: 100%;
            }
            .propulsion-department-thq-row-elm2 {
              flex-direction: column;
            }
            .propulsion-department-thq-content-elm18 {
              width: 100%;
            }
            .propulsion-department-thq-content-elm19 {
              width: 100%;
            }
            .propulsion-department-thq-row-elm3 {
              width: 100%;
              flex-direction: column;
            }
            .propulsion-department-image20 {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

export default PropulsionDepartment

export async function getStaticProps(context) {
  const messages = (await import('/locales/' + context.locale + '.json'))
    .default
  return {
    props: {
      messages,
      ...context,
    },
  }
}
