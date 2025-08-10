import Footer from "../Footer";
import Header from "../HeaderV5/Header.js";
import Head from "next/head";
import AvailableCoupon from "./AvailableCoupons/AvailableCoupon.js";
import AmazingDeals from "./AmazingDeals/AmazingDeals.js";
import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getCity } from "../../src/slice/citySlice.js";
// import Carousel from "./Carousel/Carousel.js";
import Member from "./Members/Member.js";
import MemberDiscount from "./Members/MemberDiscount.js";
import TopOffers from "./TopOffers/TopOffers.js";
import { useLoggedIn } from "../../customHooks";
import MobileBanners from "./Banner/mobileBanners.js";
import DesktopBanners from "./Banner/desktopBanners.js";
import { useDeviceType } from "../../customHooks";
import styles from "./offer.module.css";
import AvailableCarousel from "./AvailableCoupons/AvailableCarousel.js";


function Offerpage({ offer_coupons,offer_banners }) {

  
  const [topBanners, setTopBanners] = useState([]);
  const [amazingDeals, setAmazingDeals] = useState([]);
  const [topOffers, setTopOffers] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const city = useSelector(getCity);
  const isLoggedIn = useLoggedIn();
  const deviceType = useDeviceType();
  const [backgroundColor, setBackgroundColor] = useState();

  // function sendGaData() {
  //   if(desktopBanners){
  //     let banner=desktopBanners[0];
  //     if (banner?.link && banner?.link_type) {
  //       if (banner.link_type === "package") {
  //         router.push(`/${city.toLowerCase()}/package/${banner.link}`);
  //       }else if (banner.link_type === "test") {
  //         router.push(`/${city.toLowerCase()}/tests/${banner.link}`);
  //       }else{
  //         window.location.href=banner.link;
  //       }
  //     }
  //   }
    
  //   router?.query?.city ?
  //     window.gtag("event", `${city}_HBanner` ,{
  //     banner_name: "free_thyroid",
  //     banner_location:'city_page_top'
  //     }) :
  //     window.gtag("event", "rcl_banner_click", {
  //     banner_name: "new_year",
  //     banner_location:'home_page_top'
  //     });
    
  // }

  const sortFunc = (a, b) => {
    if (!a.order && a.order !== 0) return 1;
    if (!b.order && b.order !== 0) return -1;
    return a.order - b.order;
  };

  const sortFuncLogIn = (a, b) => {
    if (!a.login_order && a.login_order !== 0) return 1;
    if (!b.login_order && b.login_order !== 0) return -1;
    return a.login_order - b.login_order;
  };

  useEffect(() => {

    let validBanners = [];
    let topBanners = [];
    let amazingDeals = [];
    let topOffers = [];
    let topBannerscity = [];
    let amazingDealscity = [];
    let topOfferscity = [];
    let topBannersfinal = [];
    let amazingDealsfinal = [];
    let topOffersfinal = [];

    try {
      validBanners = offer_banners.filter((banner) => {
        let dateThen = new Date(banner.valid_till);
        let dateNow = new Date();
        let dateValid = true;
        if (banner.valid_till && dateThen.getTime() < dateNow.getTime())
          dateValid = false;
        if (dateValid && (banner.web || banner.mobile_web)) return true;
        return false;
      });

      if (isLoggedIn) {
        topBanners = validBanners.filter((topBanner) => topBanner.type === "top_banner" && topBanner.login_order);
        amazingDeals = validBanners.filter((amazingDeal) => amazingDeal.type === "amazing_deals" && amazingDeal.login_order);
        topOffers = validBanners.filter((topOffer) => topOffer.type === "top_offers" && topOffer.login_order);
        topBanners.sort(sortFuncLogIn);
        amazingDeals.sort(sortFuncLogIn);
        topOffers.sort(sortFuncLogIn);
      } else {
        topBanners = validBanners.filter((topBanner) => topBanner.type === "top_banner" && topBanner.order);
        amazingDeals = validBanners.filter((amazingDeal) => amazingDeal.type === "amazing_deals" && amazingDeal.order);
        topOffers = validBanners.filter((topOffer) => topOffer.type === "top_offers" && topOffer.order);
        topBanners.sort(sortFunc);
        amazingDeals.sort(sortFunc);
        topOffers.sort(sortFunc);
      }

      topBannerscity = topBanners.filter((cityBanner) => cityBanner.city.toLowerCase() === city.toLowerCase());
      amazingDealscity = amazingDeals.filter((cityBanner) => cityBanner.city.toLowerCase() === city.toLowerCase());
      topOfferscity = topOffers.filter((cityBanner) => cityBanner.city.toLowerCase() === city.toLowerCase());

      if(deviceType === "mobile"){
      topBannerscity.length !== 0 
      ? topBannersfinal = topBannerscity.filter((banner) => banner.mobile_web) 
      : topBannersfinal = topBanners.filter((banner) => banner.mobile_web);
      amazingDealscity.length !== 0 
      ? amazingDealsfinal = amazingDealscity.filter((banner) => banner.mobile_web) 
      : amazingDealsfinal = amazingDeals.filter((banner) => banner.mobile_web);
      topOfferscity.length !== 0 
      ? topOffersfinal = topOfferscity.filter((banner) => banner.mobile_web) 
      : topOffersfinal = topOffers.filter((banner) => banner.mobile_web);
    }else{
      topBannerscity.length !== 0 
      ? topBannersfinal = topBannerscity.filter((banner) => banner.web) 
      : topBannersfinal = topBanners.filter((banner) => banner.web);
      amazingDealscity.length !== 0 
      ? amazingDealsfinal = amazingDealscity.filter((banner) => banner.web) 
      : amazingDealsfinal = amazingDeals.filter((banner) => banner.web);
      topOfferscity.length !== 0 
      ? topOffersfinal = topOfferscity.filter((banner) => banner.web) 
      : topOffersfinal = topOffers.filter((banner) => banner.web);

    }

    } catch {
      validBanners = [];
      topBanners = [];
      amazingDeals = [];
      topOffers = [];
      topBannerscity = [];
      amazingDealscity = [];
      topOfferscity = [];
      topBannersfinal = [];
      amazingDealsfinal = [];
      topOffersfinal = [];
    }
    setTopBanners(topBannersfinal);
    setAmazingDeals(amazingDealsfinal);
    setTopOffers(topOffersfinal);
  }, [city, isLoggedIn]);


  useEffect(() => {
    let validCoupons = [];
    let filteredCoupons = [];
    let cityCoupons = [];
    let finalCoupons = [];
    try {
      validCoupons = offer_coupons.filter((coupon) => {
        let dateThen = new Date(coupon.valid_till);
        let dateNow = new Date();
        let dateValid = true;
        if (coupon.valid_till && dateThen.getTime() < dateNow.getTime())
          dateValid = false;
        if (dateValid) return true;
        return false;
      });

      if (isLoggedIn) {
        filteredCoupons = validCoupons.filter((cu) => cu.login_order);
        filteredCoupons.sort(sortFuncLogIn);
      } else {
        filteredCoupons = validCoupons.filter((cu) => cu.order);
        filteredCoupons.sort(sortFunc);
      }

      cityCoupons = filteredCoupons.filter((cityCu) => cityCu.city.toLowerCase() === city.toLowerCase());
      cityCoupons.length !== 0 ? finalCoupons = cityCoupons : finalCoupons = filteredCoupons; 

    } catch {
      validCoupons = [];
      filteredCoupons = [];
      cityCoupons = [];
      finalCoupons = [];
    }
    setCoupons(finalCoupons);

  }, [city, isLoggedIn]);
  

  return (
    <>
      <Head>
        <title>
          Redcliffe Labs Offers and Discounts: Save on Health Tests Today
        </title>
        <meta
          name="description"
          content="Explore exclusive discounts and special offers on health tests at Redcliffe Labs. From comprehensive check-ups to specialized screenings, find the tests you need at prices you'll love. Don't miss out!"
        />
      </Head>
      <Header />
      <main>
          <section className={styles.banner} style={{'background': `${backgroundColor}` }} >
          <div className={styles.banner__container}>
          {deviceType === "mobile" ? (
            <MobileBanners banners={topBanners} setBackgroundColor={setBackgroundColor} />
          ) : (
            <DesktopBanners banners={topBanners} setBackgroundColor={setBackgroundColor}/>
          )}
          </div>
         </section>
          <AvailableCarousel coupons={coupons} />
          <AmazingDeals  amazingDeals={amazingDeals} />
          <Member />
          <MemberDiscount />
          <TopOffers topOffers={topOffers}/>
      </main>
      <Footer />
    </>
  )
}

export default Offerpage;