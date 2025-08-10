import React from "react";
import dynamic from "next/dynamic";
import Header from "../../components/partner-lp/Header/Header";
import axios from "axios";
import { PrefixApiBeta } from "../../src/slice/PrefixApi";

const Banner = dynamic(() =>
  import("../../components/sponsor-lp/Banner/Banner")
);

const UspCard = dynamic(() =>
  import("../../components/partner-lp/UspCard/UspCard")
);

function index(props) {
  const data = props?.packageData?? {};

  return (
    <div
      style={{
        maxWidth: "1920px",
        margin: "0 auto",
      }}
    >
      <Header />
      <Banner data={data} promotionalPackageName={props?.promotionalPackageName} />
      <UspCard numberLabCityData = {props?.numberLabCityData}/>
    </div>
  );
}


export async function getServerSideProps(context) {
  const options = {
    headers: {
      Authorization: `bearer  ${process.env.CMS_TOKEN_BC}`,
      "Content-Type": "application/json",
    },
  };

  const getCmsData = async () => {
    options;
      const { data } = await axios.get(
        `${process.env.CMS_URL}/api/promotional-packages?[filters][slug][$eq]=most_booked_sponser_lp`,
        options
      );

      return data;
    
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

  const numberLab =  await fetch (
    `${process.env.CMS_URL}/api/usp-datas`,options
  )
  const numberLabCityData = await numberLab.json();

  return {
    props: {
      packageData,
      promotionalPackageName,
      numberLabCityData: numberLabCityData?.data[0]?.attributes,
    },
  };
}

export default index;

