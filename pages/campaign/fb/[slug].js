import React, { useEffect, useState } from "react";
import { useGetCityListQuery } from "../../../src/services/getCityApi";
import { store } from "../../../src/store";
import { getLpCityData } from "../../../src/slice/LpPageSlice";
import dynamic from "next/dynamic";
const LP9Comp = dynamic(import("../../../components/LP9Comp"));
const LP6Comp = dynamic(import("../../../components/LP6Comp"));
import Head from "next/head";
const LpCms = (props) => {
  const initializeCMSData = () => {
    return props?.cmsdata?.data[0]?.attributes ?? {};
  };

  const initializeSYSData = () => {
    return props?.props?.lpdata ?? {};
  };

  const { data: CityList, isLoading: cityLoading } = useGetCityListQuery();
  const [open, setOpen] = useState(false);
  const [sysdata, setSysdata] = useState(initializeSYSData());
  const [cmsdata, setCmsdata] = useState(initializeCMSData());

  useEffect(() => {
    setSysdata(props?.lpdata);
  }, [props?.lpdata]);

  useEffect(() => {
    setCmsdata(props?.cmsdata?.data[0]?.attributes);
  }, [props?.cmsdata]);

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
        {/* <meta
          name="title"
          content={cmsdata?.meta_title}
        /> */}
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
          content={Og?.image ?? "https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg"}
        />
        <meta property="og:robots" content={Og?.robots ?? "noindex"} />

        {/* <meta property="og:tag" content={cmsdata?.og_tag} /> */}
        <meta
          name="keyword"
          content={cmsdata?.meta_keyword || sysdata?.meta_keyword}
        />
      </Head>

      {/* {cmsdata?.page_type == "lp6" ? (
        <LP6Comp cmsdata={cmsdata} sysdata={sysdata} />
      ) : null} */}
      {/* {cmsdata?.page_type == "lp9" ? (
        <LP9Comp cmsdata={cmsdata} sysdata={sysdata} />
      ) : null} */}

      {/* hardcode value */}
      <LP9Comp cmsdata={cmsdata} sysdata={sysdata} phone={9311261990} />
    </div>
  );
};
export async function getServerSideProps(context) {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library

  const cities = await store.dispatch(getLpCityData());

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
  const res = await fetch(
    `${process.env.API_URL}/api/v1/package/data/?slug=${cmsdata?.data[0]?.attributes?.package_slug}`
  );
  const lpdata = await res.json();
  // By returning { props: { posts } }, the Blog component
  // will receive `posts` as a prop at build time
  return {
    props: {
      data: store.getState().LpPageSlice,
      lpdata: lpdata?.results?.at(0),
      cmsdata,
    },
  };
}
export default LpCms;
