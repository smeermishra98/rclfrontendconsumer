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

const HomePageMetas = ({ cmsMetas }) => {
  const homePageSchema = `${JSON.stringify(cmsMetas?.schema)}`;

  let schemaHomePage = cmsMetas?.schema !== "" ? homePageSchema : jsonMeta;

  return (
    <Head>
      <title>
        {cmsMetas?.meta_title ||
          "Redcliffe Labs, a Leading Diagnostic Centre in India - Redcliffe Labs"}
      </title>
      <meta
        name="description"
        content={
          cmsMetas?.meta_description ||
          "Redcliffe Labs is one of the best diagnostic centres & diagnosis labs in India that provides Full body Checkup at Home, Blood Test Online with Free Sample Collection and Free Report Consultation - Redcliffe Labs."
        }
      />
      {cmsMetas?.meta_keyword && (
        <meta name="keyword" content={cmsMetas?.meta_keyword} />
      )}
      <link rel="canonical" href="https://redcliffelabs.com/"></link>
      <meta
        property="og:title"
        content={
          cmsMetas?.og_tag?.title ||
          "Redcliffe Labs: Leading Diagnostic Centre in India"
        }
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: schemaHomePage,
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
      <meta
        property="og:site_name"
        content={cmsMetas?.og_tag?.site_name || "Redcliffe Labs"}
      />
      <meta
        property="og:url"
        content={cmsMetas?.og_tag?.url || "https://redcliffelabs.com/"}
      />
      <meta
        property="og:description"
        content={
          cmsMetas?.og_tag?.description ||
          "Redcliffe Labs is one of the best diagnostic centres & diagnosis labs in India that provides Full body Checkup at Home, Blood Test Online with Free Sample Collection and Free Report Consultation - Redcliffe Labs."
        }
      />
      <meta property="og:type" content={cmsMetas?.og_tag?.type || "website"} />
      <meta
        property="og:image"
        content={
          cmsMetas?.og_tag?.image ||
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/6ee6218d-8da6-4a4e-bd02-1974bfde034d.jpg"
        }
      />
      <meta
        name="twitter:card"
        content={cmsMetas?.twitter_card?.card || "summary"}
      />
      <meta
        name="twitter:site"
        content={cmsMetas?.twitter_card?.site_name || "@Redcliffe_Labs"}
      />
      <meta
        name="twitter:title"
        content={
          cmsMetas?.twitter_card?.title ||
          "Redcliffe Labs: Leading Diagnostic Centre in India"
        }
      />
      <meta
        name="twitter:description"
        content={
          cmsMetas?.twitter_card?.description ||
          "Redcliffe Labs is one of the best diagnostic centres & diagnosis labs in India that provides Full body Checkup at Home, Blood Test Online with Free Sample Collection and Free Report Consultation - Redcliffe Labs."
        }
      />
      <meta
        name="twitter:image"
        content={
          cmsMetas?.twitter_card?.image ||
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/6ee6218d-8da6-4a4e-bd02-1974bfde034d.jpg"
        }
      />
    </Head>
  );
};

export default HomePageMetas;
