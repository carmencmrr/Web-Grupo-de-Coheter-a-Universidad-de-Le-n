import React from 'react'
import Head from 'next/head'

const NotFound = (props) => {
  return (
    <>
      <main className="not-found-container">
        <Head>
          <title>404 - Not Found</title>
          <meta name="robots" content="noindex, follow" />
        </Head>
        <h1 className="not-found-text1">404</h1>
        <h2 className="not-found-text2">Page not found</h2>
        <p className="not-found-text3">
          The page you were looking for has moved, or never existed. Check the
          address, or head back to the homepage.
        </p>
        <a href="/" className="not-found-a">
          Back to home
        </a>
      </main>
      <style jsx>
        {`
          .not-found-container {
            color: var(--color-on-surface, #111827);
            width: 100%;
            display: flex;
            padding: 40px 20px;
            box-sizing: border-box;
            min-height: 100vh;
            text-align: center;
            align-items: center;
            flex-direction: column;
            justify-content: center;
            background-color: var(--color-surface, #ffffff);
          }
          .not-found-text1 {
            color: var(--color-primary, #2563eb);
            margin: 0;
            font-size: clamp(64px, 12vw, 120px);
            font-weight: 800;
            line-height: 1;
            letter-spacing: -0.04em;
          }
          .not-found-text2 {
            margin: 16px 0 0 0;
            font-size: clamp(18px, 3vw, 24px);
            font-weight: 700;
          }
          .not-found-text3 {
            color: var(--color-on-surface-secondary, #6b7280);
            margin: 12px 0 0 0;
            font-size: 15px;
            max-width: 480px;
            line-height: 1.6;
          }
          .not-found-a {
            color: var(--color-on-primary, #ffffff);
            display: inline-flex;
            padding: 10px 20px;
            margin-top: 24px;
            align-items: center;
            font-weight: 600;
            border-radius: var(--border-radius-md, 8px);
            justify-content: center;
            text-decoration: none;
            background-color: var(--color-primary, #2563eb);
          }
        `}
      </style>
    </>
  )
}

export default NotFound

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
