import React, { useState, useEffect, useRef } from "react";
import styles from "./packageDetails.module.css";
import { useRouter } from "next/router";
import Link from "next/link";

import Image from "next/legacy/image";
import testTube from "./assets/testTubes.webp";
import { AiFillInfoCircle } from "react-icons/ai";
import PlanDetailAccordion from "./PlanDetailAccordion";
// import BookingSlide from "../../components/BookingSlide";
import TestParameter from "./TestParameter";
import { useDispatch, useSelector } from "react-redux";
import BookForm from "./BookForm";
import { Link as LinkScroll } from "react-scroll";
import FeaturedOn from "../../components/FeaturedOn";
import Footer from "../../components/Footer/index";
import Apointment from "../Apointment/Apointment";
import PopularTests from "../PopularTests/PopularTests";
import CityCard from "../../components/CityCard";
import Card from "../healthpackages/Card";
import GoogleReviews from "../GoogleReviews";
import { getTestimonials } from "../../src/slice/HomePageSlice";
import { getpackageHtmData} from "../../src/slice/packageSlice";
import {
  addToCart,
  getCityData,
  SingleAddtocart,
} from "../../src/slice/BookingSlice";
import Faq from "../Faq";
import Modal from "react-responsive-modal";
import { setloginSliderstate } from "../../src/slice/LoginPageSlice";
import Carousel from "react-multi-carousel";
import { getFamilyCartData } from "../../src/slice/CartPageSlice";
import * as styles1 from "../../components/BestHealthPacks/BestHealthPacks.module.css";
import { setCity } from "../../src/slice/citySlice";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { getFilteredCities } from "../../shared/utils";
import * as mobileCitySelectStyles from "../../components/Header/MobileHeaderComponents/MobileCitySelect/MobileCitySelect.module.css";
import { FiChevronLeft } from "react-icons/fi";
import { FaSearch } from "react-icons/fa";
import { getCityList } from "../../src/slice/citySlice";
import { AiFillCloseCircle } from "react-icons/ai";
import { useCart } from "../../src/providers/cart";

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

const NewPlanComponent = (props) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const {cart, addPackageToCart} = useCart()
  const [offset, setOffset] = useState(-180);
  const [intro, setIntro] = useState(true);
  const [param, setparam] = useState(false);
  const [crieteria, setCrieteria] = useState(false);
  const [cityBlank, setcityBlank] = useState(false);
  const [QNAactive, seQna] = useState(false);
  const [openCartt, setOpenCartt] = useState(false);
  const [cityModal, setCityModal] = useState(false);
  const [opendrawer, setOpendrawer] = useState(false);
  const [bookingPackId, setBookingPackId] = useState("");
  const [isBookNow, setIsBookNow] = useState(false);
  const [totalParams, setTotalParams] = useState(0);
  const [foundException, setFoundException] = useState(false);
  const [items, setItems] = useState([]);
  const [offerPrice, setOfferPrice] = useState(
    props.details.package_city_prices
      ? props.details.package_city_prices.offer_price
      : props.details.offer_price
  );
  const [packagePrice, setPackagePrice] = useState(
    props.details.package_city_prices
      ? props.details.package_city_prices.package_price
      : props.details.package_price
  );
  const [navCityLst, setNavCityLst] = useState("");
  const packName = props.details.lpslug;
  const [cityToSet, setCityToSet] = useState("");
  const { citySelect } = useSelector((state) => state.city);
  const [bookingPackName, setBookingPackName] = useState("");
  const [bookingPackPrice, setBookingPackPrice] = useState("");

  const focusedCityRef = useRef(null);

  const city = citySelect ?? "delhi";
  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
      city: citySelect == undefined ? "" : citySelect,
    };

    // dispatch(getCityData());
    // if (user?.token) {
    //   dispatch(getFamilyCartData(data));
    // }
  }, [citySelect]);
  useEffect(() => {
    dispatch(getTestimonials());
    // dispatch(getpackageHtmData(packName));
    const ExceptionPackageList = [
      "essential-full-body-checkup-ecg",
      "advance-full-body-checkup-heart-health",
      "healthy-heart-package-ecg",
      "ecg-test",
    ];
    if (ExceptionPackageList.includes(props?.details?.slug)) {
      setFoundException(true);
    }
  }, []);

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

  const testimonialData = useSelector(
    (state) => state.homepageSlice.testimonials
  );

  useEffect(() => {
    // let scroll = window.addEventListener("scroll", (e) => onScrolled(e));
    let scroll = window.addEventListener("scroll", (e) => onScrolled(e));
    return () => {
      window.removeEventListener("scroll", (e) => onScrolled(e));
    };
  }, []);

  useEffect(() => {
    window && window.screen && window.screen.width;
    if (window && window.screen && window.screen.width < 780) {
      setOffset(-140);
    } else {
      setOffset(-180);
    }
  }, []);
  useEffect(() => {
    if (cityToSet != "") {
      localStorage.setItem("city", cityToSet);
      dispatch(setCity(cityToSet));
      setCityModal(false);
    }
  }, [cityToSet]);

 // { }

 var faqData = [];

 try {
   if (props?.details?.package_city_metainfo?.faq) {
     faqData = JSON.parse(props?.details?.package_city_metainfo?.faq);
   }
   else if (props?.details?.faq) {      
      faqData = JSON.parse(props?.details?.faq.replaceAll(/in Delhi/ig, `in ${props?.city}`));
       } 
   else {
      faqData = []
   }
 } catch (error) {
   faqData = []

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

    // if (Math.ceil(scrollY) < 196) {

    //   setStickyHead(true);
    // } else if (Math.ceil(scrollY) > 196) {

    //   setStickyHead(false);
    // }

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
      setparam(false);
      setCrieteria(false);
      seQna(false);
    }

    // console.warn("scrollY", Math.ceil(scrollY), "introContent", introContent, "cri_height", cri_height, "params_height", params_height);

    if (scrollY >= 0 && scrollY < introContent + 50) {
      // intro
      setIntro(true);
      setparam(false);
      setCrieteria(false);
      seQna(false);
    } else if (
      scrollY > introContent + 50 &&
      scrollY < introContent + cri_height + cri_height - 300
    ) {
      setIntro(false);
      setparam(false);
      setCrieteria(true);
      seQna(false);
    } else if (
      scrollY > introContent + cri_height + cri_height - 300 &&
      scrollY < introContent + cri_height + cri_height + params_height - 100
    ) {
      setIntro(false);
      setparam(true);
      setCrieteria(false);
      seQna(false);
    } else {
      setIntro(false);
      setparam(false);
      setCrieteria(false);
      seQna(true);
    }

    // if (scrollY >= introContent) {
    //   let newIntroHeight = newWarning + introContent;
    //   if (Math.ceil(scrollY) + newIntroHeight + cri_height + 226) {
    //     setIntro(false);
    //     setparam(false);
    //     setCrieteria(true);

    //     seQna(false);
    //   } else if (
    //     Math.ceil(scrollY) > cri_height + newIntroHeight + 120 &&
    //     Math.ceil(scrollY) < cri_height + newIntroHeight + params_height + 120
    //   ) {
    //     setIntro(false);
    //     setparam(true);
    //     setCrieteria(false);
    //     seQna(false);
    //   } else if (
    //     Math.ceil(scrollY) >
    //       cri_height + newIntroHeight + params_height + 120 &&
    //     Math.ceil(scrollY) <
    //       cri_height + newIntroHeight + params_height + qanss_height + 120
    //   ) {
    //     setIntro(false);
    //     setparam(false);
    //     setCrieteria(false);
    //     seQna(true);
    //   } else if (scrollY < newIntroHeight + cri_height) {
    //     setIntro(true);
    //     setparam(false);
    //     setCrieteria(false);
    //     seQna(false);
    //   }
    // }
  };

  try {
    var Qna = JSON.parse(props?.details?.qna);
  } catch (e) {
    Qna = [];
  }

  try {
    var textCriteria = JSON.parse(props?.details?.text_criteria);
  } catch (e) {
    textCriteria = [];
  }

  const setIntroActive = () => {
    setIntro(true);
    setparam(false);
    setCrieteria(false);
    seQna(false);
  };

  const paramsActive = () => {
    setparam(true);
    setIntro(false);
    setCrieteria(false);
    seQna(false);
  };

  const setCrieteriaActive = () => {
    setCrieteria(true);
    setIntro(false);
    setparam(false);
    seQna(false);
  };

  const setQna = () => {
    seQna(true);
    setIntro(false);
    setparam(false);
    setCrieteria(false);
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


    // !cities?.length && dispatch(getCityList());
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

    // localStorage.setItem("city", city);
    // setSearchCity(city);
    dispatch(setCity(city != "" ? city : ""));
    setDisplayCitySelect(false);
    // document.getElementById("mobile-header-city-input").blur();
  };
  const handelBtnClick = (card) => {
    if (items.includes(props?.details?.id)) {
      router.push("/checkout");
    } 
    else {
      addPackageToCart(card);

      // const userDetails = JSON.parse(localStorage.getItem("user"));
      // const token = userDetails && userDetails?.token;
      // window.Moengage?.track_event("add_to_cart", {
      // version: "v5",
      //   item_id: card?.id,
      //   item_name: card?.name,
      //   affiliation: "Redcliffe labs",
      //   currency: "INR",
      //   item_brand: "Redcliffe labs",
      //   item_category: card?.package_or_test,
      //   price: card?.package_city_prices?.offer_price ?? card?.offer_price,
      // });
      // if (token) {
      //   const Cart_Body_data = {
      //     token: token,
      //     body: {
      //       package: card?.id,
      //     },
      //   };

      //   dispatch(SingleAddtocart(Cart_Body_data));
      // }

      // if (localCart.length === 0) {
      //   const body = {
      //     id: card?.id,
      //     package: card,
      //   };
      //   dispatch(setCart([body]));
      //   // localstorage.setItem("localCart", JSON.stringify([body]));
      //   setItems([body?.id]);
      //   // setTimeout(()=>{
      //   //   router.push("/checkout")
      //   // },500)
      // } else {
      //   const filterArray = localCart.filter((values) => {
      //     return values?.id !== card.id;
      //   });
      //   const body = {
      //     id: card?.id,
      //     package: card,
      //   };
      //   const finalCartArray = [...filterArray, body];
      //   let newArray = [];

      //   finalCartArray.map((item) => {
      //     newArray.push(item?.id);
      //     setItems(newArray);
      //   });

      //   dispatch(setCart(finalCartArray));
      //   // localstorage.setItem("localCart", JSON.stringify(finalCartArray));

      //   //const localHostcart = JSON.parse(localStorage.getItem("localCart"));


      // }
    }
  };
  return (
    <>
      <a href="tel:+91 8988988787">
        <img
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/1ed74153-2abf-4b4e-ba20-d27315152241.svg"
          alt="Call US Icon"
          className="pinkFeedbackNew1"
        />
      </a>
      <div className={styles.main_plancomponent}>
        <div className={styles.plancomponentContent}>
          <div className={styles.upperSection}>
            <div className={styles.leftside_section}>
              <div className={styles.reverseView}>
                {/* <h1 className={`${styles.headingPink} ${styles.headingBlack}`}>
                  {props?.details?.name} {props?.city ? `in ${props.city}` : ""}
                </h1> */}
                {/* <p>
                  Include:
                  <span className={styles.cardInfo_mainHeading}>
                    {" "}
                    {props?.details?.parameter > 1
                      ? `${props?.details?.parameter} tests`  
                      : `${props?.details?.parameter} test`}
                  </span>
                </p> */}
                {props?.params?.map((item, index) => {
                  return (
                    <span key={index}>
                      {/* {item?.name},({item?.package_details?.length}){" "} */}
                    </span>
                  );
                })}
              </div>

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
                      to="packageHeading"
                      offset={offset}
                      smooth={true}
                      duration={0}
                    >
                      Introduction
                    </LinkScroll>
                  </li>

                  <li
                    className={
                      crieteria
                        ? `${styles.navListItem} ${styles.currentSelected}`
                        : `${styles.navListItem}`
                    }
                  >
                    {props?.details?.text_criteria &&
                      !foundException &&
                      props?.details?.text_criteria !== "" ? (
                      <LinkScroll
                        onClick={setCrieteriaActive}
                        to="criteria"
                        offset={offset}
                        smooth={true}
                        duration={0}
                      >
                        Test Criteria
                      </LinkScroll>
                    ) : null}
                  </li>

                  <li
                    className={
                      param
                        ? `${styles.navListItem} ${styles.currentSelected}`
                        : styles.navListItem
                    }
                  >
                    {props?.params &&
                      props?.params?.length &&
                      props?.params?.length >= 1 ? (
                      <LinkScroll
                        onClick={paramsActive}
                        to="parameter"
                        offset={offset}
                        smooth={true}
                        duration={0}
                      >
                        Test Parameters
                      </LinkScroll>
                    ) : null}
                  </li>

                  <li
                    className={
                      QNAactive
                        ? `${styles.navListItem} ${styles.currentSelected}`
                        : `${styles.navListItem}`
                    }
                  >
                    {props.details.qna && props.details.qna !== 0 ? (
                      <LinkScroll
                        onClick={setQna}
                        to="qna"
                        offset={offset}
                        smooth={true}
                        duration={0}
                      >
                        Q&A
                      </LinkScroll>
                    ) : null}
                  </li>
                </div>
              </ul>

              <div style={styles.introduction} id="wholeIntroId">
                <div className={styles.lowerChildHeading}>
                  <h1>{`${props?.details?.name}${props?.city ? " in " + props.city : ""}`}</h1>
                </div>

                {/* { props?.details?.package_alias?.length > 0 ?
                (
                 <>
                 <div>
                  <p className={styles.cardInfo_heading_alsoKnownAs}>
                    Also known as :<br />
                      <span className={styles.cardInfo_heading_alsoKnownAs_details}>
                      { props.details.package_alias.map((item,index) =>{
                          return(
                              item + (index < (props.details.package_alias.length - 1) ? ", " : "")
                          );
                        })
                       }   
                       </span>       
                    
                  </p><br />
                </div><br />
                
                 </>): null
                 } */}

                <div>
                  <p className={styles.cardInfo_mainHeading_incl_para}>
                    Includes :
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
                  <div
                    className={`${styles.Newinfo_card} ${styles.newinfo_card2}`}
                  >
                    {props?.details?.home_collection ? (
                      <div className={styles.infocards_container}>
                        <div
                          className={`${styles.infocards} ${styles.infocards2}`}
                        >
                          <div className={styles.card_infoIMG}>
                            <Image
                              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/34773f32-527d-4891-94fc-b031ca258244.svg"
                              width={100}
                              height={100}
                              alt="banenr"
                            />
                          </div>
                          <div className={styles.Newinfo_cardContent}>
                            <span
                              className={`${styles.cardInfo_mainHeading} ${styles.cardInfo_mainHeading2}`}
                            >
                              Home Collection
                            </span>
                            <span
                              className={`${styles.cardInfo_redHeading} ${styles.cardInfo_redHeading2}`}
                            >
                              Available
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {props?.details?.tat_time &&
                      props?.details?.tat_time !== "" ? (
                      <div
                        className={`${styles.infocards} ${styles.infocards2}`}
                      >
                        <div className={styles.card_infoIMG}>
                          <Image
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/fe5557c5-70fd-4091-8022-f28ea7c46e1d.svg"
                            width={100}
                            height={100}
                            alt="banner"
                          />
                        </div>
                        <div className={styles.Newinfo_cardContent}>
                          <span
                            className={`${styles.cardInfo_mainHeading} ${styles.cardInfo_mainHeading2}`}
                          >
                            Get Reports Within
                          </span>
                          <span
                            className={`${styles.cardInfo_redHeading} ${styles.cardInfo_redHeading2}`}
                          >
                            {/* {} */}
                            {props?.details?.package_city_prices?.tat_time ? props?.details?.package_city_prices.tat_time : props?.details?.tat_time}
                          </span>
                        </div>
                      </div>
                    ) : null}

                    {props?.details?.recommended_age &&
                      props?.details?.recommended_age !== "" ? (
                      <div
                        className={`${styles.infocards} ${styles.infocards2}`}
                      >
                        <div className={styles.card_infoIMG}>
                          <Image
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/99952716-b007-4d8f-a81e-ffbd5d01d3e3.svg"
                            width={100}
                            height={100}
                            alt="banner"
                          />
                        </div>
                        <div className={styles.Newinfo_cardContent}>
                          <span
                            className={`${styles.cardInfo_mainHeading} ${styles.cardInfo_mainHeading2}`}
                          >
                            Age Group
                          </span>
                          <span
                            className={`${styles.cardInfo_redHeading} ${styles.cardInfo_redHeading2}`}
                          >
                            {props?.details?.recommended_age}
                          </span>
                        </div>
                      </div>
                    ) : null}

                    {props?.details?.specimen_instructions &&
                      props?.details?.specimen_instructions !== "" ? (
                      <div
                        className={`${styles.infocards} ${styles.infocards2}`}
                      >
                        <div className={styles.card_infoIMG}>
                          <Image
                            alt="banner"
                            src={testTube}
                            width={100}
                            height={100}
                          />
                        </div>
                        <div className={styles.Newinfo_cardContent}>
                          <span className={styles.cardInfo_mainHeading}>
                            Sample Information
                          </span>
                          <span
                            className={`${styles.cardInfo_redHeading} ${styles.cardInfo_redHeading2}`}
                          >
                            {props?.details?.specimen_instructions}
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/** WARNING AND NO WARNING DIV */}
                {props?.details?.fasting_time &&
                  props?.details?.fasting_time !== "" ? (
                  <div className={styles.parentWarDiv} id="newWarning">
                    <div className={`${styles.warning} ${styles.warning2}`}>
                      <AiFillInfoCircle />

                      <span>{props?.details?.fasting_time}</span>
                    </div>
                  </div>
                ) : null}

                <Regards />
              </div>

              {/**ACCORDION TEST */}
              <div className={styles.scrollSticky}>
                {props?.details?.text_criteria && textCriteria.length !== 0 ? (
                  <div
                    className={`${styles.accordionDiv_pacakgeDetail} ${styles.accordionDiv_pacakgeDetail2}`}
                    id="criteria"
                  >
                    {foundException ? null : (
                      <h2
                        className={`${styles.subHeading_planDetail} ${styles.subHeading_planDetail2}`}
                      >
                        Test Criteria
                      </h2>
                    )}
                    {textCriteria?.map((allData, index) => {
                      return (
                        <PlanDetailAccordion
                          foundException={foundException}
                          key={index}
                          data={allData}
                        />
                      );
                    })}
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

                    {props?.params &&
                      props?.params?.map((allData, index) => {
                        return <TestParameter key={index} data={allData} />;
                      })}
                  </div>
                )}

                {Qna?.length > 0 && (
                  <div className={styles.lowerSection} id="qna">
                    <div className={styles.testQuestionAnswers}>
                      <h2
                        className={`${styles.subHeading_planDetail} ${styles.subHeading_planDetail2}`}
                      >
                        Questions & Answers
                      </h2>
                      <div className={styles.testQuestionAnswers_row}>
                        {Qna?.length != 0 &&
                          Qna?.map((values, index) => {
                            return (
                              <div
                                className={styles.question_content}
                                key={index}
                              >
                                <span className={styles.cardInfo_mainHeading}>
                                  {values?.question}
                                </span>

                                <p>{values?.answer}</p>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="rightside_section w_50">
              <BookForm
                items={items}
                details={props?.details}
                setItemInCart={setItems}
              />
            </div>
          </div>
        </div>

        {props?.details?.related_packages?.length > 0 ? (
          <div className={styles.parentDiv}>
            <div className={styles.recomendedPackDiv}>
              <div className={styles.topRecomended}>
                <h2>Recommended For You</h2>
                <p
                  className="normal_text cur_pointer text_blue"
                  onClick={() => router.push(`/${city}/package`)}
                // href="/health-checkup-packages"
                >
                  View All
                </p>
              </div>
              <Carousel
                swipeable={true}
                draggable={false}
                showDots={false}
                responsive={responsive}
                ssr={true} // means to render carousel on server-side.
                infinite={true}
                autoPlay={false}
                autoPlaySpeed={4500}
                transitionDuration={300}
                showThumbs={true}
              >
                {props?.details?.related_packages?.map((data, index) => {
                  const cardData = {
                    id: data.id,
                    name: data.name,
                    package_price: data.package_price,
                    offer_price: data.offer_price,
                    parameter: data.parameter,
                    discount: data.discount,
                    parameter: data.parameter,
                    package_or_tests: "package",
                    slug: data.slug,
                    ...data,
                  };
                  return (
                    <CityCard
                      package_or_tests="package"
                      data={data}
                      key={cardData.id}
                    />
                  );
                })}
              </Carousel>
            </div>
          </div>
        ) : null}

        <Apointment
          img={
            "https://staticcdn.redcliffelabs.com/media/gallary-file/None/8d4c46c3-5f26-4026-aeba-c76f850582ba.svg"
          }
        />
        {
          props.details.package_city_metainfo !== null && props.details.package_city_metainfo !== "" ? <div
            className="readMoreDiv "
            dangerouslySetInnerHTML={{ __html: props.details.package_city_metainfo?.content }}
          /> : <div
            className="readMoreDiv "
            dangerouslySetInnerHTML={{ __html: props.details.content }}
          />
        }

        {faqData.length > 0 && <Faq faqData={faqData} />}

        <GoogleReviews props={testimonialData} />

        <FeaturedOn />
      </div>

      <PopularTests />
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
              ₹
              {props.details.package_city_prices
                ? props.details.package_city_prices.package_price
                : props.details.package_price}
              /-
            </span>
            <span className={styles.PriceColor}>
              ₹{" "}
              {props.details.package_city_prices
                ? props.details.package_city_prices.offer_price
                : props.details.offer_price}
              /-
            </span>
          </div>
          <div className={styles.discount}>
            <span>
              Get{" "}
              {(((packagePrice - offerPrice) / packagePrice) * 100).toFixed(1)}%
              OFF
            </span>
          </div>

          {/* <<<<<<< HEAD */}
          <div className={styles.New_bookNow}>
            <button onClick={() => handelBtnClick(props?.details)}>
              {items.includes(props?.details?.id)
                ? "Go to Cart"
                : "Add to cart"}
            </button>

            {/* <BookingSlide
              open={opendrawer}
              bookingPackId={bookingPackId}
              bookingPackName={bookingPackName}
              bookingPackPrice={bookingPackPrice}
              isBookNow={isBookNow}
              close={() => {
                setOpendrawer(false);
              }}
              position={"left"}
            /> */}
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
                            <div className={mobileCitySelectStyles.cityBorder}>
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
    </>
  );
};

export default NewPlanComponent;
