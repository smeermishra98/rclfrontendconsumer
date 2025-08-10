import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Head from "next/head";
import axios from "axios";
import { PrefixApi, PrefixApiBeta } from "../../src/slice/PrefixApi";

const LP9Comp = dynamic(import("../../components/LP9Comp"));
const LP6Comp = dynamic(import("../../components/LP6Comp"));
const Lp8Comp = dynamic(import("../../components/Lp8Comp"));
const Lp8HealthyHeart = dynamic(import("../../components/LpHealth"));
const Lp7comp = dynamic(import("../../components/lp7comp"));
const Lp6Locality = dynamic(import("../../components/Lp6Locality/Lp6Locality"));
const Lp6City = dynamic(import("../../components/Lp6CityMandatory/Lp6City"));
const Lp6CityV2 = dynamic(import("../../components/Lp6CitySearch/Lp6CitySearch"));
const ImagingLp = dynamic(import("../../components/ImagingLp/ImagingLp"));
const Lp8Package = dynamic(import("../../components/Lp8Package/Lp8Package"));
const Lp6remarkcomp = dynamic(import("../../components/lp6remarkcomp"));
const Lp10comp = dynamic(import("../../components/lp10comp"));
const AllergyLp = dynamic(import("../../components/AllergyLp/AllergyLp"));
const Lp8InstaPage = dynamic(import("../../components/Lp8InstaPage/Lp8InstaPage"));
const Lp8InstaPageV2 = dynamic(() => import("../../components/Lp8InstaPage_V2/Lp8InstaPageV2"))

const LpCms = (props) => {
  const initializeCMSData = () => {
    return props?.cmsdata?.data[0]?.attributes ?? {};
  };

  const initializeSYSData = () => {
    return props?.props?.lpdata ?? {};
  };

  const initializePACKAGEData = () => {
    return props?.packageData?? {};
  };

  const [sysdata, setSysdata] = useState(initializeSYSData());
  const [cmsdata, setCmsdata] = useState(initializeCMSData());
  const [packageData, setPackageData] = useState(initializePACKAGEData());

  useEffect(() => {
    setSysdata(props?.lpdata);
  }, [props?.lpdata]);

  useEffect(() => {
    setCmsdata(props?.cmsdata?.data[0]?.attributes);
  }, [props?.cmsdata]);

  useEffect(() => {
    setPackageData(props?.packageData);
  }, [props?.packageData]);

  useEffect(() => {
    document
      .getElementsByTagName("head")[0]
      .insertAdjacentHTML("beforeend", cmsdata?.head_pixel_tag);
  }, [cmsdata]);

  try {
    var Og = JSON.parse(cmsdata?.og_tag);
  } catch {
    var Og = [];
  }


  return (
    <div>
      <Head>
        <title>{cmsdata?.meta_title || sysdata?.meta_title}</title>

        <meta
          name="description"
          content={cmsdata?.meta_description || sysdata?.meta_description}
        />
        <link rel="canonical" href="https://redcliffelabs.com/"></link>

        <meta
          property="og:title"
          content={
            Og?.title ??
            "Smart Plus Full Body Checkup in Delhi - Redcliffe Life Diagnostics"
          }
        />
        <meta
          property="og:site_name"
          content={Og?.site ?? "Redcliffe Life Diagnostics"}
        />
        <meta
          property="og:url"
          content={
            Og?.url ??
            "https://redcliffelabs.com/smart-plus-full-body-checkup-delhi"
          }
        />
        <meta
          property="og:description"
          content={
            Og?.description ??
            "Looking for a body check up that help you to live a healthy life"
          }
        />
        <meta property="og:type" content={Og?.type ?? "Diagnostic Centre"} />
        <meta
          property="og:image"
          content={
            Og?.image ??
            "https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg"
          }
        />
        <meta property="og:robots" content={Og?.robots ?? "noindex"} />

        {/* <meta property="og:tag" content={cmsdata?.og_tag} /> */}
        <meta
          name="keyword"
          content={cmsdata?.meta_keyword || sysdata?.meta_keyword}
        />
      </Head>

      {cmsdata?.page_type == "lp6" ? (
        <LP6Comp
          cmsdata={cmsdata}
          sysdata={sysdata}
          packageData={packageData}
          promotionalPackageName={props?.promotionalPackageName}
        
        />
      ) : null}

      {cmsdata?.page_type == "lp6-city-search" ? (
        <Lp6CityV2
          cmsdata={cmsdata}
          sysdata={sysdata}
          packageData={packageData}
          promotionalPackageName={props?.promotionalPackageName}
        />
      ) : null}

      {cmsdata?.page_type == "lp9" ? (
        <LP9Comp
          cmsdata={cmsdata}
          sysdata={sysdata}
          numberLabCityData={props?.numberLabCityData?.tests_menu}
        />
      ) : null}

      {cmsdata?.page_type == "lp8" ? (
        <Lp8Comp
          cmsdata={cmsdata}
          sysdata={sysdata}
          numberLabCityData={props?.numberLabCityData}

        />
      ) : null}

      {cmsdata?.page_type == "lp8_healthy_heart" ? (
        <Lp8HealthyHeart
          cmsdata={cmsdata}
          sysdata={sysdata}
          numberLabCityData={props?.numberLabCityData}
          packageData={packageData}
          promotionalPackageName={props?.promotionalPackageName}
        />
      ) : null}

      {cmsdata?.page_type == "lp7" ? (
        <Lp7comp
          cmsdata={cmsdata}
          sysdata={sysdata}
          packageData={packageData}
          promotionalPackageName={props?.promotionalPackageName}
        />
      ) : null}
      {cmsdata?.page_type == "lp10" ? (
        <Lp10comp
          cmsdata={cmsdata}
          sysdata={sysdata}
        />
      ) : null}
      {cmsdata?.page_type == "lp6-1" ? (
        <Lp6remarkcomp
          cmsdata={cmsdata}
          sysdata={sysdata}
          packageData={packageData}
          promotionalPackageName={props?.promotionalPackageName}
        />
      ) : null}
      {cmsdata?.page_type == "lp1" ? (
        <AllergyLp
          cmsdata={cmsdata}
          sysdata={sysdata}
          packageData={props?.mostBookedData?.data[0]?.attributes??{}}
          packageParams={props?.packageParams}
          testimonialsData={props?.testimonialsData?.data[0]?.attributes}
        />
      ) : null}

      {cmsdata?.page_type == "lp6-locality" ? (
        <Lp6Locality
          cmsdata={cmsdata}
          sysdata={sysdata}
          packageData={packageData}
          promotionalPackageName={props?.promotionalPackageName}
        />
      ) : null}

      {cmsdata?.page_type == "lp6-city" ? (
        <Lp6City
          cmsdata={cmsdata}
          sysdata={sysdata}
          packageData={packageData}
          promotionalPackageName={props?.promotionalPackageName}
        />
      ) : null}

      {cmsdata?.page_type == "imaging-lp" ? (
        <ImagingLp
          cmsdata={cmsdata}
          sysdata={sysdata}
          testimonialsData={props?.testimonialsData?.data[0]?.attributes}
          numberLabCityData={props?.numberLabCityData}
        />
      ) : null}
      {cmsdata?.page_type == "lp8-package" && (
        <Lp8Package
          cmsdata={cmsdata}
          sysdata={sysdata}
          packageData={packageData}
          testimonialsData={props?.testimonialsData?.data[0]?.attributes}
          numberLabCityData={props?.numberLabCityData}
        />
      )}
      {cmsdata?.page_type == "lp8-insta" && (
        <Lp8InstaPage
          cmsdata={cmsdata}
          sysdata={sysdata}
          packageData={packageData}
          promotionalPackageName={props?.promotionalPackageName}
          testimonialsData={props?.testimonialsData?.data[0]?.attributes}
          numberLabCityData={props?.numberLabCityData}
        />
      )}
      {cmsdata?.page_type == "lp8-insta-v2" && (
        <Lp8InstaPageV2
          cmsdata={cmsdata}
          sysdata={sysdata}
          packageData={packageData}
          promotionalPackageName={props?.promotionalPackageName}
          testimonialsData={props?.testimonialsData?.data[0]?.attributes}
          numberLabCityData={props?.numberLabCityData}
        />
      )}
    </div>
  );
};
export async function getServerSideProps(context) {
  const options = {
    headers: {
      Authorization: `bearer  ${process.env.CMS_TOKEN_BC}`,
      "Content-Type": "application/json",
    },
  };

  const resCms = await fetch(
    `${process.env.CMS_URL}/api/pages?populate=%2A&[filters][slug][$eq]=${context?.params?.slug}`,

    {
      method: "GET",
      withCredentials: true,
      credentials: "include",
      headers: {
        Authorization: `bearer ${process.env.CMS_TOKEN_BC}`,
        "Content-Type": "application/json",
      },
    }
  );

  const cmsdata = await resCms?.json();
  let res = "";

  if (cmsdata?.data[0]?.attributes?.package_price === "") {
    res = await fetch(
      `${PrefixApiBeta}core/packages/data?slug=${cmsdata?.data[0]?.attributes?.package_slug}&city=delhi`
    );
  } else {
    res = await fetch(
      `${PrefixApiBeta}core/packages/data?slug=${cmsdata?.data[0]?.attributes?.package_slug}`
    );
  }

  let lpdata = await res.json();


  // console.log(cmsdata?.data[0]?.attributes?.package_slug , lpdata)

  const getCmsData = async () => {
    options;
    let apiData = cmsdata?.data[0]?.attributes?.promotional_package_slug;

    if (apiData) {
      const { data } = await axios.get(
        `${process.env.CMS_URL}/api/promotional-packages?[filters][slug][$eq]=${apiData}`,
        options
      );

      return data;
    } else if (cmsdata?.data[0]?.attributes?.page_type == "lp1") {
      const { data } = await axios.get(
        `${process.env.CMS_URL}/api/promotional-packages?[filters][slug][$eq]=usp_allergy_default`,
        options
      );

      return data;
    } else if (cmsdata?.data[0]?.attributes?.page_type == "lp8-package") {
      const { data } = await axios.get(
        `${process.env.CMS_URL}/api/promotional-packages?[filters][slug][$eq]=lp8package_default`,
        options
      );
      return data;
    } else if (cmsdata?.data[0]?.attributes?.page_type == "lp8-insta") {
      const { data } = await axios.get(
        `${process.env.CMS_URL}/api/promotional-packages?[filters][slug][$eq]=lp8insta_default`,
        options
      );
      return data;
    }
    else if (cmsdata?.data[0]?.attributes?.page_type == "lp8_healthy_heart") {
      const { data } = await axios.get(
        `${process.env.CMS_URL}/api/promotional-packages?[filters][slug][$eq]=lp8_healthy_heart_default`,
        options
      );
      return data;
    }  else {
      const { data } = await axios.get(
        `${process.env.CMS_URL}/api/promotional-packages?[filters][slug][$eq]=most_booked_default`,
        options
      );

      return data;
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
  
  const packageData = await fetchPackagesDetails();

  //testimonialsData api
  const getCmsTestimonals = async () => {
    const options = {
      headers: {
        Authorization: `bearer  ${process.env.CMS_TOKEN_BC}`,
        "Content-Type": "application/json",
      },
    };
    const { data } = await axios.get(
      `${process.env.CMS_URL}/api/slugs/?populate=%2A&[filters][slug][$eq]=${cmsdata?.data[0]?.attributes?.package_slug}`,
      options
    );

    return data;
  };
  const testimonialsData = await getCmsTestimonals();

  //package parameter api
  const paramsResp = await fetch(
    `${PrefixApi}package/pack-parameter/${lpdata?.results[0]?.id}`
  );
  const paramsData = await paramsResp.json();

  //labcity data
  const numberLab = await fetch(
    `${process.env.CMS_URL}/api/usp-datas`,
    options
  );
  const numberLabCityData = await numberLab.json();

  return {
    props: {
      lpdata: lpdata?.results[0] ?? [],
      cmsdata,
      mostBookedData,
      packageData,
      promotionalPackageName,
      testimonialsData,
      packageParams: paramsData.results ?? [],
      numberLabCityData: numberLabCityData?.data.length
        ? numberLabCityData?.data[0].attributes
        : "",
    },
  };
}
export default LpCms;