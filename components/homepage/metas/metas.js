import Head from "next/head";

const jsonMeta = `
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": " Redcliffe Labs ",
  "url": "https://redcliffelabs.com/",
  "logo": "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a0f82e2b-5cee-4694-a972-2514e9bd3694.svg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "H55, Electronic City, Noida, Uttar Pradesh 201301",
    "addressLocality": "Electronic City, Noida",
    "addressRegion": "Noida, Uttar Pradesh",
    "postalCode": "201301",
    "addressCountry": "India"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "contact",
    "telephone": "898 898 8787",
    "email": "care@redcliffelabs.com"
  },
  "sameAs": [
    "https://www.instagram.com/redcliffelabs/",
    "https://www.facebook.com/RedcliffeLabs/",
    "https://twitter.com/redcliffelab",
    "https://www.linkedin.com/company/redcliffe-labs/",
    "https://www.youtube.com/c/RedcliffeLabs"
  ]
}
`;

const HomePageMetas = () => {
  return (
    <Head>
      <title>
        Redcliffe Labs, a Leading Diagnostic Centre in India - Redcliffe Labs
      </title>
      <meta
        name="description"
        content="Redcliffe Labs is one of the best diagnostic centres & diagnosis labs in India that provides Full body Checkup at Home, Blood Test Online with Free Sample Collection and Free Report Consultation - Redcliffe Labs."
      />
      <link rel="canonical" href="https://redcliffelabs.com/"></link>
      <meta
        property="og:title"
        content="Redcliffe Labs: Leading Diagnostic Centre in India"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonMeta,
        }}
      ></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.criteo_q = window.criteo_q || [];
            var deviceType = /iPad/.test(navigator.userAgent) ? "t" :
              /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Silk/.test(navigator.userAgent) ? "m" :
                "d";

            window.criteo_q.push(
              { event: "setAccount", account: 95815 },
              { event: "setSiteType", type: deviceType },
              { event: "setZipcode", zipcode: "##Zip Code##" },
              { event: "viewHome" }
            );`,
        }}
      ></script>
      <meta property="og:site_name" content="Redcliffe Labs" />
      <meta property="og:url" content="https://redcliffelabs.com/" />
      <meta
        property="og:description"
        content="Redcliffe Labs is one of the best diagnostic centres & diagnosis labs in India that provides Full body Checkup at Home, Blood Test Online with Free Sample Collection and Free Report Consultation - Redcliffe Labs."
      />
      <meta property="og:type" content="website" />
      <meta
        property="og:image"
        content="https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg"
      />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:site" content="@Redcliffe_Labs" />
      <meta
        name="twitter:title"
        content="Redcliffe Labs: Leading Diagnostic Centre in India"
      />
      <meta
        name="twitter:description"
        content="Redcliffe Labs is one of the best diagnostic centres & diagnosis labs in India that provides Full body Checkup at Home, Blood Test Online with Free Sample Collection and Free Report Consultation - Redcliffe Labs."
      />
      <meta
        name="twitter:image"
        content="https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg"
      />
    </Head>
  );
};

export default HomePageMetas;
