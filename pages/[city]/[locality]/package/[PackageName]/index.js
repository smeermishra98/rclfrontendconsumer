import { unwrapResult } from "@reduxjs/toolkit";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "react-responsive-modal";
import { capitalize, containsUppercase } from "../../../../../common";
// import Navigator from "../../../../components/global/Navigator";
import MobileTitleBar from "../../../../../components/MobileTitleBarV2/index";
import Header from "../../../../../components/Header";
import ProductDetails from "../../../../../components/ProductDetails/ProductDetails";
import Popup from "../../../../../components/PopupNotification2/Popup";
import { getCity, setCity , getCityList } from "../../../../../src/slice/citySlice";
import { fetchCityCore, fetchLocalityCore } from "../../../../../src/slice/packageSlice";
import { PrefixApi, PrefixApiBeta } from "../../../../../src/slice/PrefixApi";
import { store } from "../../../../../src/store";
import NoPackageFound from "../../../../404";
import ErrorBoundary from "../../../../../components/ErrorBoundary";
import axios from "axios";

// let criteoPackageDetailIntervalId = "";

function AllPackagePages(props) {
  const city = useSelector(getCity);
  const cityOnLanding = useRef("");
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const onCloseModal = () => setOpen(false);
  const [Error, setError] = useState(false);
  useEffect(() => {
    !cities?.length && dispatch(getCityList());
  }, []);
  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];

  /* useEffect(() => {
    cityOnLanding.current = city;

    //-------------FOR CRITEO TRACKING-------------------------
    criteoPackageDetailIntervalId &&
      clearInterval(criteoPackageDetailIntervalId);
    criteoPackageDetailIntervalId = setInterval(() => {
      let prodId = props?.intialState?.packageDetails?.id;
      if (window.criteo_q && prodId) {
        //-------------CRITEO PRODUCT TRACKING-------------------------
        window.criteo_q = window.criteo_q || [];
        var deviceType = /iPad/.test(navigator.userAgent)
          ? "t"
          : /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Silk/.test(
            navigator.userAgent
          )
            ? "m"
            : "d";
        window.criteo_q.push(
          { event: "setAccount", account: 95815 },
          { event: "setSiteType", type: deviceType },
          { event: "viewItem", item: prodId }
        );
        //-------------END CRITEO PRODUCT TRACKING-------------------------

        clearInterval(criteoPackageDetailIntervalId);
        criteoPackageDetailIntervalId = "";
      }
    }, 2500);
    //-------------END FOR CRITEO TRACKING-------------------------
  }, []); */

  useEffect(() => {
    if (props?.intialState?.packageDetails?.error) {
      setError(true);
    } else {
      setError(false);
    }
  }, [props?.intialState?.packageDetails]);

  useEffect(() => {
    window.referer = props?.referer; 
  }, []);

  const dispatch = useDispatch();

  useEffect(() => {
    if (
      cities &&
      cities?.length > 0 &&
      cities
        .map((city) => city.toLowerCase())
        ?.includes(router?.query?.city.replace("-", "_"))
    ) {
      const Capitalize = (word) => {
        return `${word?.substring(0, 1).toUpperCase()}${word?.substring(1)}`;
      };

      let expectedCity = router.query.city;
      let underSoreCityNameFound = expectedCity?.split("-");
      if (underSoreCityNameFound?.length > 1) {
        dispatch(
          setCity(
            Capitalize(underSoreCityNameFound[0]) +
              `_${Capitalize(underSoreCityNameFound[1])}`
          )
        );
        cityOnLanding.current = Capitalize(
          underSoreCityNameFound[0] +
            `_${Capitalize(underSoreCityNameFound[1])}`
        );
      } else {
        dispatch(setCity(Capitalize(expectedCity)));
        cityOnLanding.current = Capitalize(expectedCity);
      }
    } else {
      cityOnLanding.current = city;
    }
  }, [router, cities]);
  useEffect(() => {
    if (cityOnLanding?.current != city && router?.query?.city) {
      router.push(
        `/${city?.toLowerCase()}/package/${router.query.PackageName}`
      );
    }
  }, [city]);

  let title = "";
  let description = "";
  let keywords = "";

  // if (props?.cmsdata?.meta_title) {
  //   title = props?.cmsdata?.meta_title;
  // } else if (props?.intialState?.packageDetails?.package_city_metainfo) {
  //   title =
  //     props?.intialState?.packageDetails?.package_city_metainfo?.meta_title;
  // } else if (props?.intialState?.packageDetails?.meta_title) {
  //   title = props?.intialState?.packageDetails?.meta_title;
  // } else {
  //   title = `${props.intialState.packageDetails.name} in ${props?.locality ? props?.locality+", ":" "}${props.city} @ ${
  //     props.intialState.packageDetails?.package_city_prices?.offer_price ||
  //     props.intialState.packageDetails?.offer_price
  //   } - Redcliffe Labs`;
  // }

  // if (props?.cmsdata?.meta_description) {
  //   description = props?.cmsdata?.meta_description;
  // } else if (props?.intialState?.packageDetails?.package_city_metainfo) {
  //   description =
  //     props?.intialState?.packageDetails?.package_city_metainfo
  //       ?.meta_description;
  // } else if (props?.intialState?.packageDetails?.meta_description) {
  //   description = props?.intialState?.packageDetails?.meta_description;
  // } else {
  //   description = `Book ${props.intialState.packageDetails.name} in ${props?.locality ? props?.locality+", ":" "}${props.city} with NABL-accredited Redcliffe Labs. One-stop destination for various medical tests & packages with safe home sample collection, clinically reliable reports, and convenient online booking.`;
  // }



  title = `${props?.intialState?.packageDetails?.name} in ${props?.locality ? capitalize(props?.locality)+", ":" "}${props?.city} @ ${
    props?.intialState?.packageDetails?.package_city_prices?.offer_price ||
    props?.intialState?.packageDetails?.offer_price
  } - Redcliffe Labs`;

  description = `Book ${props?.intialState?.packageDetails?.name} in ${props?.locality ? capitalize(props?.locality)+", ":" "}${props?.city} with NABL-accredited Redcliffe Labs. One-stop destination for various medical tests & packages with safe home sample collection, clinically reliable reports, and convenient online booking.`;

  if (props?.cmsdata?.meta_keyword) {
    keywords = props?.cmsdata?.meta_keyword;
  } else if (props?.intialState?.packageDetails?.package_city_metainfo) {
    keywords =
      props?.intialState?.packageDetails?.package_city_metainfo?.meta_keyword;
  } else if (props?.intialState?.packageDetails?.meta_keyword) {
    keywords = props?.intialState?.packageDetails?.meta_keyword;
  }

  let Og = "";
  let twCard = "";
  let scratch_code = "";

  try {
    if (props?.cmsdata?.og_tag) {
      Og = props?.cmsdata?.og_tag;
    } else if (
      props?.intialState?.packageDetails?.package_city_metainfo?.og_tag
    ) {
      Og = JSON.parse(
        props?.intialState?.packageDetails?.package_city_metainfo?.og_tag
      );
    } else if (props?.intialState?.packageDetails?.og_tag) {
      Og = JSON.parse(props?.intialState?.packageDetails?.og_tag);
    } else {
      Og = {
        title: title,
        description: description,
        type: "Diagnostic Centre",
        image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg",
        site: "redcliffelabs",
        url: `https://redcliffelabs.com${router.asPath}`,
      };
    }
  } catch (error) {
    Og = {
      title: title,
      description: description,
      type: "Diagnostic Centre",
      image:
        "https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg",
      site: "redcliffelabs",
      url: `https://redcliffelabs.com${router.asPath}`,
    };
  }

  try {
    tmpOg = JSON.parse(props?.intialState?.packageDetails?.og_tag);
    if (!Og.package_image_mobile)
      Og.package_image_mobile = tmpOg.package_image_mobile;
    if (!Og.package_image_web) Og.package_image_web = tmpOg.package_image_web;
  } catch {}

  try {
    if (props?.cmsdata?.twitter_card) {
      twCard = props?.cmsdata?.twitter_card;
    } else if (
      props?.intialState?.packageDetails?.package_city_metainfo?.twitter_card
    ) {
      twCard = JSON.parse(
        props?.intialState?.packageDetails?.package_city_metainfo?.twitter_card
      );
    } else if (props?.intialState?.packageDetails?.twitter_card) {
      twCard = JSON.parse(props?.intialState?.packageDetails?.twitter_card);
    } else {
      twCard = {
        card: "summary",
        title: title,
        description: description,
        type: "Diagnostic Centre",
        image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg",
        site_name: "@redcliffelab",
      };
    }
  } catch (error) {
    twCard = {
      card: "summary",
      title: title,
      description: description,
      type: "Diagnostic Centre",
      image:
        "https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg",
      site_name: "@redcliffelab",
    };
  }

  try {
    if (
      props?.intialState?.packageDetails?.package_city_metainfo?.scratch_code
    ) {
      scratch_code =
        props.intialState.packageDetails.package_city_metainfo?.scratch_code;
    } else if (props?.intialState?.packageDetails?.scratch_code !== "") {
      scratch_code = props?.intialState?.packageDetails?.scratch_code;
    }
  } catch (error) {
    scratch_code = "";
  }

  const [windowWidth, setWindowWidth] = useState("");
  useEffect(() => {
    if (window.screen) {
      setWindowWidth(window.screen.width);
    }
  }, []);

  // ------ FOR PRODUCT SCRIPT ------
  const url = `https://redcliffelabs.com/${props.city.toLowerCase()}${props?.locality ? "/"+props?.locality+"/":"/"}package/${
    props?.intialState?.packageDetails?.slug
  }`;
  let structuredDataProduct = "";
  if (props?.cmsdata?.schema) {
    structuredDataProduct = `${JSON.stringify(props?.cmsdata?.schema)}`;
  } else {
    structuredDataProduct = `{
    "@context": "https://schema.org/",
    "@type": "Product",
    "image": [
      "${props?.intialState?.packageDetails?.package_image ?? Og?.image}"
    ],
    "name": "${props?.intialState?.packageDetails?.name}",
    "description": "${
      props?.intialState?.packageDetails?.details ??
      props?.intialState?.packageDetails?.description ??
      `Book ${props.intialState.packageDetails.name} in ${props?.locality ? props?.locality+", ":" "}${props.city} with NABL-accredited Redcliffe Labs. One-stop destination for various medical tests & packages with safe home sample collection, clinically reliable reports, and convenient online booking.`
    }",
    "sku": "${props?.intialState?.packageDetails?.name}",
    "brand": {
      "@type": "Brand",
      "name": "Redcliffe labs"
    },
    "offers": {
      "@type": "offer",
      "url": "${url}",
      "priceCurrency": "INR",
      "price": "${
        props?.intialState?.packageDetails?.package_city_prices?.offer_price ??
        props?.intialState?.packageDetails?.offer_price
      }",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "Redcliffe labs"
      }
    }
  }`;
  }
  // ------ END PRODUCT SCRIPT ------
  // ------ FOR MEDICAL TEST SCRIPT ----------
  const structuredDataMedicalTest = `{
  "@context": "https://schema.org",
  "@type": "MedicalTest",
  "name": "${props?.intialState?.packageDetails?.name}",
  "alternateName": "${props?.intialState?.packageDetails?.name}",
  "description": "${
    props?.intialState?.packageDetails?.details ??
    props?.intialState?.packageDetails?.description ??
    `Book ${props.intialState.packageDetails.name} in ${props?.locality ? props?.locality+", ":" "}${props.city} with NABL-accredited Redcliffe Labs. One-stop destination for various medical tests & packages with safe home sample collection, clinically reliable reports, and convenient online booking.`
  }",
  "url": "${url}"
 }`;
  // ------ END MEDICAL TEST SCRIPT ----------

  // OG_Image Function
  let OG_Image;
  const handleOgImage = () => {
    if (props.deviceType === "m") {
      if (Og?.mweb_human_body) {
        OG_Image = Og?.mweb_human_body;
      } else {
        OG_Image = Og?.package_image_mobile;
      }
    } else {
      if (Og?.web_human_body) {
        OG_Image = Og?.web_human_body;
      } else {
        OG_Image = Og?.package_image_web;
      }
    }

    return OG_Image;
  };

  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        {Og && Og?.robots && <meta name="robots" content={Og?.robots} />}
        <meta property="og:title" content={Og?.title} />
        <meta property="og:site_name" content={Og?.site || Og?.site_name} />
        <meta property="og:url" content={Og?.url} />
        <meta property="og:description" content={Og?.description} />
        <meta property="og:type" content={Og?.type} />
        <meta property="og:image" content={Og?.image} />
        <meta name="twitter:card" content={twCard?.card} />
        <meta name="twitter:site" content={twCard?.site_name} />
        <meta name="twitter:title" content={twCard?.title} />
        <meta name="twitter:description" content={twCard?.description} />
        <meta name="twitter:image" content={twCard?.image} />
        <link
          rel="canonical"
          href={`https://redcliffelabs.com${router.asPath}`}
        />

        {scratch_code && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: scratch_code,
            }}
          ></script>
        )}

        {structuredDataProduct && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: structuredDataProduct,
            }}
          ></script>
        )}

        {structuredDataMedicalTest && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: structuredDataMedicalTest,
            }}
          ></script>
        )}
      </Head>

      {windowWidth < 780 ? (
        <MobileTitleBar title="Package Details" showWhatsappAndCall={true} />
      ) : (
        <Header />
      )}
      {Error ? (
        <NoPackageFound />
      ) : (
        <>
          <ErrorBoundary>
            <ProductDetails
              city={props?.city}
              locality={props?.locality}
              details={props?.intialState?.packageDetails}
              params={props?.intialState?.packageParams}
              image={handleOgImage()}
              imageAltText={
                props.deviceType === "m"
                  ? Og.package_image_mobile_alt
                  : Og.package_image_web_alt
              }
              deviceType={props.deviceType}
              cmsmeta={props?.cmsdata}
              showCity={true}
              filtered={props?.filtered}
              labCityData={props?.whyChooseData}
              referer={props?.referer}
            />
          </ErrorBoundary>
        </>
      )}

      {/* Notification popup */}
      <Modal
        classNames={{
          overlay: "customOverlay",
          modal: "notificationPopup_modal",
          root: "notificationPopup_modal_root",
        }}
        open={open}
        onClose={onCloseModal}
        center
      >
        <Popup setOpen={setOpen} />
      </Modal>
    </div>
  );
}

export async function getServerSideProps(context) {
  const citySlugFromUrl = context.params.city;
  const resolvedUrl = context.resolvedUrl;
  const packageSlugFromUrl = context.params.PackageName;
  const localityFromURL = context.params.locality.toLowerCase();

  const coreLocalityData = unwrapResult(
    await store.dispatch(fetchLocalityCore())
  );

  if (citySlugFromUrl.split("_").length > 1) {
    return {
      redirect: {
        destination: `/${citySlugFromUrl
          .split("_")
          .join("-")}/package/${packageSlugFromUrl}`,
        permanent: false,
      },
    };
  }
  if (
    containsUppercase(citySlugFromUrl) ||
    containsUppercase(packageSlugFromUrl)
  ) {
    return {
      redirect: {
        destination: `/${citySlugFromUrl.toLowerCase()}/package/${packageSlugFromUrl.toLowerCase()}`,
        permanent: false,
      },
    };
  }

  const browsingCity = citySlugFromUrl.split("-").map(capitalize).join("_");
  const coreCityData = unwrapResult(await store.dispatch(fetchCityCore()));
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


  if (filtered.length > 0) {
    const deviceType =
      /Mobile|iP(hone|od)|iPad|Android|BlackBerry|IEMobile|Silk|Opera Mini|webOS/i.test(
        context?.req?.headers["user-agent"]
      )
        ? "m"
        : "d";

    const data = {
      packageName: packageSlugFromUrl.replace(`-${citySlugFromUrl}`, ""),
      city: browsingCity,
    };

    if (context.query?.is_custom === "true") {
      data.isCustom = true;
    }
    const response = await fetch(
      `${PrefixApiBeta}core/packages/data?gamma=true&include_crm=true&slug=${data.packageName}&city=${
        data.city
      }${data.isCustom ? "&is_custom=true" : ""}`
    );

    const localityCheck = checkForLocality(localityFromURL);
    if(localityCheck) {
      return localityCheck
    }

    let packageResults = await response.json();
    if (!packageResults?.results?.length) {
      return {
        notFound: true,
      };
    }
    let packageDetails = packageResults?.results[0];

    // Redirect to test page if package_or_test is test
    if (packageDetails?.package_or_test === "test") {
      return {
        redirect: {
          destination: `/${citySlugFromUrl}/${localityFromURL}/tests/${packageSlugFromUrl}`,
          permanent: true,
        },
      };
    }

    const paramsResp = await fetch(
      `${PrefixApi}package/pack-parameter/${packageDetails.id}`
    );
    const paramsData = await paramsResp.json();
    const displayCity =
      packageDetails.display_name.replace(/[-_]/g, " ") ||
      browsingCity.replace(/[-_]/g, " ");
    packageDetails = JSON.parse(
      JSON.stringify(packageDetails).replaceAll(
        /in Delhi/gi,
        `in ${capitalize(localityFromURL)}, ${displayCity}`
      )
    );

    const options = {
      headers: {
        Authorization: `bearer  ${process.env.CMS_TOKEN_BC}`,
        "Content-Type": "application/json",
      },
    };

    const getCmsData = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.CMS_URL}/api/slugs/?[filters][slug][$eq]=${resolvedUrl}`,
          options
        );
        return data;
      } catch (err) {
        return null;
      }
    };
    const cmsdata = await getCmsData();
 
    //why choose data
    let whyChooseData = "";
    try {
      const { data } = await axios.get(
        `${process.env.CMS_URL}/api/usp-datas`,
        options
      );
      whyChooseData = data;
    } catch (err) {
      whyChooseData = "";
    }

    return {
      props: {
        intialState: {
          packageDetails: packageDetails,
          packageParams: paramsData.results ?? [],
        },
        city: displayCity,
        locality:localityFromURL,
        deviceType: deviceType,
        cmsdata: cmsdata?.data?.length ? cmsdata?.data[0]?.attributes : null,
        filtered: filtered,
        whyChooseData: whyChooseData?.data?.length ? whyChooseData?.data[0]?.attributes : "",
        referer: context?.req?.headers?.referer || null,
      },
    };
  } else {
    return {
      notFound: true,
    };
  }
}

export default AllPackagePages;
