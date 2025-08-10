import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { SwipeableDrawer } from "@mui/material";
import { getPackParameters } from "../../src/slice/packageSlice";
import { getCity } from "../../src/slice/citySlice";
import UpgradeCardDetails from "../UpsellV2/UpgradeDrawer/UpgradeDrawer";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
} from "../../shared/utils";
import { useCart } from "../../src/providers/cart";
import { productDiscount } from "../../helperFunctions/getProductDiscount";
import { PrefixApiBeta } from "../../src/slice/PrefixApi";
import UpgradeCard from "../UpsellV2/UpgradeCard/UpgradeCard";
// import { getWhyChooseData } from "../../src/slice/cmsDataSlice";
import styles from "./packageDetailsDrawer.module.css";
import CrossIcon from "../../assets/svg/crossIcon4.svg";
import ProductDetailHead from "../ProductDetails/ProductDetailHead/ProductDetailHead";
import AddToCartBtn from "../ProductDetails/AddToCartBtn/AddToCartBtn";
import ProductDetailInstructions from "../ProductDetails/ProductDetailInstructions/ProductDetailInstructions";
import WhyChooseUs from "../homepageV5/WhyChooseUs/WhyChooseUs";
import AccordionPDP from "../ProductDetails/AccordionPDP/AccordionPDP";
import IncludedTests from "../ProductDetails/AccordionPDP/IncludedTests/IncludedTests";
import TestCriteria from "../ProductDetails/AccordionPDP/TestCriteria/TestCriteria";
import Faq from "../ProductDetails/AccordionPDP/Faq/Faq";
import ProductDetailDiscount from "../ProductDetails/ProductDetailDiscount/ProductDetailDiscount";
// import WhatsappAndCall from "../HeaderV5/WhatsappAndCall";
import SimilarPackage from "../PackageComparison/SimilarPackage/SimilarPackage";
import { useDeviceType } from "../../customHooks";
import UnlockBenefits from "./UnlockBenefits/UnlockBenefits";

const PackageDetails = ({
  setShowPackageDetailsDrawer,
  packageDetails,
  showAdd,
  showPackageDetailsDrawer,
  filtered,
  suggested,
}) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const deviceType = useDeviceType();
  const [upgradeDrawer, setUpgradeDrawer] = useState(false);
  const [upgradeDetailDrawer, setUpgradeDetailDrawer] = useState(false);
  const [textCriteria, setTextCriteria] = useState([]);
  const [qna, setQna] = useState([]);
  const [og, setOg] = useState([]);
  const [show, setShow] = useState(false);
  const { cartInfo, cart } = useCart();

  const isObjectEmpty = (objectName) => {
    return Object.keys(objectName).length === 0;
  };

  useEffect(() => {
    packageDetails?.id && dispatch(getPackParameters(packageDetails.id));
  }, [packageDetails?.id]);

  const packageParams = useSelector(
    (state) => state.packageSlice.packageParams
  );
  const isLoggedIn = useSelector((state) => state.loginPageSlice.userDetails);
  const whyChooseUsData = useSelector(
    (state) => state?.cmsDataSlice?.whychooseData
  );

  // text criteria data
  useEffect(() => {
    try {
      if (packageDetails?.text_criteria) {
        setTextCriteria(JSON.parse(packageDetails?.text_criteria));
      } else {
        setTextCriteria([]);
      }
    } catch (e) {
      setTextCriteria([]);
    }
  }, [packageDetails?.text_criteria]);

  // qna data
  useEffect(() => {
    try {
      if (packageDetails?.qna) {
        setQna(JSON.parse(packageDetails?.qna));
      } else {
        setQna([]);
      }
    } catch (e) {
      setQna([]);
    }
  }, [packageDetails?.qna]);

  // Setting Og_tag info
  useEffect(() => {
    try {
      if (packageDetails?.package_city_metainfo?.og_tag) {
        setOg(JSON.parse(packageDetails?.package_city_metainfo?.og_tag));
      } else if (packageDetails?.og_tag) {
        setOg(JSON.parse(packageDetails?.og_tag));
      } else {
        setOg([]);
      }
    } catch (e) {
      setOg([]);
    }
  }, [packageDetails?.og_tag, packageDetails?.package_city_metainfo?.og_tag]);

  const parameterCount = packageDetails?.parameter;

  const checkUpgradeIsInCart = () => {
    if (packageDetails?.upgrade && packageDetails?.upgrade.type === "upgrade") {
      const checkAlreadyExist = cart?.filter(
        (item) =>
          item?.product?.package?.id === packageDetails?.upgrade?.addon?.id
      );

      if (checkAlreadyExist?.length > 0) {
        return true;
      }
    } else {
      return false;
    }
  };

  const checkForUpgrade = () => {
    const isCoupon = window.localStorage.getItem("coupon");

    if (isCoupon) {
      return false;
    } else {
      return true;
    }
  };

  return (
    <div className={styles.packageDetails}>
      <div className={styles.packageDetails__head}>
        <p className={styles.packageDetails__heading}>
          {packageDetails?.package_or_test === "test"
            ? "Test Details"
            : "Package Details"}
        </p>
        <div
          className={styles.packageDetails__crossContainer}
          onClick={() => setShowPackageDetailsDrawer(false)}
        >
          <CrossIcon className={styles.packageDetails__cross} />
        </div>
      </div>

      <div className={styles.packageDetails__body}>
        <ProductDetailHead
          details={packageDetails}
          showPackageDetailsDrawer={showPackageDetailsDrawer}
        />

        <UnlockBenefits
          setShowPackageDetailsDrawer={setShowPackageDetailsDrawer}
        />

        {parameterCount > 0 && (
          <p className={styles.packageDetails__parameterCount}>
            Includes {parameterCount} Parameter{parameterCount == 1 ? "" : "s"}
          </p>
        )}

        {productDiscount(packageDetails) > 0 && (
          <ProductDetailDiscount discount={productDiscount(packageDetails)} />
        )}

        {showAdd ? (
          <AddToCartBtn
            classNameProp={`${styles.pdpDrawer__addToCartBtn}`}
            beforeAddedBtnText={"Add To Cart"}
            afterAddedBtnText={"View Cart"}
            packageDetails={packageDetails}
            actionAfterAdded={"checkout"}
            filtered={filtered}
            checkUpgradeIsInCart={() => checkUpgradeIsInCart()}
            deviceType={deviceType}
            setShow={setShow}
            suggested = {suggested}
            setUpgradeDetailDrawer={setUpgradeDetailDrawer}
            // showUpgradeDrawer={isObjectEmpty(isLoggedIn) ? true : false}
          />
        ) : (
          <hr
            style={{
              width: "100%",
              height: "1px",
              marginBottom: "-20px",
              color: "transparent",
            }}
          />
        )}
        {checkForUpgrade() &&
        !checkUpgradeIsInCart() &&
        packageDetails?.upgrade &&
        packageDetails?.upgrade.type === "upgrade" &&
        !suggested &&
        showAdd ? (
          <>
            {deviceType === "mobile" && (
              <div
                style={
                  showAdd
                    ? { padding: "5% 5% 0% 5%" }
                    : { padding: "5% 5% 0% 5%", marginTop: 20 }
                }
              >
                <UpgradeCard
                  show={show}
                  upgradeDetails={packageDetails}
                  closeBtn={() => setShow(false)}
                  close={() => setUpgradeDrawer(false)}
                  openUpgradeDetailDrawer={setUpgradeDetailDrawer}
                  setShowPackageDetailsDrawer={setShowPackageDetailsDrawer}
                />
              </div>
            )}

            {upgradeDetailDrawer && (
              <UpgradeCardDetails
                upgradeDetailDrawer={upgradeDetailDrawer}
                setUpgradeDetailDrawer={setUpgradeDetailDrawer}
                upgradeDetails={packageDetails}
                setShowPackageDetailsDrawer={setShowPackageDetailsDrawer}
              />
            )}
          </>
        ) : null}


        <SimilarPackage packageDetails={packageDetails} />


        {/* {!showAdd && (
          <hr
            style={{
              width: "100%",
              height: "1px",
              marginBottom: "-20px",
              color: "transparent",
            }}
          />
        )} */}

        <ProductDetailInstructions
          details={packageDetails}
          image={
            deviceType === "mobile"
              ? og?.mweb_human_body ?? og?.package_image_mobile
              : og?.web_human_body ?? og?.package_image_web
          }
          imageAltText={
            deviceType === "mobile"
              ? og.package_image_mobile_alt ?? packageDetails?.name
              : og.package_image_web_alt ?? packageDetails?.name
          }
          specimenInfo={packageDetails?.specimen_instructions}
          specimen_more={packageDetails?.specimen_instructions_know_more}
           Og={og}
       />

      </div>

      {showAdd && (
        <WhyChooseUs
          heading={"Benefits"}
          headingColor={"#2F3032"}
          borderRadius={15}
          headingAlignment={"left"}
          columnGap={30}
          rowGap={40}
          inDrawer={true}
          labCityData={
            whyChooseUsData?.data?.length
              ? whyChooseUsData?.data[0]?.attributes
              : {}
          }
        />
      )}

      {!showAdd && (
        <hr
          style={{
            width: "100%",
            height: "1px",
            marginBottom: "-30px",
            color: "transparent",
          }}
        />
      )}

      {/* Included Tests */}
      <AccordionPDP
        title={"Included Tests"}
        subtitle={"Package includes following parameters"}
        inDrawer={true}
      >
        {packageParams?.length > 0 &&
          packageParams?.map((data, index) => {
            return (
              <IncludedTests accordionData={data} key={index} inDrawer={true} />
            );
          })}
      </AccordionPDP>

      {/* Test Criteria */}
      <AccordionPDP
        title={"Test Criteria"}
        subtitle={"Helps you know your test better"}
        inDrawer={true}
      >
        {textCriteria?.length > 0 &&
          textCriteria?.map((data, index) => {
            return (
              <TestCriteria accordionData={data} key={index} inDrawer={true} />
            );
          })}
      </AccordionPDP>

      {/* Frequently Asked Questions */}
      <AccordionPDP
        title={"Q&A"}
        subtitle={"Helps you know your test better"}
        inDrawer={true}
      >
        {qna?.length > 0 &&
          qna?.map((data, index) => {
            return <Faq accordionData={data} key={index} inDrawer={true} />;
          })}
      </AccordionPDP>
    </div>
  );
};

const PackageDetailsDrawer = ({
  showPackageDetailsDrawer,
  setShowPackageDetailsDrawer,
  packageDetails,
  showAdd,
  filtered,
  suggested,
}) => {
  const city = useSelector(getCity);

  const [completePackageDetails, setCompletePackageDetails] = useState(null);

  // --------- GA4 ECOMMERCE EVENT --------------

  const fireViewItemEvent = () => {
    const item = {
      item_id: packageDetails.id,
      item_name: packageDetails.name,
      affiliation: "Redcliffe labs",
      currency: "INR",
      item_brand: "Redcliffe labs",
      item_category: packageDetails.package_or_test,
      price:
        packageDetails?.package_city_prices?.offer_price ??
        packageDetails?.offer_price,
    };
    gtag("event", "view_item", {
      currency: "INR",
      value: item?.price,
      items: [item],
    });
    window.Moengage?.track_event("view_item", {
      version: "v5",
      items: [item],
    });
  };

  const fetchCompletePackageDetails = async () => {
    let res = await fetch(
      `${PrefixApiBeta}core/packages/data?slug=${packageDetails?.slug}&city=${city ? city : ""
      }&include_crm=true`
    );
    let resArr = await res.json();
    let details = resArr?.results?.length && resArr?.results[0];
    setCompletePackageDetails({ ...details, city: city });
  };

  useEffect(() => {
    if (showPackageDetailsDrawer === true) {
      showAdd && window && window.dataLayer && fireViewItemEvent();
      // if (!window.location.pathname.match(/\/search/))
      if (!packageDetails?.slug?.includes("recommendation")) {
        fetchCompletePackageDetails();
      }
    }
  }, [showPackageDetailsDrawer]);

  // --------- END GA4 ECOMMERCE EVENT ---------

  // Recently Viewed Package
  useEffect(() => {
    if (
      showPackageDetailsDrawer === true &&
      showAdd &&
      window.location.pathname !== "/" &&
      !packageDetails?.slug?.includes("recommendation")
    ) {
      let recentlyViewed = [];
      recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) ?? [];
      let filteredArr = recentlyViewed.filter(
        (pack) => pack.id !== (completePackageDetails?.id || packageDetails?.id)
      );
      filteredArr?.unshift(
        completePackageDetails || { ...packageDetails, city: city }
      );
      recentlyViewed = filteredArr?.slice(0, 5);
      localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
    }
  }, [showPackageDetailsDrawer, completePackageDetails]);

  return (
    <SwipeableDrawer
      open={showPackageDetailsDrawer}
      onOpen={() => setShowPackageDetailsDrawer(true)}
      onClose={() => setShowPackageDetailsDrawer(false)}
      anchor={getDrawerAnchor()}
      sx={{
        "& .MuiDrawer-paper": {
          height: getDrawerHeight("calc(100dvh - 60px)"),
          borderRadius: getDrawerBorderRadius(),
        },
      }}
      classes={{ paper: styles.paper }}
      ModalProps={{ keepMounted: false, disablePortal: false }}
    >
      <PackageDetails
        setShowPackageDetailsDrawer={setShowPackageDetailsDrawer}
        packageDetails={completePackageDetails || packageDetails}
        showAdd={showAdd}
        showPackageDetailsDrawer={showPackageDetailsDrawer}
        filtered={filtered}
        suggested={suggested}
      />
    </SwipeableDrawer>
  );
};

PackageDetailsDrawer.defaultProps = {
  showAdd: true,
  filtered: [{ is_active: true }],
};

export { PackageDetailsDrawer as default, PackageDetails };
