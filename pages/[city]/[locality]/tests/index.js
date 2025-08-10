import React from "react";
import { unwrapResult } from "@reduxjs/toolkit";
import {   containsUppercase , capitalize} from "../../../../common";
import {  fetchCityCore, fetchLocalityCore } from "../../../../src/slice/packageSlice";
import { store } from "../../../../src/store";
import axios from "axios";
import HealthPackage from "../package/index";

function HealthTests(props) {
  return (
    <HealthPackage city={props?.city} type={"test"} cmsdata={props.cmsdata} filtered={props?.filtered} locality={props?.locality} new_banners={props?.new_banners} />
  );
}

export async function getServerSideProps(context) {
  const expectedCity = context.params.city;
  const resolvedUrl = context.resolvedUrl;
  const localityFromURL = context.params.locality.toLowerCase();


  if (expectedCity.split("_").length > 1) {
    return {
      redirect: {
        destination: `/${expectedCity.split("_").join("-")}/tests`,
        permanent: false,
      },
    };
  }

  if (containsUppercase(expectedCity) || expectedCity.split("_").length > 1) {
    return {
      redirect: {
        destination: `/${expectedCity.toLowerCase().split("_").join("-")}/tests`,
        permanent: false,
      },
    };
  }

  const browsingCity = expectedCity.split("-").map(capitalize).join("_");
  const coreCityData = unwrapResult(await store.dispatch(fetchCityCore()));
  const coreLocalityData = unwrapResult(
    await store.dispatch(fetchLocalityCore())
  );
  const filtered = coreCityData.filter(
    (item) => item.display_name === browsingCity
  );

  function checkForLocality(locality) {
    let localityCapitalized = locality.split("-").map(capitalize).join(" ");
    if (coreLocalityData.length > 0) {
      let localityExists = false;
      for (let i = 0; i < coreLocalityData.length; i++) {
        const el = coreLocalityData[i];
        if (el?.name === localityCapitalized) {
          if (el?.city?.display_name === browsingCity) {
            localityExists = true;
          }
        }
      }

      if (!localityExists) {
        return {
          notFound: true,
        };
      }
    } else {
      return {
        notFound: true,
      };
    }
  }

  const localityCheck = checkForLocality(localityFromURL);
  if(localityCheck) {
    return localityCheck
  }

  if (filtered.length > 0) {
    // const citiesResp = unwrapResult(await store.dispatch(fetchCity()));

    // const citiesSlug = citiesResp.cities?.map(getSlug);
    const options = {
      headers: {
        Authorization: `bearer  ${process.env.CMS_TOKEN_BC}`,
        "Content-Type": "application/json",
      },
    };

    const cmsdata = await fetch(`${process.env.CMS_URL}/api/slugs/?[filters][slug][$eq]=${resolvedUrl}`, options).then((res) => res.json());

    //Banner Data
    const new_bannersData = await fetch(`${process.env.CMS_URL}/api/new-home-page-banners/?populate=%2A&[filters][name][$eq]=${context?.params?.city}&[filters][name][$eq]=default`, options).then((res) => res.json());

    const new_banners = new_bannersData?.data?.map((imgObj) => {
      return {
        link: imgObj?.attributes?.link ?? "",
        link_type: imgObj?.attributes?.link_type ?? "",
        valid_till: imgObj?.attributes?.valid_till ?? "",
        name: imgObj?.attributes?.name ?? "",
        order: imgObj?.attributes?.order ?? "",
        background_color: imgObj?.attributes?.background_color ?? "",
        web: imgObj?.attributes?.web?.data?.attributes?.url ?? "",
        mweb_link: imgObj?.attributes?.mweb_link ?? "",
        mweb_link_type: imgObj?.attributes?.mweb_link_type ?? "",
        mobile_web:
          imgObj?.attributes?.mobile_web?.data?.attributes?.url || "",
        web_image_size: {
          width: imgObj?.attributes?.web?.data?.attributes?.width??null,
          height: imgObj?.attributes?.web?.data?.attributes?.height??null,
        },
        mobile_web_image_size: {
          width:
            imgObj?.attributes?.mobile_web?.data?.attributes?.width??null,
          height:
            imgObj?.attributes?.mobile_web?.data?.attributes?.height??null,
        },
      }
    });

    if (
      cmsdata?.data?.length &&
      cmsdata?.data[0]?.attributes?.redirect_code === "301"
    ) {
      if (cmsdata?.data[0]?.attributes?.redirect_url) {
        return {
          redirect: {
            destination: `${cmsdata?.data[0]?.attributes?.redirect_url}`,
            permanent: true,
          },
        };
      }
    }

    return {
      props: {
        city: context?.params?.city,
        cmsdata: cmsdata?.data?.length ? cmsdata.data[0]?.attributes : null,
        filtered: filtered,
        new_banners: new_banners,
        locality: localityFromURL,
      },
    };
  } else {
    return {
      notFound: true,
    };
  }
}

export default HealthTests;
