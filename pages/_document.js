import Document, { Html, Head, Main, NextScript } from "next/document";
import WebsiteSchema from "../components/SchemaScript/WebsiteSchema";

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps };
  }

  render() {
    return (
      <Html lang="en">
        <Head>
          <link
            rel="preload"
            href="/assets/fonts/jost-latin-300_900.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          ></link>
          <link
            rel="preload"
            href="/assets/fonts/poppins-latin-400.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          ></link>
          <link
            rel="preload"
            href="/assets/fonts/poppins-latin-500.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          ></link>
          <link
            rel="preload"
            href="/assets/fonts/poppins-latin-600.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          ></link>
          <link
            rel="preload"
            href="/assets/fonts/poppins-latin-700.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          ></link>
          <link
            rel="preload"
            href="/assets/fonts/poppins-rupee-400.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          ></link>
          <link
            rel="preload"
            href="/assets/fonts/poppins-rupee-500.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          ></link>
          <link
            rel="preload"
            href="/assets/fonts/poppins-rupee-600.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          ></link>
          <link
            rel="preload"
            href="/assets/fonts/poppins-rupee-700.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          ></link>
          <style
            dangerouslySetInnerHTML={{
              __html: `
            @font-face {
              font-family: Jost;
              font-style: normal;
              font-weight: 300 900;
              font-display: swap;
              src: url(/assets/fonts/jost-latin-300_900.woff2) format('woff2');
            }
            @font-face {
              font-family: 'Poppins';
              font-style: normal;
              font-weight: 400;
              font-display: swap;
              src: url(/assets/fonts/poppins-latin-400.woff2) format('woff2');
              unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
            }
            @font-face {
              font-family: 'Poppins';
              font-style: normal;
              font-weight: 500;
              font-display: swap;
              src: url(/assets/fonts/poppins-latin-500.woff2) format('woff2');
              unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
            }
            @font-face {
              font-family: 'Poppins';
              font-style: normal;
              font-weight: 600;
              font-display: swap;
              src: url(/assets/fonts/poppins-latin-600.woff2) format('woff2');
              unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
            }
            @font-face {
              font-family: 'Poppins';
              font-style: normal;
              font-weight: 700;
              font-display: swap;
              src: url(/assets/fonts/poppins-latin-700.woff2) format('woff2');
              unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
            }
            @font-face {
              font-family: 'Poppins';
              font-style: normal;
              font-weight: 400;
              font-display: swap;
              src: url(/assets/fonts/poppins-rupee-400.woff2) format('woff2');
              unicode-range: U+20B9;
            }
            @font-face {
              font-family: 'Poppins';
              font-style: normal;
              font-weight: 500;
              font-display: swap;
              src: url(/assets/fonts/poppins-rupee-500.woff2) format('woff2');
              unicode-range: U+20B9;
            }
            @font-face {
              font-family: 'Poppins';
              font-style: normal;
              font-weight: 600;
              font-display: swap;
              src: url(/assets/fonts/poppins-rupee-600.woff2) format('woff2');
              unicode-range: U+20B9;
            }
            @font-face {
              font-family: 'Poppins';
              font-style: normal;
              font-weight: 700;
              font-display: swap;
              src: url(/assets/fonts/poppins-rupee-700.woff2) format('woff2');
              unicode-range: U+20B9;
            }
          `
            }}
          ></style>
          {/* <script async src="https://www.googletagmanager.com/gtag/js?id=AW-369432368"></script>
          <script type="text/javascript" dangerouslySetInnerHTML={{
            __html:`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config','AW-369432368', {'allow_enhanced_conversions':true});
            gtag('config', 'G-2EPCJ70498');
            function ga(){
              console.log("ga", arguments);
              dataLayer.push(arguments);
            }
            `
          }}></script> */}

          <WebsiteSchema />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
