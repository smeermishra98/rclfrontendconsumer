import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import Banner from "../../components/partner-lp/Banner/Banner";
import Header from "../../components/partner-lp/Header/Header";
import Head from "next/head";
import axios from "axios";
import { PrefixApiBeta } from "../../src/slice/PrefixApi";
const UspCard = dynamic(import("../../components/partner-lp/UspCard/UspCard"));
const WhyChoose = dynamic(
  import("../../components/partner-lp/WhyChoose/WhyChoose")
);

const Packages = dynamic(
  import("../../components/partner-lp/MostBookedPackage/MostBookedPackage")
);

const Footer = dynamic(import("../../components/partner-lp/Footer/Footer"));

function index(props) {
  // const [ogTag, setOgTag] = useState([]);

  useEffect(() => {
    if (typeof window !== undefined) {
      localStorage.setItem("packageId", JSON.stringify(props.result[0]?.id));

      // if (props.result[0]?.og_tag) {
      //   setOgTag(JSON?.parse(props.result[0]?.og_tag));
      // }
    }
  }, []);

  useEffect(() => {
    document
      .getElementsByTagName("head")[0]
      .insertAdjacentHTML(
        "beforeend",
        props.data[0]?.attributes.head_pixel_tag
      );
  }, [props.data]);

  return (
    <>
      <Head>
        <title>{props.data[0].attributes?.meta_title}</title>
        <meta
          name="description"
          content={props.data[0].attributes?.meta_description}
        />
        <meta
          name="keywords"
          content={props.data[0].attributes?.meta_keyword}
        />
        <link rel="canonical" href="https://redcliffelabs.com/" />

        <meta
          property="og:title"
          content={
            props.ogTag?.title
              ? props.ogTag?.title
              : "Smart Plus Full Body Checkup in Delhi - Redcliffe Life Diagnostics"
          }
        />
        <meta
          property="og:site_name"
          content={
            props.ogTag?.site ? props.ogTag?.site : "Redcliffe Life Diagnostics"
          }
        />
        <meta
          property="og:url"
          content={
            props.ogTag?.url
              ? props.ogTag?.url
              : "https://redcliffelabs.com/smart-plus-full-body-checkup-delhi"
          }
        />
        <meta
          property="og:description"
          content={
            props.ogTag?.description
              ? props.ogTag?.description
              : "Looking for a body check up that help you to live a healthy life"
          }
        />
        <meta
          property="og:type"
          content={props.ogTag?.type ? props.ogTag?.type : "Diagnostic Centre"}
        />
        <meta
          property="og:image"
          content={
            props.ogTag?.image
              ? props.ogTag?.image
              : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg"
          }
        />
        <meta property="og:robots" content={props.ogTag?.robots ?? "noindex"} />
      </Head>

      <div style={{ maxWidth: "1920px", margin: "0 auto" }}>
        <Header number={props?.data[0]?.attributes?.phone_number} />
        <Banner data={props?.data[0]?.attributes} data2={props.result} />
        <UspCard numberLabCityData={props?.numberLabCityData}/>
        <WhyChoose data={props?.data[0]?.attributes} />
        <Packages partnerData={props?.partnerData??{}} promotionalPackageName={props?.promotionalPackageName} />
        <Footer number={props?.data[0]?.attributes?.phone_number} />
      </div>

      <div
        style={{
          display: "none",
        }}
        dangerouslySetInnerHTML={{
          __html: `${props.data[0]?.attributes.body_pixel_tag}`,
        }}
      ></div>
    </>
  );
}

export default index;

export async function getServerSideProps(context) {
  const options = {
    headers: {
      Authorization: `bearer  ${process.env.CMS_TOKEN_BC}`,
      "Content-Type": "application/json",
    },
  };

  const cms = await fetch(
    `${process.env.CMS_URL}/api/pages?populate=%2A&[filters][slug][$eq]=${context?.query?.slug}`,
    {
      method: "GET",
      withCredentials: false,
      credentials: "include",
      headers: {
        Authorization: `bearer ${process.env.CMS_TOKEN_BC}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await cms.json();

  const results = await fetch(
    `${process.env.API_URL}/api/v1/package/data/?slug=${data?.data[0]?.attributes?.package_slug}`
  );

  const packageData = await results.json();

  let OgTag = {};

  if (data.data[0]?.attributes?.og_tag) {
    OgTag = JSON?.parse(data.data[0]?.attributes?.og_tag);
  }

  const getCmsData = async () => {
    let apiData = data?.data[0]?.attributes?.promotional_package_slug;
    if (apiData) {
      const results = await axios.get(
        `${process.env.CMS_URL}/api/promotional-packages?[filters][slug][$eq]=${apiData}`,
        options
      );

      return results.data;
    } else {
      const results = await axios.get(
        `${process.env.CMS_URL}/api/promotional-packages?[filters][slug][$eq]=most_booked_default`,
        options
      );

      return results.data;
    }
  };
  
  const mostBookedData = await getCmsData();
  const promotionalPackageName = mostBookedData?.data[0]?.attributes?.name ??"";
  const mostBooked = mostBookedData?.data[0]?.attributes?.package_json?.map((pack) =>({code:pack?.code,slug:pack?.slug}));
  const codes = mostBookedData?.data[0]?.attributes?.package_json?.map((pack) =>pack?.code);
  
  //Most booked packages data
  const fetchPackagesDetails = async () => { 
    let resp = await fetch(`${PrefixApiBeta}core/packages/data?codes=${codes.toString()}&city=delhi`)
    resp = await resp.json();
    let packages = [];

    mostBooked.forEach((item) => {
      for (let index = 0; index < resp?.results?.length; index++) {
        const pack = resp.results[index];
        if (pack?.code === item?.code) {
          packages.push({ ...pack, slug : item?.slug??null})
          break;
        }
      }
    });
    return packages ;
  }
  
  const partnerData = await fetchPackagesDetails();

  //labcity data
  const numberLab = await fetch(
    `${process.env.CMS_URL}/api/usp-datas`,
      options
   );
   const numberLabCityData = await numberLab.json();

  return {
    props: {
      data: data?.data,
      result: packageData.results,
      ogTag: OgTag,
      partnerData,
      promotionalPackageName,
      numberLabCityData: numberLabCityData?.data?.length ? numberLabCityData?.data[0]?.attributes : ""
    },
  };
}
