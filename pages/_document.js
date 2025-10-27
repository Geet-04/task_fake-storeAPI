import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="Responsive product listing page built using Next.js and FakeStore API" />
        <meta name="keywords" content="Next.js, SSR, FakeStore API, Appscrip Task, Product Listing" />
        <meta name="author" content="Geetanjali Sahu" />
        <meta property="og:title" content="Appscrip Product Listing" />
        <meta property="og:description" content="Demo task page using Next.js and SSR" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Appscrip Demo Product Listing",
            "description": "Next.js SSR product page"
          }),
        }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
