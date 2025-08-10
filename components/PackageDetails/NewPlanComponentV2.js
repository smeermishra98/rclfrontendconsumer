import React, { useState, useEffect, useRef } from "react";
import styles from "./productDetails.module.css";
import { useRouter } from "next/router";

import Image from "next/legacy/image";
import PlanDetailAccordion from "./PlanDetailAccordion";
import TestParameter from "./TestParameter";
import QuestionsAnswers from "./QuestionsAnswers";
import { useDispatch, useSelector } from "react-redux";
import BookForm from "./BookForm";
import { Link as LinkScroll } from "react-scroll";
import Footer from "../../components/Footer/index";
import Appointment from "../Apointment/Apointment";
import {
  getRecommendedPackages,
} from "../../src/slice/packageSlice";
import {
  addToCart,
} from "../../src/slice/BookingSlice";
import Faq from "../Faq";
import "react-multi-carousel/lib/styles.css";
import { setCity } from "../../src/slice/citySlice";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { getFilteredCities } from "../../shared/utils";
import * as mobileCitySelectStyles from "../../components/Header/MobileHeaderComponents/MobileCitySelect/MobileCitySelect.module.css";
import { FiChevronLeft } from "react-icons/fi";
import { FaSearch } from "react-icons/fa";
import { AiFillCloseCircle } from "react-icons/ai";
import AddToCart from "../addToCartButton/addToCart";
import PackageCardNew from "../homepage/packagesCarousel/packCardNew/packageCardNew";
import TestimonialsNew from "../homepage/testimonialsNew/testimonialsNew";
import ViewCart from "../viewCartBottomBar/viewCart";
import SpecimenInfo from "./specimenInfos";
import QualityAssure from "../homepage/quality-assure/qualityAssure";
import { useCart } from "../../src/providers/cart";

export const PrefixDomain = `${process.env.BASE_URL}`;

export const Regards = () => {
  return (
    <div className={styles.parentWarDiv}>
      <div className={`${styles.noWar} ${styles.noWar2}`}>
        <Image
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/1d439d3b-60b8-4660-a56c-2fbde90e20fa.svg"
          width={35}
          height={35}
          alt="nowar"
        />
        <span>
          Free E-report will be sent to your registered Email ID and WhatsApp
          number
        </span>
      </div>
    </div>
  );
};

// ReadMore Function
const ReadMore = ({ children }) => {
  const text = children;
  const [isReadMore, setIsReadMore] = useState(true);
  const toggleReadMore = () => {
    setIsReadMore(!isReadMore);
  };
  return (
    <p className={styles.text}>
      {isReadMore ? text.slice(0, 3) : text}
      <span
        onClick={toggleReadMore}
        style={{ fontWeight: "700", cursor: "pointer", userSelect: "none" }}
      >
        {isReadMore ? "...more" : " less"}
      </span>
    </p>
  );
};

const NewPlanComponentV2 = (props) => {
  const cmsmeta = props?.cmsmeta;
  const dispatch = useDispatch();
  const { cart, addPackageToCart } = useCart();
  const router = useRouter();
  const [offset, setOffset] = useState(-180);
  const [intro, setIntro] = useState(true);
  const [param, setParam] = useState(false);
  const [crieteria, setCriteria] = useState(false);
  const [cityBlank, setcityBlank] = useState(false);
  const [QNAactive, seQna] = useState(false);
  const [openCartt, setOpenCartt] = useState(false);
  const [cityModal, setCityModal] = useState(false);
  const [opendrawer, setOpendrawer] = useState(false);
  const [bookingPackId, setBookingPackId] = useState("");
  const [isBookNow, setIsBookNow] = useState(false);
  const [totalParams, setTotalParams] = useState(0);
  const [items, setItems] = useState([]);
  const [offerPrice, setOfferPrice] = useState(
    props.details?.package_city_prices
      ? props.details?.package_city_prices.offer_price
      : props.details?.offer_price
  );
  const [packagePrice, setPackagePrice] = useState(
    props.details?.package_city_prices
      ? props.details?.package_city_prices.package_price
      : props.details?.package_price
  );
  const [navCityLst, setNavCityLst] = useState("");
  const packName = props.details?.lpslug;
  const [cityToSet, setCityToSet] = useState("");
  const { citySelect } = useSelector((state) => state.city);
  const [bookingPackName, setBookingPackName] = useState("");
  const [bookingPackPrice, setBookingPackPrice] = useState("");
  const [isPackage, setIsPackage] = useState(false);
  const [packages, setPackages] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const focusedCityRef = useRef(null);

  const city = citySelect ?? "delhi";
  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
      city: citySelect == undefined ? "" : citySelect,
    };
  }, [citySelect]);

  useEffect(() => {
    let cartItemsId = cart.map((cartItem) => cartItem?.product?.package?.id);
    setItems([...cartItemsId]);
  }, [cart]);

  useEffect(() => {
    let total = 0;
    props?.params?.forEach((item) => {
      total = total + item?.package_details?.length;
    });
    setTotalParams(total);
  }, [props?.params]);

  useEffect(() => {
    let scroll = window.addEventListener("scroll", (e) => onScrolled(e));
    return () => {
      window.removeEventListener("scroll", (e) => onScrolled(e));
    };
  }, []);

  const [windowWidth, setWindowWidth] = useState(480);
  useEffect(() => {
    window && window.screen && window.screen.width;
    if (window && window.screen && window.screen.width < 780) {
      setOffset(-80);
      setWindowWidth(window.screen.width);
      setIsMobile(true);
    } else {
      setOffset(-180);
      setIsMobile(false);
      setWindowWidth(window.screen.width);
    }
  }, []);

  useEffect(() => {
    if (cityToSet != "") {
      localStorage.setItem("city", cityToSet);
      dispatch(setCity(cityToSet));
      setCityModal(false);
    }
  }, [cityToSet]);

  // faq data
  var faqData = [];
  try {
    if (cmsmeta?.faq){
      faqData = cmsmeta?.faq;
    }
    else if (props?.details?.package_city_metainfo?.faq) {
      faqData = JSON.parse(props?.details?.package_city_metainfo?.faq);
    } else if (props?.details?.faq) {
      faqData = JSON.parse(
        props?.details?.faq.replaceAll(/in Delhi/gi, `in ${props?.city}`)
      );
    } else {
      faqData = [];
    }
  } catch (error) {
    faqData = [];
  }

  // testimonial data
  var testimonialData = [];
  try {
    if (props?.details?.testimonials) {
      testimonialData = JSON.parse(props?.details?.testimonials);
    } else {
      testimonialData = [];
    }
  } catch (error) {
    testimonialData = [];
  }

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 3,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  const onScrolled = (e) => {
    let scrollY = window.scrollY;
    let cri_height = 0;
    let params_height = 0;
    let qanss_height = 0;
    let newWarning = 0;
    let introContent = 0;
    let doc = document.getElementById("criteria");
    let doc2 = document.getElementById("parameter");
    let doc3 = document.getElementById("qna");
    let doc5 = document.getElementById("newWarning");
    let doc6 = document.getElementById("packageHeading");
    let doc7 = document.getElementById("wholeIntroId");

    if (doc5) {
      newWarning = doc5.clientHeight;
    }

    if (doc) {
      // criet = doc.getBoundingClientRect().top;
      cri_height = doc.clientHeight;
    }
    if (doc2) {
      // params = doc2.getBoundingClientRect().top;
      params_height = doc2.clientHeight;
    }
    if (doc3) {
      // qanss = doc3.getBoundingClientRect().top;
      qanss_height = doc3.clientHeight;
    }
    if (doc6) {
      // introContent = doc6.clientHeight
    }
    if (doc7) {
      introContent = doc7.clientHeight;
    }

    if (scrollY == 0) {
      setIntro(true);
      setParam(false);
      setCriteria(false);
      seQna(false);
    }

    if (scrollY >= 0 && scrollY < introContent + 50) {
      // intro
      setIntro(true);
      setParam(false);
      setCriteria(false);
      seQna(false);
    } else if (
      scrollY <
        introContent + cri_height + (window.screen.width < 780 ? 60 : 150) &&
      scrollY > introContent + 80
    ) {
      setIntro(false);
      setParam(false);
      setCriteria(true);
      seQna(false);
    } else if (
      scrollY <
        introContent +
          cri_height +
          params_height +
          (window.screen.width < 780 ? 70 : 200) &&
      scrollY >
        introContent + cri_height + (window.screen.width < 780 ? 50 : 150)
    ) {
      setIntro(false);
      setParam(true);
      setCriteria(false);
      seQna(false);
    } else if (
      scrollY >
      introContent +
        cri_height +
        params_height +
        (window.screen.width < 780 ? 80 : 200)
    ) {
      setIntro(false);
      setParam(false);
      setCriteria(false);
      seQna(true);
    }
  };
  var Qna = [];
  try {
    if (cmsmeta?.qna) {
      Qna = cmsmeta?.qna;
    } else if (props?.details?.qna) Qna = JSON.parse(props?.details?.qna);
  } catch (e) {
    Qna = [];
  }

  var textCriteria = [];
  try {
    if (cmsmeta?.text_criteria) {
      textCriteria = cmsmeta?.text_criteria;
    } else if (props?.details?.text_criteria) {
      textCriteria = JSON.parse(props?.details?.text_criteria);
    }
  } catch (e) {
    textCriteria = [];
  }

  const setIntroActive = () => {
    setIntro(true);
    setParam(false);
    setCriteria(false);
    seQna(false);
  };

  const paramsActive = () => {
    setParam(true);
    setIntro(false);
    setCriteria(false);
    seQna(false);
  };

  const setCriteriaActive = () => {
    setCriteria(true);
    setIntro(false);
    setParam(false);
    seQna(false);
  };

  const setQna = () => {
    seQna(true);
    setIntro(false);
    setParam(false);
    setCriteria(false);
  };
  const mapToCart = (id, name, price) => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      token: token,
      body: {
        package: id,
      },
    };
    dispatch(addToCart(data));
    setBookingPackName(name);
    setBookingPackId(id);
    setBookingPackPrice(price);
  };

  // for the drawer
  const [displayCitySelect, setDisplayCitySelect] = useState("Search city");
  const [searchCity, setSearchCity] = useState("");
  const [cityDrawer, setCityDrawer] = useState(false);
  const openCityDrawer = () => setCityDrawer(true);
  const closeCityDrawer = () => setCityDrawer(false);

  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];

  const cityState = useSelector((state) => state.city.citySelect);
  useEffect(() => {
    let city = localStorage.getItem("city");
    if (city) {
      dispatch(setCity(city));
      setSearchCity(city);
    } else {
      // dispatch(setCity("Noida"));
      // setSearchCity("Noida");
    }
  }, []);

  useEffect(() => {
    if (!cityState) {
      setSearchCity("");
      localStorage.removeItem("city");
    } else {
      setSearchCity(cityState);
      localStorage.setItem("city", cityState);
    }
  }, [cityState]);

  const handleCitySelectOnBlur = () => {
    setTimeout(() => {
      setDisplayCitySelect(false);
    }, 250);
  };

  const handleSearchCityChange = (e) => {
    const city = e.target.value.replace(" ", "_");
    setSearchCity(city);
  };

  const handelCityNameClick = (city) => {
    dispatch(setCity(city != "" ? city : ""));
    setDisplayCitySelect(false);
  };

  let productURL = `${PrefixDomain}${router.asPath}`;

  const getTatTime = () => {
    return (
      props?.details?.package_city_prices?.tat_time ?? props?.details?.tat_time
    );
  };

  const [initializePackages, setInitializePackages] = useState(false);

  const packageListObj = useSelector(
    (state) => state.packageSlice.recommendedPackages
  );

  const packageLoading = useSelector(
    (state) => state.packageSlice.recommendedPackagesLoading
  );

  useEffect(() => {
    setPackages([]);
    if (props?.details?.package_or_test === "package") {
      setPackages(props?.details?.related_packages);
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
      setPackages(packageListObj.results);
    }
  }, [packageListObj.results]);

  // --------- GA4 ECOMMERCE EVENT --------------

  const fireViewItemEvent = () => {
    const item = {
      item_id: props?.details?.id,
      item_name: props?.details?.name,
      affiliation: "Redcliffe labs",
      currency: "INR",
      item_brand: "Redcliffe labs",
      item_category: props?.details?.package_or_test,
      price:
        props?.details?.package_city_prices?.offer_price ??
        props?.details?.offer_price,
    };
    gtag("event", "view_item", { items: [item] });
    if (window.Moengage) {
      window.Moengage.track_event("view_item", {
version: "v5", items: [item] });
    }
  };

  useEffect(() => {
    window && window.dataLayer && fireViewItemEvent();
  }, []);

  // --------- END GA4 ECOMMERCE EVENT ---------

  return (
    <>
      <div className={styles.main_plancomponent}>
        <div className={styles.plancomponentContent}>
          <div className={styles.upperSection}>
            <div className={styles.leftside_section}>
              <ul id="selectNavId" className={styles.selectNav}>
                <div className={`${styles.navlist} ${styles.navlist2}`}>
                  <li
                    className={
                      intro
                        ? `${styles.navListItem} ${styles.currentSelected}`
                        : styles.navListItem
                    }
                  >
                    <LinkScroll
                      onClick={setIntroActive}
                      to="wholeIntroId"
                      offset={offset}
                      smooth={true}
                      duration={0}
                    >
                      Introduction
                    </LinkScroll>
                  </li>
                  {textCriteria.length > 0 ? (
                    <li
                      className={
                        crieteria
                          ? `${styles.navListItem} ${styles.currentSelected}`
                          : `${styles.navListItem}`
                      }
                    >
                      <LinkScroll
                        onClick={setCriteriaActive}
                        to="criteria"
                        offset={offset}
                        smooth={true}
                        duration={0}
                      >
                        Test Criteria
                      </LinkScroll>
                    </li>
                  ) : null}

                  {props?.params &&
                  props?.params?.length &&
                  props?.params?.length >= 1 ? (
                    <li
                      className={
                        param
                          ? `${styles.navListItem} ${styles.currentSelected}`
                          : styles.navListItem
                      }
                    >
                      <LinkScroll
                        onClick={paramsActive}
                        to="parameter"
                        offset={offset}
                        smooth={true}
                        duration={0}
                      >
                        Test Parameters
                      </LinkScroll>
                    </li>
                  ) : null}

                  {Qna.length > 0 ? (
                    <li
                      className={
                        QNAactive
                          ? `${styles.navListItem} ${styles.currentSelected}`
                          : `${styles.navListItem}`
                      }
                    >
                      <LinkScroll
                        onClick={setQna}
                        to="qna"
                        offset={offset}
                        smooth={true}
                        duration={0}
                      >
                        Q&A
                      </LinkScroll>
                    </li>
                  ) : null}
                </div>
              </ul>

              <div style={styles.introduction} id="wholeIntroId">
                <div className={styles.lowerChildHeading}>
                  <h1>
                    {`${props?.details?.name}${
                      props?.city && !props.cityRemove
                        ? " in " + props.city
                        : ""
                    }`}{" "}
                  </h1>
                  {windowWidth < 780 ? (
                    <a
                      href={`whatsapp://send?text=${productURL}`}
                      data-action="share/whatsapp/share"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <div className={styles.waIcon}>
                        <span className={styles.waIcon__Text}>Share</span>
                        <div className={styles.waIconDiv}>
                          <Image
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/781cd972-aacb-451d-bf2b-caa8ad2b36c9.svg"
                            alt="Whatsapp"
                            width="24"
                            height="24"
                          />
                        </div>
                      </div>
                    </a>
                  ) : null}
                </div>

                <div className={styles.cardInfo_mainHeading_incl_para_div}>
                  <p className={styles.cardInfo_mainHeading_incl_para}>
                    Includes:
                    <span className={styles.cardInfo_mainHeading_incl}>
                      {" "}
                      {props?.details?.parameter > 1
                        ? `${props?.details?.parameter} tests`
                        : `${props?.details?.parameter} test`}
                    </span>
                  </p>
                </div>

                <div className={styles.lowerChild} id="packageHeading">
                  <p className={styles.packageDes}>
                    {props?.details?.details ? props.details.details : props?.details?.description}
                  </p>
                </div>

                {/* Also Known As ------------------- */}
                {props?.details?.also_known_as ? (
                  <div className={styles.alsoKnownAs} id="alsoKnownAs_Id">
                    <p className={styles.cardInfo_heading_alsoKnownAs}>
                      Also known as :
                    </p>
                    <p className={styles.cardInfo_heading_alsoKnownAs_details}>
                      {props.details?.also_known_as
                        ? props.details?.also_known_as
                        : null}
                    </p>
                  </div>
                ) : null}

                {/* USP Cards -------------------- */}
                <div className={`${styles.packDetailsUSP}`}>
                  <div className={styles.uspCard} id="pdp_fasting">
                    <div className={styles.uspCardImg_user}>
                      <Image
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2982fd31-fd3c-42cc-9265-6a2484905807.png"
                        alt="Fasting Information"
                        width="15"
                        height="18"
                        layout="responsive"
                      />
                    </div>
                    <p className={styles.packageDetailsParamCount}>
                      Fasting{" "}
                      <span>
                        {props?.details?.fasting_time
                          ? props?.details?.fasting_time
                          : "Not Required"}
                      </span>
                    </p>
                  </div>
                  {getTatTime() && (
                    <div className={styles.uspCard} id="pdp_getReport">
                      <div className={styles.uspCardImg_report}>
                        <Image
                          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a4020401-4203-417f-b474-e854bfbe5eb4.png"
                          alt="Reports Information"
                          width="20"
                          height="17"
                          layout="responsive"
                        />
                      </div>
                      <p
                        className={styles.packageDetailsParamCount}
                        style={{
                          textTransform: "capitalize",
                        }}
                      >
                        Get Reports {getTatTime().match(/[0-9]/) ? " in " : " "}
                        <span>{getTatTime()}</span>
                      </p>
                    </div>
                  )}
                  {props?.details?.home_collection ? (
                    <div className={styles.uspCard} id="pdp_homeCollection">
                      <div className={styles.uspCardImg_collection}>
                        <Image
                          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/93d6386c-6e77-4fa9-90b8-a205499fc936.png"
                          alt="Home Collection Information"
                          width="26"
                          height="17"
                          layout="responsive"
                        />
                      </div>
                      <p className={styles.packageDetailsParamCount}>
                        Home Collection <span>Available</span>
                      </p>
                    </div>
                  ) : null}
                  {props?.details?.recommended_age &&
                  props?.details?.recommended_age !== "" ? (
                    <div className={styles.uspCard} id="pdp_age">
                      <div className={styles.uspCardImg_age}>
                        <Image
                          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/3742aed4-8b04-423f-8c93-561e4340f960.png"
                          alt="Age Group Information."
                          width="15"
                          height="18"
                          layout="responsive"
                        />
                      </div>
                      <p className={styles.packageDetailsParamCount}>
                        Age Group{" "}
                        <span>{props?.details?.recommended_age}</span>
                      </p>
                    </div>
                  ) : null}
                </div>

                {/* Sample Information/Instructions */}
                {props.details?.specimen_instructions ? (
                  <SpecimenInfo props={props.details} />
                ) : null}

                {/* Quality Assure */}
                <div className={styles.packDetails__brandStamp}>
                  <QualityAssure />
                </div>
              </div>

              {props.image && (
                <div
                  style={{
                    padding:
                      props.deviceType === "m" ? "0 20px 20px" : "0 24px 0 0",
                  }}
                >
                  <Image
                    src={props.image}
                    alt={props.imageAltText}
                    height={props.deviceType === "m" ? 570 : 268}
                    width={props.deviceType === "m" ? 480 : 768}
                    style={{
                      borderRadius: "10px",
                    }}
                    priority
                  />
                </div>
              )}

              {/**ACCORDION TEST */}
              <div
                className={`${styles.scrollSticky} ${styles.accordionsContainer}`}
                id="middleContainer"
              >
                {textCriteria?.length > 0 ? (
                  <div
                    className={`${styles.accordionDiv_pacakgeDetail} ${styles.accordionDiv_pacakgeDetail2}`}
                    id="criteria"
                  >
                    <h2
                      className={`${styles.subHeading_planDetail} ${styles.subHeading_planDetail2}`}
                    >
                      Test Criteria
                    </h2>
                    <p className={styles.accordionSubHeading}>
                      Helps you know your test better
                    </p>

                    <div className={styles.acc_div}>
                      {textCriteria?.map((allData, index) => {
                        return (
                          <PlanDetailAccordion
                            // foundException={foundException}
                            key={index}
                            data={allData}
                          />
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {/** TEST PARAMETERS ACCORDION  */}
                {props?.params?.length >= 1 && (
                  <div
                    className={`${styles.accordionDiv_pacakgeDetail} ${styles.accordionDiv_pacakgeDetail2}`}
                    id="parameter"
                  >
                    <h2
                      className={`${styles.subHeading_planDetail} ${styles.subHeading_planDetail2}`}
                    >
                      Test Parameters
                    </h2>
                    <p className={styles.accordionSubHeading}>
                      Helps you know your test better
                    </p>
                    <div className={styles.acc_div}>
                      {props?.params &&
                        props?.params?.map((allData, index) => {
                          return <TestParameter key={index} data={allData} />;
                        })}
                    </div>
                  </div>
                )}

                {Qna?.length > 0 && (
                  <div className={`${styles.lowerSection}`} id="qna">
                    <div className={styles.testQuestionAnswers}>
                      <h2
                        className={`${styles.subHeading_planDetail} ${styles.subHeading_planDetail2}`}
                      >
                        Q&A
                      </h2>
                      <div className={styles.testQuestionAnswers_row}>
                        <div className={styles.acc_div}>
                          {Qna?.length != 0 &&
                            Qna?.map((values, index) => {
                              return (
                                <QuestionsAnswers key={index} data={values} />
                              );
                            })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="rightside_section w_50" id="rightside_productForm">
              <BookForm
                items={items}
                details={props?.details}
                setItemInCart={setItems}
              />
            </div>
          </div>
        </div>

        <div style={{ display: "block" }} id="pdp-bottom-container">
          {packages !== undefined && packages.length > 0 ? (
            <section className={`${styles.popularPackages_sec}`}>
              <div className={`hpContainer hpContainerMob`}>
                <div className={styles.popularPackages_head}>
                  <div className={styles.popularPackages_headLeft}>
                    <h2
                      className={`${styles.popularPackages_heading} hpHeading`}
                    >
                      Recommended Packages
                    </h2>
                    <p className={styles.popularPackages_subHeading}>
                      These packages also contain other important parameters.
                    </p>
                  </div>
                </div>
                <div className={styles.popularPackages_body}>
                  <div
                    id="slider"
                    className={styles.popularPackages_MainCarousel}
                  >
                    {packages.length
                      ? packages
                          .filter(
                            (pack, index) => pack?.id !== props.details.id
                          )
                          .map((pack, index) => {
                            if (index < 4) {
                              return (
                                <PackageCardNew
                                  key={pack.id + " " + index}
                                  packDetails={pack}
                                  isInCart={cart.find(
                                    (packIncart) =>
                                      packIncart?.product?.package?.id ===
                                      pack?.id
                                  )}
                                />
                              );
                            }
                          })
                      : null}
                  </div>
                </div>
              </div>
            </section>
          ) : null}

          {/* Testimonials */}
          <TestimonialsNew testimonialData={testimonialData} />

          <Appointment
            img={
              "https://staticcdn.redcliffelabs.com/media/gallary-file/None/8d4c46c3-5f26-4026-aeba-c76f850582ba.svg"
            }
            details={props.details}
            cityRemove={props.cityRemove}
          />

          {props.details?.package_city_metainfo !== null &&
          props.details?.package_city_metainfo !== "" ? (
            <div className="externalHTML_wrapper" id="externalHTML_content">
              <div
                className="readMoreDiv "
                dangerouslySetInnerHTML={{
                  __html: props.details?.package_city_metainfo?.content,
                }}
              />
            </div>
          ) : cmsmeta?.seo_content1 ? (
            <div className="externalHTML_wrapper" id="externalHTML_content">
              <div
                className="readMoreDiv "
                dangerouslySetInnerHTML={{ __html: cmsmeta?.seo_content1 }}
              />
            </div>
          ) : (
            <div className="externalHTML_wrapper" id="externalHTML_content">
              <div
                className="readMoreDiv "
                dangerouslySetInnerHTML={{ __html: props.details.content }}
              />
            </div>
          )}

         {faqData.length > 0 && <Faq faqData={faqData} />}

          {/* <GoogleReviews props={testimonialData} /> */}
          {/* <FeaturedOn /> */}
        </div>
      </div>

      {/* <PopularTests /> */}
      <Footer />
      <div className={styles.floatingBooking}>
        <div className={styles.borderbook}>
          <div
            className={styles.price}
            style={{
              flexDirection: "column-reverse",
              alignItems: "flex-start",
            }}
          >
            <span
              style={{
                textDecoration: "line-through",
                color: "gray",
                fontSize: "1.3rem",
              }}
            >
              Rs.
              {props.details?.package_city_prices
                ? props.details?.package_city_prices.package_price
                : props.details?.package_price}
              /-
            </span>
            <span className={styles.PriceColor}>
              Rs.{" "}
              {props.details?.package_city_prices
                ? props.details?.package_city_prices.offer_price
                : props.details?.offer_price}
              /-
            </span>
          </div>

          <div className={styles.priceBar_right}>
            <div className={styles.discount}>
              <span>
                {Math.floor(((packagePrice - offerPrice) / packagePrice) * 100)}
                %
              </span>
              OFF
            </div>
            <div className={styles.addToCart_div}>
              <AddToCart
                packDetails={props?.details}
                isInCart={cart.find(
                  (packIncart) =>
                    packIncart?.product?.package?.id === props?.details.id
                )}
              />

              <SwipeableDrawer
                className="citySliderMobile"
                overlayClassName="couponSliderOverlay"
                anchor="bottom"
                open={cityDrawer}
                onClose={() => setCityDrawer(false)}
              >
                <div className={mobileCitySelectStyles.selCityContainer}>
                  <div className={mobileCitySelectStyles.head_container}>
                    <div className={mobileCitySelectStyles.header_city}>
                      <FiChevronLeft
                        onClick={() => closeCityDrawer()}
                        style={{ cursor: "pointer", fontSize: "2.5rem" }}
                      />
                      <span onClick={closeCityDrawer}>SELECT CITY</span>
                    </div>
                  </div>

                  {cityState ? (
                    <>
                      <div className={mobileCitySelectStyles.current_city_div}>
                        <span>{cityState.replace("_", " ")}</span>
                        <AiFillCloseCircle
                          onClick={() => {
                            localStorage.removeItem("city");
                            dispatch(setCity(""));
                          }}
                        />
                      </div>
                    </>
                  ) : null}

                  <div className={mobileCitySelectStyles.searchDivCity}>
                    <FaSearch style={{ color: "#E5184E", width: "5rem" }} />
                    <input
                      type="text"
                      className={mobileCitySelectStyles.inputSearchCity}
                      placeholder="Search City here"
                      value={searchCity.replace("_", " ")}
                      onChange={(e) => handleSearchCityChange(e)}
                      autoComplete="off"
                      style={{ cursor: "none" }}
                    />
                    {searchCity ? (
                      <AiFillCloseCircle
                        onClick={() => {
                          setSearchCity("");
                          localStorage.removeItem("city");
                          dispatch(setCity(""));
                        }}
                        style={{ width: "5rem", cursor: "pointer" }}
                      />
                    ) : null}
                  </div>

                  <div className={mobileCitySelectStyles.cityListDiv}>
                    {getFilteredCities(searchCity, cities).length !== 0 ? (
                      getFilteredCities(searchCity, cities).map(
                        (filteredCity, index) => {
                          return (
                            <>
                              <div
                                className={mobileCitySelectStyles.cityBorder}
                              >
                                <span
                                  onClick={() => {
                                    handelCityNameClick(filteredCity);
                                    closeCityDrawer();
                                  }}
                                  key={index}
                                  className={mobileCitySelectStyles.citysss}
                                >
                                  {filteredCity.replaceAll("_", " ")}
                                </span>
                              </div>
                            </>
                          );
                        }
                      )
                    ) : (
                      <div>
                        <span className={mobileCitySelectStyles.noCitysss}>
                          No city found
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </SwipeableDrawer>
            </div>
          </div>
        </div>
      </div>
      {/* <CartRedirect /> */}
      <div className={styles.viewCartWrapper}>
        <ViewCart />
      </div>
    </>
  );
};

export default NewPlanComponentV2;
