import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import styles from "./ProductDetails.module.scss";

// reusable components
import ProductDetailHead from "./ProductDetailHead/ProductDetailHead";
import ProductDetailDiscount from "./ProductDetailDiscount/ProductDetailDiscount";
import ProductDetailInstructions from "./ProductDetailInstructions/ProductDetailInstructions";
import WhyChooseUs from "../homepageV5/WhyChooseUs/WhyChooseUs";
import AccordionPDP from "./AccordionPDP/AccordionPDP";
import IncludedTests from "./AccordionPDP/IncludedTests/IncludedTests";
import TestCriteria from "./AccordionPDP/TestCriteria/TestCriteria";
import Faq from "./AccordionPDP/Faq/Faq";
import AddToCartBtn from "./AddToCartBtn/AddToCartBtn";
import AdditionalPackages from "./AdditionalPackages/AdditionalPackages";
import BottomNav from "./BottomNavPDP/BottomNav";
import { useDeviceType } from "../../customHooks";
import FaqNew from "../../components/FaqNew/index";
import { productDiscount } from "../../helperFunctions/getProductDiscount";
import BreadCrumbs from "./BreadCrumbs/BreadCrumbs";
// import ViewCart from "../viewCartBottomBar/viewCart";

import ErrorBoundary from "../ErrorBoundary";

// slices
import { getRecommendedPackages } from "../../src/slice/packageSlice";
import Footer from "../FooterV5/Footer";
import UpgradeCard from "../UpsellV2/UpgradeCard/UpgradeCard";
import UpgradeCardDetails from "../UpsellV2/UpgradeDrawer/UpgradeDrawer";
import { useCart } from "../../src/providers/cart";

// imported SVGs

const ProductDetails = (props) => {
  const dispatch = useDispatch();
  const cmsmeta = props?.cmsmeta;
  const deviceType = useDeviceType();
  const ref = useRef(null);

  // states
  const [textCriteria, setTextCriteria] = useState(() => {
    try {
      return cmsmeta?.text_criteria
        ? cmsmeta?.text_criteria
        : props?.details?.text_criteria
        ? JSON.parse(props?.details?.text_criteria)
        : [];
    } catch (err) {
      console.warn(err);
      return [];
    }
  });

  const [qna, setQna] = useState(() => {
    try {
      return cmsmeta?.qna
        ? cmsmeta?.qna
        : props?.details?.qna
        ? JSON.parse(props?.details?.qna)
        : [];
    } catch (err) {
      console.warn(err);
      return [];
    }
  });
  const [additionalPackages, setAdditionalPackages] = useState([]);
  const [isOutOfView, setIsOutOfView] = useState(false);
  const [show, setShow] = useState(false);
  const [isUpgradeAvailable, setIsUpgradeAvailable] = useState(false);
  const [upgradeDrawer, setUpgradeDrawer] = useState(false);
  const [upgradeDetailDrawer, setUpgradeDetailDrawer] = useState(false);
  const [showPackageDetailsDrawer, setShowPackageDetailsDrawer] = useState(true);

  const { cart } = useCart();

  // getting current selected city
  const { citySelect } = useSelector((state) => state.city);
  const city = citySelect ?? "Delhi";

  const packageLoading = useSelector(
    (state) => state.packageSlice.recommendedPackagesLoading
  );

  // Additional packages
  const packageListObj = useSelector(
    (state) => state.packageSlice.recommendedPackages
  );

  // text criteria data
  // useEffect(() => {
  //   try {
  //     if (cmsmeta?.text_criteria) {
  //       setTextCriteria(cmsmeta?.text_criteria);
  //     } else if (props?.details?.text_criteria) {
  //       setTextCriteria(JSON.parse(props?.details?.text_criteria));
  //     } else {
  //       setTextCriteria([]);
  //     }
  //   } catch (e) {
  //     setTextCriteria([]);
  //   }
  // }, [cmsmeta?.text_criteria, props?.details?.text_criteria]);

  // qna data
  // useEffect(() => {
  //   try {
  //     if (cmsmeta?.qna) {
  //       setQna(cmsmeta?.qna);
  //     } else if (props?.details?.qna) {
  //       setQna(JSON.parse(props?.details?.qna));
  //     } else {
  //       setQna([]);
  //     }
  //   } catch (e) {
  //     setQna([]);
  //   }
  // }, [cmsmeta?.qna, props?.details?.qna]);

  // faq data
  var faqData = [];
  try {
    if (cmsmeta?.faq) {
      faqData = cmsmeta?.faq;
    } else if (props?.details?.package_city_metainfo?.faq) {
      faqData = JSON.parse(props?.details?.package_city_metainfo?.faq);
    } else if (props?.details?.faq) {
      faqData = JSON.parse(
        props?.details?.faq.replaceAll(/in Delhi/gi, `in ${props?.locality ? props?.locality+", ":" "}${props?.city}`)
      );
    } else {
      faqData = [];
    }
  } catch (error) {
    faqData = [];
  }

  // setting additional packages
  useEffect(() => {
    setAdditionalPackages([]);
    if (props?.details?.package_or_test === "package") {
      setAdditionalPackages(props?.details?.related_packages);
    } else if (props?.details?.package_or_test === "test") {
      const queryParams = {
        has_test: props?.details?.id,
        city: city,
        page: 1,
        package_or_test: "package",
      };
      !packageLoading && dispatch(getRecommendedPackages(queryParams));
    }
  }, [props?.details?.id]);

  useEffect(() => {
    if (
      !packageLoading &&
      packageListObj.results &&
      props?.details?.package_or_test === "test"
    ) {
      setAdditionalPackages(packageListObj.results);
    }
  }, [packageListObj?.results]);

  // handling the bottom navigation bar visibility animation on scroll
  useEffect(() => {
    if (deviceType === "mobile") {
      const handleScroll = () => {
        const top = ref.current?.getBoundingClientRect().top;
        setIsOutOfView(top < 15);
      };

      window.addEventListener("scroll", handleScroll);

      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  useEffect(() => {
    let recentlyViewed = [];
    recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) ?? [];
    let filteredArr = recentlyViewed.filter(
      (pack) => pack.id !== props?.details?.id
    );
    filteredArr?.unshift({ ...props?.details, city: city });
    recentlyViewed = filteredArr?.slice(0, 5);
    localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
  }, []);

  const externalHTML_content = cmsmeta?.seo_content1
    ? cmsmeta?.seo_content1
    : props?.details?.package_city_metainfo
    ? props?.details?.package_city_metainfo.content
    : props?.details?.content;

  const parameter = props?.details?.parameter;


  const isLoggedIn = useSelector((state) => state.loginPageSlice.userDetails);

  const isObjectEmpty = (objectName) => {
    return Object.keys(objectName).length === 0;
  };

  const checkForUpgrade = () => {
    const isCoupon = window.localStorage.getItem("coupon");

    if (isObjectEmpty(isLoggedIn)) {
      return false;
    } else {
      return true;
    }
  };

  const checkUpgradeIsInCart = () => {
    if (props?.details?.upgrade && props?.details?.upgrade.type === "upgrade") {
      const checkAlreadyExist = cart?.filter(
        (item) =>
          item?.product?.package?.id === props?.details?.upgrade?.addon?.id
      );

      if (checkAlreadyExist?.length > 0) {
        return true;
      }
    } else {
      return false;
    }
  };

  useEffect(() => {
    setIsUpgradeAvailable(checkForUpgrade())
  }, []);

  const packageDetails = props?.details;

  const showAdd = true

  return (
    <>
      <div className={`${styles.product} main-container`}>
        <div className={styles.product__left}>
          <div className={styles.product__left__mainContent}>
            <ProductDetailHead
              details={props?.details}
              showCity={props?.showCity}
              cmsMeta={props?.cmsmeta}
              title={props?.title}
              locality={props?.locality}
            />

            {parameter > 0 && (
              <p className={styles.product__parameterCount}>
                Includes {parameter} Parameter{parameter === 1 ? "" : "s"}
              </p>
            )}

            <div className={styles.product__left__mainContent__displayNone}>
              {productDiscount(props?.details) > 0 && (
                <ProductDetailDiscount
                  discount={productDiscount(props?.details)}
                />
              )}

              <div ref={ref} style={{ margin: "0 5%" }}>
                {/* <AddToCartBtn
                  classNameProp={`${styles.product__left__mainContent__displayNone__addToCart}`}
                  beforeAddedBtnText={"Add To Cart"}
                  afterAddedBtnText={"View Cart"}
                  packageDetails={props?.details}
                  actionAfterAdded={"checkout"}
                  filtered={props.filtered}
                /> */}
                {showAdd ? (
                    <AddToCartBtn
                      classNameProp={`${styles.product__left__mainContent__displayNone__addToCart}`}
                      beforeAddedBtnText={"Add To Cart"}
                      afterAddedBtnText={"Go To Cart"}
                      packageDetails={props?.details}
                      actionAfterAdded={"checkout"}
                      filtered={props.filtered}
                      checkUpgradeIsInCart={() => checkUpgradeIsInCart()}
                      deviceType={deviceType}
                      setShow={setShow}
                      suggested={false}
                      setUpgradeDetailDrawer={setUpgradeDetailDrawer}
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
                  {
                  !checkUpgradeIsInCart() &&  
                  packageDetails?.upgrade &&
                  packageDetails?.upgrade.type === "upgrade" &&
                  showAdd ? (
                    <>
                      {deviceType === "mobile" && (
                        <div
                          style={
                            showAdd
                              ? { padding: "5% 0%" }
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
              </div>
            </div>

            <ProductDetailInstructions
              details={props?.details}
              deviceType={props?.deviceType}
              image={props?.image}
              imageAltText={props?.imageAltText}
              specimenInfo={props?.details?.specimen_instructions}
              specimen_more = {props?.details?.specimen_instructions_know_more}
              video = {props.video}
              Og={props.Og}
            />
            
          </div>

          <WhyChooseUs
            heading={"Benefits"}
            headingColor={"#2F3032"}
            borderRadius={15}
            headingAlignment={"left"}
            columnGap={30}
            rowGap={40}
            labCityData={props?.labCityData}
          />

          {/* Included Tests */}
          <AccordionPDP
            title={"Included Tests"}
            subtitle={"Package includes following parameters"}
          >
            {props?.params?.length > 0 &&
              props?.params?.map((data, index) => {
                return <IncludedTests accordionData={data} key={index} />;
              })}
          </AccordionPDP>

          {/* Test Criteria */}
          <AccordionPDP
            title={"Test Criteria"}
            subtitle={"Helps you know your test better"}
          >
            {textCriteria?.length > 0 &&
              textCriteria?.map((data, index) => {
                return <TestCriteria accordionData={data} key={index} />;
              })}
          </AccordionPDP>

          {/* Frequently Asked Questions */}
          <AccordionPDP
            title={"Q&A"}
            subtitle={"Helps you know your test better"}
          >
            {qna?.length > 0 &&
              qna?.map((data, index) => {
                return <Faq accordionData={data} key={index} />;
              })}
          </AccordionPDP>

          {/* SEO Driven Data from backend */}
          {!props?.locality && (
            <ErrorBoundary>
              {externalHTML_content ? (
                <div
                  className={styles.product__left__externalHTML}
                  id="externalHTML_content"
                >
                  <div
                    className={styles.product__left__externalHTML__content}
                    dangerouslySetInnerHTML={{
                      __html: externalHTML_content,
                    }}
                  />
                </div>
              ) : null}
            </ErrorBoundary>
          )}
          {/* Additional Packages */}
          <div className={styles.product__left__additionalPack__mob}>
            {additionalPackages !== undefined &&
            additionalPackages.length > 0 ? (
              <AdditionalPackages
                additionalPackages={additionalPackages}
                details={props?.details}
              />
            ) : null}
          </div>

          <div className={styles.product__left__mob__faq}>
            {faqData.length > 0 && <FaqNew faqData={faqData} />}
          </div>

          {/* Bottom Navigation */}
          {isOutOfView && (
            <BottomNav details={props?.details} filtered={props.filtered} setUpgradeDetailDrawer={setUpgradeDetailDrawer} />
          )}
        </div>

        <div className={styles.product__right}>
          {productDiscount(props?.details) > 0 && (
            <ProductDetailDiscount discount={productDiscount(props?.details)} />
          )}

          <AddToCartBtn
            classNameProp={`${styles.product__left__mainContent__displayNone__addToCart}`}
            beforeAddedBtnText={"Add To Cart"}
            afterAddedBtnText={"View Cart"}
            packageDetails={props?.details}
            actionAfterAdded={"checkout"}
            filtered={props.filtered}
            setUpgradeDetailDrawer={setUpgradeDetailDrawer}
          />
        </div>
      </div>

      <div className={`${styles.product__additionalPack__desk} main-container`}>
        {/* Additional Packages */}
        {additionalPackages !== undefined && additionalPackages.length > 0 ? (
          <AdditionalPackages
            additionalPackages={additionalPackages.slice(0,4)}
            details={props?.details}
          />
        ) : null}
      </div>

      <div className={styles.product__desk__faq}>
        {faqData.length > 0 && <FaqNew faqData={faqData} />}
      </div>

      <BreadCrumbs title={props?.details?.name} />
      <Footer labCityData={props?.labCityData} />
    </>
  );
};

export default ProductDetails;
