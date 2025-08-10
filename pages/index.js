import { useEffect, useRef, useState } from "react";
import React from "react";
import dynamic from "next/dynamic";
import * as cookie from 'cookie'
import { getHomePageComponentsNames, getHomePageLayout } from "../shared/utils";
import { PrefixApi } from "../src/slice/PrefixApi";
import { PrefixApiBeta } from "../src/slice/PrefixApi";
import styles from "./homepage.module.css"

import HomePageMetas from "../components/homepageV5/HomePageMetas";
import Header from "../components/HeaderV5/Header";
import TopSection from "../components/homepageV5/TopSection/TopSection";
// import RecentlyViewed from "../components/homepageV5/RecentlyViewed/RecentlyViewed";
import PackagesCarousel from "../components/homepageV5/PackagesCarousel/PackagesCarousel";
import PackagesCategories from "../components/homepageV5/PackagesCategories/PackagesCategories";
// import PackagesImagesCarousel from "../components/homepageV5/PackagesImagesCarousel/PackagesImagesCarousel";
// import WhyChooseUs from "../components/homepageV5/WhyChooseUs/WhyChooseUs";
import ShimmerCard from "../components/shimmerCard/shimmerCard";
// import CartIconSticky from "../components/homepageV5/CartIconSticky/CartIconSticky";
import CartBottomStripe from "../components/search-v5/SearchMobile/CartBottomStripe/CartBottomStripe";
import BottomNavBarMobile from "../components/BottomNavBarMobileV2/BottomNavBarMobileV2";
import QrCode from '../components/homepageV5/QrCode/QrCode'
// import SmartChart from "../components/homepageV5/SmartChart/SmartChart";


let componentLoading = false;
// let componentsLoaded = {
//   TopSection: true,
//   RecentlyViewed: true,
//   PackagesCarousel: true,
//   PackagesCategories: true,
//   PackagesImagesCarousel: true,
//   HealthTipOfTheDay: true,
//   WhyChooseUs: true,
// }
let componentsRendered = 5;
let homePageLayout = [];

const PackagesImagesCarousel = dynamic(() => import("../components/homepageV5/PackagesImagesCarousel/PackagesImagesCarousel").then((mod) => { componentLoading = false; return mod }), { ssr: false }) //loading: () => <ShimmerCard forceShimmer={true} />, 
const WhyChooseUs = dynamic(() => import("../components/homepageV5/WhyChooseUs/WhyChooseUs").then((mod) => { componentLoading = false; return mod }), { ssr: false }) //loading: () => <ShimmerCard forceShimmer={true} />, 

const HealthTipOfTheDay = dynamic(() => import("../components/homepageV5/HealthTipOfTheDay/HealthTipOfTheDay").then((mod) => { componentLoading = false; return mod }), { ssr: false }) //loading: () => <ShimmerCard forceShimmer={true} />, 
const StepsToBook = dynamic(() => import("../components/homepageV5/StepsToBook/StepsToBook").then((mod) => { componentLoading = false; return mod }), { ssr: false }) //loading: () => <ShimmerCard forceShimmer={true} />, 
const DoctorReviews = dynamic(() => import("../components/homepageV5/DoctorReviews/DoctorReviews").then((mod) => { componentLoading = false; return mod }), { ssr: false }) //loading: () => <ShimmerCard forceShimmer={true} />, 
const DownloadApp = dynamic(() => import("../components/homepageV5/DownloadApp/DownloadApp").then((mod) => { componentLoading = false; return mod }), { ssr: false })  //loading: () => <ShimmerCard forceShimmer={true} />, 
const LocateNearLab = dynamic(() => import("../components/homepageV5/LocateNearLab/LocateNearLab").then((mod) => { componentLoading = false; return mod }), { ssr: false })  //loading: () => <ShimmerCard forceShimmer={true} />, 
const SmartChart = dynamic(() => import("../components/homepageV5/SmartChart/SmartChart").then((mod) => { componentLoading = false; return mod }), { ssr: false })  //loading: () => <ShimmerCard forceShimmer={true} />, 
const Footer = dynamic(() => import("../components/FooterV5/Footer").then((mod) => { componentLoading = false; return mod }), { loading: () => <ShimmerCard forceShimmer={true} />, ssr: false })
const AwardSection = dynamic(()=>import("../components/homepageV5/AwardSection/AwardSection").then((mod) => { componentLoading = false; return mod }), { ssr: false }) //loading: () => <ShimmerCard forceShimmer={true} />,

const HomePageV5 = ({ homePageDefaultLayout, familyCarePackages, categories, deviceType, cmsMetas, topHealthPackages, labCityData,new_banners }) => {
  const intersectionObserverRef = useRef(null);
  const homePageComponents = getHomePageComponentsNames();

  const [componentsToShow, setComponentsToShow] = useState(componentsRendered);
  const [layout, setLayout] = useState([]);

  const intersectionObserverCallback = (entries, observer) => {
    entries.forEach((entry) => {
      // console.log('callback fired entry', entry, "componentsRendered", componentsRendered, "componentloading", componentLoading)
      if (!componentLoading && entry.intersectionRatio > 0.7) {
        setComponentsToShow((prev) => prev + 1);
        componentsRendered += 1;
        if (componentsRendered === (homePageLayout.length + 1))
          observer.unobserve(entry.target);
      }
    });
  };

  const setIntersectionObserver = () => {
    // if (!intersectionObserverRef.current) {
    const options = {
      root: null,
      rootMargin: "0px 0px 0px 0px",
      threshold: [0.1, 0.5, 1]
    };
    let observer = new IntersectionObserver(
      intersectionObserverCallback,
      options
    );
    intersectionObserverRef.current = observer
    let thresholdEle = document.getElementById(`homepage-lazy-load-threshold`) //-${componentsToShow}
    thresholdEle && intersectionObserverRef.current.observe(thresholdEle)
    // }
  };

  useEffect(() => {
    const newLayout = getHomePageLayout(deviceType);
    setLayout(newLayout);
    setIntersectionObserver();

    return () => {
      let thresholdEle = document.getElementById(`homepage-lazy-load-threshold`) //-${componentsToShow}
      thresholdEle && intersectionObserverRef.current && intersectionObserverRef.current.unobserve(thresholdEle)
    }
  }, [])

  if (layout.length)
    homePageLayout = layout;
  else
    homePageLayout = homePageDefaultLayout;


  return (
    <>
      <HomePageMetas cmsMetas={cmsMetas} />

      <Header deviceType={deviceType} />

      <main className={styles.main} style={{ gap: deviceType === 'mobile' ? '32px' : '70px' }}>
        <QrCode/>
        {homePageLayout.map(({ ComponentName, data }, index) => {
          if (ComponentName === homePageComponents.TopSection) {
            return <TopSection key={ComponentName} new_banners={new_banners} deviceType={deviceType} />
          }
          if (ComponentName === homePageComponents.SmartChart && index < componentsToShow) {
            return <SmartChart key={ComponentName} deviceType={deviceType} />
          }
          // if (ComponentName === homePageComponents.RecentlyViewed && index < componentsToShow) {
          //   return <RecentlyViewed key={ComponentName} deviceType={deviceType} />
          // }
          if (ComponentName === homePageComponents.PackageCategories && index < componentsToShow) {
            return <PackagesCategories categories={categories} key={ComponentName} deviceType={deviceType} />
          }
          if (ComponentName === homePageComponents.PackagesCarousel && index < componentsToShow) {
            return <PackagesCarousel key={ComponentName + data.head} data={{ ...data, packages: topHealthPackages }} deviceType={deviceType} />
          }
          if (ComponentName === homePageComponents.PackagesImagesCarousel && index < componentsToShow) {
            return <PackagesImagesCarousel key={ComponentName + data.head} data={{ ...data, packages: familyCarePackages }} deviceType={deviceType} />
          }   
          if (ComponentName === homePageComponents.HealthTipOfTheDay && index < componentsToShow) {
            return <HealthTipOfTheDay key={ComponentName} deviceType={deviceType}/>;
          }       
          if (ComponentName === homePageComponents.WhyChooseUs && index < componentsToShow) {
            return <WhyChooseUs key={ComponentName} deviceType={deviceType} heading={"Why Choose Us"} labCityData={labCityData}/>;
          }
          if (ComponentName === homePageComponents.StepsToBook && index < componentsToShow) {
            return <StepsToBook key={ComponentName} deviceType={deviceType} />;
          }
          if (ComponentName === homePageComponents.DoctorReviews && index < componentsToShow) {
            return <DoctorReviews key={ComponentName} testimonials={cmsMetas?.testimonials} />;
          }
          if (ComponentName === homePageComponents.AwardSection && index < componentsToShow) {
            return <AwardSection key={ComponentName} head={"Awards & Recognition"} awards={cmsMetas?.awards} deviceType={deviceType} />;
          }
          if (ComponentName === homePageComponents.DownloadApp && index < componentsToShow) {
            return <DownloadApp key={ComponentName} />;
          }
          if (ComponentName === homePageComponents.LocateNearLab && index < componentsToShow) {
            return <LocateNearLab key={ComponentName} />;
          }
        })}
      </main>

      {componentsToShow === (homePageLayout.length + 1) && <Footer />}

      {(componentsToShow < (homePageLayout.length + 1)) &&
        <div id={`homepage-lazy-load-threshold`}>
          <ShimmerCard forceShimmer={true} />
        </div>
      }
      <CartBottomStripe showOnDesktop={false} bottom={64} />
      {/* ${componentsToShow} */}
      <BottomNavBarMobile />
    </>
  )
}

export async function getServerSideProps(context) {

  const { req, res, params, query } = context;

  const userAgent = req.headers['user-agent']
  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

  const deviceType = mobileRegex.test(userAgent) ? "mobile" : "desktop"

  const parsedCookies = cookie.parse(context?.req?.headers?.cookie ?? "");
  const cityCookie = parsedCookies?.city || "Delhi";

  // ----------------------GET HOME PAGE TOP PACKAGES, CATEGORIES----------------------
  const options = {
    headers: {
      Authorization: `bearer ${process.env.CMS_TOKEN_BC}`,
      "Content-Type": "application/json",
    },
  };

  const [familyCarePackages, categories, cmsMetas, topHealthPackages, labCityData, new_bannersData] = await Promise.all([
    fetch(
      `${process.env.CMS_URL}/api/top-health-packages/?populate=%2A&sort[0]=order%3Aasc`,
      options
    ).then((res) => res.json()),
    fetch(`${PrefixApi}package/category/`).then((res) => res.json()),
    fetch(
      `${process.env.CMS_URL}/api/slugs?[filters][slug][$eq]=homepage`,
      options
    ).then((res) => res.json()),
    fetch(`${PrefixApiBeta}core/packages/data?gamma=true&is_premium=true&page=1&city=${cityCookie}`).then((res) => res.json()),
    fetch(`${process.env.CMS_URL}/api/usp-datas`,options).then((res) => res.json()),
    fetch(`${process.env.CMS_URL}/api/new-home-page-banners/?populate=%2A&[filters][name][$eq]=homepage`,options).then((res) => res.json())
  
  ]);
  // ----------------------END GET HOME PAGE TOP PACKAGES, CATEGORIES--------------------

  const familyCarePackagesArr = familyCarePackages.data.map((toppack) => {
    return {
      image: toppack?.attributes?.image?.data?.attributes?.url ?? "",
      name: toppack?.attributes?.name ?? "",
      link: toppack?.attributes?.link ?? "",
      link_type: toppack?.attributes?.link_type ?? "",
    }
  });

  const homeMeta = cmsMetas?.data?.map((homepagemeta) => {
    return {
      meta_title: homepagemeta?.attributes?.meta_title ?? "",
      meta_keyword: homepagemeta?.attributes?.meta_keyword ?? "",
      meta_description: homepagemeta?.attributes?.meta_description ?? "",
      twitter_card: homepagemeta?.attributes?.twitter_card ?? "",
      og_tag: homepagemeta?.attributes?.og_tag ?? "",
      schema: homepagemeta?.attributes?.schema ?? "",
      testimonials: homepagemeta?.attributes?.testimonials ?? "",
      awards: homepagemeta?.attributes?.awards ?? "",
    }
  });

  const categoriesArr = categories?.results ?? [];
  const topHealthPackagesArr = topHealthPackages?.results?.slice(0, 5) ?? [];
  const labCitynumberData = labCityData?.data[0]?.attributes ?? [];

  const new_banners = new_bannersData?.data?.map((imgObj) => {

    return {
      link: imgObj?.attributes?.link ?? "",
      link_type: imgObj?.attributes?.link_type ?? "",
      valid_till: imgObj?.attributes?.valid_till ?? "",
      name: imgObj?.attributes?.name ?? "",
      order: imgObj?.attributes?.order ?? "",
      background_color : imgObj?.attributes?.background_color ?? "",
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

  // ----------------------HOME PAGE LAYOUT-----------------------
  const homePageDefaultLayout = await getHomePageLayout(deviceType);

  res.setHeader(
    'Cache-Control',
    'public, s-maxage=31536000, max-age=120 ,stale-while-revalidate'
  )

  return {
    props: {
      familyCarePackages: familyCarePackagesArr,
      categories: categoriesArr,
      homePageDefaultLayout,
      deviceType,
      cmsMetas: homeMeta?.length ? homeMeta[0] : "",
      topHealthPackages: topHealthPackagesArr,
      labCityData: labCitynumberData,
      new_banners: new_banners
    },
  }
}

export default HomePageV5;