import React from "react";
import Head from "next/head";
import { capitalize } from "../../../common";

const CityPageMeta = ({ cmsmeta, cityName , localityName}) => {
  let defaultOgImage =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg";

  const structuredcity = `${JSON.stringify(cmsmeta?.schema)}`;

  return (
    <Head>
      <title>
        {cmsmeta?.meta_title
          ? cmsmeta?.meta_title
          : `Best Diagnostic Centre in ${localityName ? localityName
            ?.split("-")
            .map(capitalize)
            .join(" ")+", ":" "}${cityName
            ?.split("-")
            .map(capitalize)
            .join(" ")} Pathology Lab Near me`}
      </title>

      {cmsmeta?.meta_keyword && (
        <meta name="keyword" content={cmsmeta?.meta_keyword} />
      )}
      <meta
        name="description"
        content={
          cmsmeta?.meta_description
            ? cmsmeta?.meta_description
            : `Redcliffe Labs is the best diagnostic centre in ${localityName ? localityName?.split("-").map(capitalize).join(" ")+", ":" "}${cityName?.split("-").map(capitalize).join(" ")} providing all pathology services with accurate results on time. Visit now for clinically reliable diagnostic care.`
        }
      />
      {cmsmeta?.og_tag?.title && (
        <meta property="og:title" content={cmsmeta?.og_tag?.title} />
      )}
      {cmsmeta?.og_tag?.site && (
        <meta property="og:site_name" content={cmsmeta?.og_tag?.site} />
      )}
      {cmsmeta?.og_tag?.url && (
        <meta property="og:url" content={cmsmeta?.og_tag?.url} />
      )}
      {cmsmeta?.og_tag?.description && (
        <meta
          property="og:description"
          content={cmsmeta?.og_tag?.description}
        />
      )}
      <link rel="canonical" href={`https://redcliffelabs.com/${cityName}`}></link>
      {cmsmeta?.og_tag?.type && (
        <meta property="og:type" content={cmsmeta?.og_tag?.type} />
      )}
      {cmsmeta?.og_tag?.image && (
        <meta
          property="og:image"
          content={cmsmeta?.og_tag?.image ?? defaultOgImage}
        />
      )}
      {cmsmeta?.twitter_card?.card && (
        <meta name="twitter:card" content={cmsmeta?.twitter_card.card} />
      )}
      {cmsmeta?.twitter_card?.site && (
        <meta name="twitter:site" content={cmsmeta?.twitter_card.site} />
      )}
      {cmsmeta?.twitter_card?.title && (
        <meta name="twitter:title" content={cmsmeta?.twitter_card.title} />
      )}
      {cmsmeta?.twitter_card?.description && (
        <meta
          name="twitter:description"
          content={cmsmeta?.twitter_card.description}
        />
      )}
      {cmsmeta?.twitter_card?.image && (
        <meta name="twitter:image" content={cmsmeta?.twitter_card.image} />
      )}

      {cmsmeta?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: structuredcity,
          }}
        ></script>
      )}
    </Head>
  );
};

export default CityPageMeta;
