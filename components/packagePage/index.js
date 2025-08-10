import React, { useEffect, useRef, useState } from "react";
import { selectError } from "../../src/slice/packageSlice";
import Head from "next/head";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";
// import NewPlanComponentV2 from "../PackageDetails/NewPlanComponentV2";
import ProductDetails from "../../components/ProductDetails/ProductDetails";
import Header from "../Header";
import { getCity } from "../../src/slice/citySlice";
import NoPackageFound from "../../pages/404";
import Modal from "react-responsive-modal";
import Popup from "../PopupNotification2/Popup";
import MobileTitleBar from "../../components/MobileTitleBarV2/index";
import ErrorBoundary from "../ErrorBoundary";
import { setShowHomepageHeaderSearch } from "../../src/slice/sharedSlice";

let criteoPackageDetailIntervalId = "";

function AllPackagePages({ props, cmsmeta, showCity }) {
  const city = useSelector(getCity);
  const packageNotFound = useSelector(selectError);
  const cityOnLanding = useRef("");
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const [Error, setError] = useState(false);

  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];

  useEffect(() => {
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
  }, []);

  useEffect(() => {
    if (props?.intialState?.packageDetails?.error) {
      setError(true);
    } else {
      setError(false);
    }
  }, [props?.intialState?.packageDetails]);

  const dispatch = useDispatch();

  let title = "";
  let description = "";
  let keywords = "";

  if (props?.intialState?.packageDetails?.package_city_metainfo !== null) {
    title =
      props?.intialState?.packageDetails?.package_city_metainfo?.meta_title;
  } else if (
    props?.intialState?.packageDetails?.meta_title !== "" &&
    props?.intialState?.packageDetails?.meta_title !== null
  ) {
    title = props?.intialState?.packageDetails?.meta_title;
  } else {
    title = router.pathname.match(/tests|package/)
      ? `${props.intialState.packageDetails.name} in ${props.city} @ ${
          props.intialState.packageDetails.package_city_prices?.offer_price ??
          props.intialState.packageDetails?.offer_price
        } - Redcliffe Labs`
      : `${props.intialState.packageDetails.name} @ ${
          props.intialState.packageDetails.package_city_prices?.offer_price ??
          props.intialState.packageDetails?.offer_price
        } - Redcliffe Labs`;
  }

  if (props?.intialState?.packageDetails?.package_city_metainfo !== null) {
    description =
      props?.intialState?.packageDetails?.package_city_metainfo
        ?.meta_description;
  } else if (
    props?.intialState?.packageDetails?.meta_description !== "" &&
    props?.intialState?.packageDetails?.meta_description !== null
  ) {
    description = props?.intialState?.packageDetails?.meta_description;
  } else {
    description = router.pathname.match(/tests|package/)
      ? `Book ${props.intialState.packageDetails.name} in ${props.city} with NABL-accredited Redcliffe Labs. One-stop destination for various medical tests & packages with safe home sample collection, clinically reliable reports, and convenient online booking.`
      : `Book ${props.intialState.packageDetails.name} with NABL-accredited Redcliffe Labs. One-stop destination for various medical tests & packages with safe home sample collection, clinically reliable reports, and convenient online booking.`;
  }

  if (props?.intialState?.packageDetails?.package_city_metainfo !== null) {
    keywords =
      props?.intialState?.packageDetails?.package_city_metainfo?.meta_keyword;
  } else if (
    props?.intialState?.packageDetails?.meta_keyword !== "" &&
    props?.intialState?.packageDetails?.meta_keyword !== null
  ) {
    keywords = props?.intialState?.packageDetails?.meta_keyword;
  }

  let Og = "";
  let twCard = "";
  let scratch_code = "";

  try {
    if (props?.intialState?.packageDetails?.package_city_metainfo?.og_tag) {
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
    if (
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
        site: "@redcliffelab",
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
      site: "@redcliffelab",
    };
  }

  try {
    if (cmsmeta?.schema) {
      scratch_code = JSON.stringify(cmsmeta?.schema);
    } else if (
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

    // showing search on header
    dispatch(setShowHomepageHeaderSearch(true));
  }, []);

   

  let videoM= ""
  let videoW = ""

  try {
    videoM=JSON.parse(props.intialState.packageDetails.og_tag).package_video_mobile
    videoW = JSON.parse(props.intialState.packageDetails.og_tag).package_video_web
  } catch (error) {
    
  }

  return (
    <div>
      <Head>
        <title>{cmsmeta?.meta_title ? cmsmeta?.meta_title : title}</title>
        <meta
          name="description"
          content={
            cmsmeta?.meta_description ? cmsmeta?.meta_description : description
          }
        />
        <meta
          name="keywords"
          content={cmsmeta?.meta_keyword ? cmsmeta?.meta_keyword : keywords}
        />
        {(cmsmeta?.og_tag?.robots || Og?.robots) && (
          <meta
            name="robots"
            content={
              cmsmeta?.og_tag?.robots ? cmsmeta?.og_tag?.robots : Og?.robots
            }
          />
        )}
        <meta
          property="og:title"
          content={cmsmeta?.og_tag?.title ? cmsmeta?.og_tag?.title : Og?.title}
        />
        <meta
          property="og:site_name"
          content={cmsmeta?.og_tag?.site ? cmsmeta?.og_tag?.site : Og?.site}
        />
        <meta
          property="og:url"
          content={cmsmeta?.og_tag?.url ? cmsmeta?.og_tag?.url : Og?.url}
        />
        <meta
          property="og:description"
          content={
            cmsmeta?.og_tag?.description
              ? cmsmeta?.og_tag?.description
              : Og?.description
          }
        />
        <meta
          property="og:type"
          content={cmsmeta?.og_tag?.type ? cmsmeta?.og_tag?.type : Og?.type}
        />
        <meta
          property="og:image"
          content={cmsmeta?.og_tag?.image ? cmsmeta?.og_tag?.image : Og?.image}
        />
        <meta
          name="twitter:card"
          content={
            cmsmeta?.twitter_card?.card
              ? cmsmeta?.twitter_card?.card
              : twCard?.card
          }
        />
        <meta
          name="twitter:site"
          content={
            cmsmeta?.twitter_card?.site
              ? cmsmeta?.twitter_card?.site
              : twCard?.site
          }
        />
        <meta
          name="twitter:title"
          content={
            cmsmeta?.twitter_card?.title
              ? cmsmeta?.twitter_card?.title
              : twCard?.title
          }
        />
        <meta
          name="twitter:description"
          content={
            cmsmeta?.twitter_card?.description
              ? cmsmeta?.twitter_card?.description
              : twCard?.description
          }
        />
        <meta
          name="twitter:image"
          content={
            cmsmeta?.twitter_card?.image
              ? cmsmeta?.twitter_card?.image
              : twCard?.image
          }
        />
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
      </Head>

      {windowWidth < 780 ? (
        <MobileTitleBar
          // title={
          //   props?.intialState?.packageDetails?.package_or_test === "test"
          //     ? "Test Details"
          //     : "Package Details"
          // }
          title=""
          showWhatsappAndCall={true}
        />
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
              details={props?.intialState?.packageDetails}
              params={props?.intialState?.packageParams}
              cityRemove={true}
              cmsmeta={cmsmeta}
              showCity={showCity}
              title={title}
              labCityData={props?.whyChooseData}
              video = {
                props.deviceType === "m"
                  ? videoM
                  : videoW
              }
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

export default AllPackagePages;