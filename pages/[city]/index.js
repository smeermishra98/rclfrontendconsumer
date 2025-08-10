import { unwrapResult } from "@reduxjs/toolkit";
import { getCookie, setCookie } from "cookies-next";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AiFillCheckCircle } from "react-icons/ai";
import { capitalize, getSlug, containsUppercase } from "../../common";
import Content from "../../components/CityPageSeoContent/Content";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import {
  getDisplayPackages,
  getDisplayTests,
} from "../../components/Header/headerSlice";
import PackagePage from "../../components/packagePage";
import { getCity, getCityList, setCity } from "../../src/slice/citySlice";
import {
  fetchCity,
  updateCityfromUrl,
  fetchCityCore,
} from "../../src/slice/packageSlice";
import {
  PrefixApi,
  PrefixApiBeta,
  PrefixSearch,
} from "../../src/slice/PrefixApi";
import { store } from "../../src/store";
import * as styles from "./cityPage.module.css";
import axios from "axios";
import dynamic from "next/dynamic";
import { PackageCard } from "../../components/homepageV5/PackagesCarousel/PackagesCarousel";
import CallBackModal from "../../common/callBackModal/callBackModal";
import CartBottomStrip from "../../components/search-v5/SearchMobile/CartBottomStripe/CartBottomStripe";
import BottomNavBarMobile from "../../components/BottomNavBarMobileV2/BottomNavBarMobileV2";
import CityPageMeta from "../../components/CityPageV5/CityPageMeta/CityPageMeta";
import TopSection from "../../components/homepageV5/TopSection/TopSection";
import LocateNearLab from "../../components/homepageV5/LocateNearLab/LocateNearLab";
import AccordionPDP from "../../components/ProductDetails/AccordionPDP/AccordionPDP";
import Faq from "../../components/ProductDetails/AccordionPDP/Faq/Faq";
import LCCCard from "../../components/LabAndCollections/LCCCard";
import ScansForm from "../../components/ScansForm/ScansForm";
import { useDeviceType } from "../../customHooks";
import BreadCrumbs from "../../components/ProductDetails/BreadCrumbs/BreadCrumbs";
const CommonCarousel = dynamic(
  () => import("../../components/CommonCarousel/CommonCarousel"),
  { ssr: true }
);

const imagingData = {
  delhi: "USG / Colour Doppler, X-Ray, ECG",
  bikaner: "X-ray, USG, ECG, EEG",
  bandikui: "X-Ray, ECG",
};

const ImagingCard = ({ val, setOpenImagingModal, city, id }) => {
  return (
    <div
      className={
        city === "bikaner" ? styles.imaging__card : styles.imaging__card_bikaner
      }
      onClick={() => setOpenImagingModal(true)}
      id={id}
    >
      <div className={styles.imaging__card__title}>
        <p>{val}</p>
      </div>
      <div className={styles.imaging__card__info}>
        {[
          "Lady Technician Available",
          "Parking Facility",
          "100% Covid Safe",
        ].map((cur, i) => {
          return (
            <div key={i} className={styles.imaging__card__point}>
              <AiFillCheckCircle size={"16px"} style={{ color: "#0e3f6c" }} />
              <p>{cur}</p>
            </div>
          );
        })}
      </div>
      <div className={styles.imaging__card__btn}>
        <button type="button">Book Now</button>
      </div>
    </div>
  );
};

const CityPage = (props) => {
  const serverDeviceType = props.serverDeviceType;
  const clientDeviceType = useDeviceType();
  const router = useRouter();
  const dispatch = useDispatch();
  const citySel = useSelector(getCity);
  const cityOnLanding = useRef("");
  const [itemInCart, setItemInCart] = useState([]);
  const [faq, setFaq] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [openImagingModal, setOpenImagingModal] = useState(false);
  const familyCartData = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );
  const [deviceType, setDeviceType] = useState(serverDeviceType);
  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];
  const cmsmeta = props.cmsdata;

  useEffect(() => {
    clientDeviceType === "tablet" && setDeviceType(clientDeviceType);
  }, [clientDeviceType]);

  useEffect(() => {
    let expectedcity = router.query.city;
    const Captalize = (word) => {
      return `${word?.substring(0, 1).toUpperCase()}${word?.substring(1)}`;
    };
    if (
      cities &&
      cities?.length > 0 &&
      cities
        .map((city) => city.toLowerCase())
        ?.includes(router?.query?.city?.replace("-", "_"))
    ) {
      let underSoreCityNameFound = expectedcity?.split("-");
      if (underSoreCityNameFound?.length > 1) {
        dispatch(
          setCity(
            Captalize(underSoreCityNameFound[0]) +
              `_${Captalize(underSoreCityNameFound[1])}`
          )
        );
        cityOnLanding.current = Captalize(
          underSoreCityNameFound[0] + `_${Captalize(underSoreCityNameFound[1])}`
        );
        setCookie("city", cityOnLanding.current);
      } else {
        dispatch(setCity(Captalize(expectedcity)));
        cityOnLanding.current = Captalize(expectedcity);
        setCookie("city", Captalize(expectedcity));
      }
    } else {
      cityOnLanding.current = citySel;
      dispatch(setCity(getCookie("city")));
    }
  }, [router, cities]);
  useEffect(() => {
    if (cityOnLanding?.current != citySel && router?.query?.city) {
      router.push(`/${citySel?.toLowerCase()}`);
    }
  }, [citySel]);

  useEffect(() => {
    let newArray = [];
    if (familyCartData && familyCartData.length > 0) {
      familyCartData.map((item) => {
        newArray.push(item?.product?.package?.id);
      });
    }
    setItemInCart(newArray);
  }, [familyCartData]);

  const isAlreadyInCart = (id) => {
    return itemInCart.includes(id);
  };

  useEffect(() => {
    !cities?.length && dispatch(getCityList());
  }, []);

  useEffect(() => {
    let cardInterval = "";

    cardInterval = setInterval(() => {
      if (cardInterval) {
        let cards = document.querySelectorAll("#city__page__cards");
        if (cards?.length > 0) {
          for (let i = 0; i < cards?.length; i++) {
            const element = cards[i];
            if (deviceType === "desktop") {
              element.style.width = "385px";
              cards[i].style.marginLeft = "16px";
            } else if (deviceType === "tablet") {
              element.style.width = "300px";
              cards[i].style.marginLeft = "16px";
            } else {
              element.style.width = "98%";
              element.style.flexShrink = "0";
            }
          }
        }
        clearInterval(cardInterval);
      }
    }, 1000);
    return () => {
      cardInterval && clearInterval(cardInterval);
    };
  }, [props?.city, deviceType]);

  useEffect(() => {
    window.referer = props?.referer;
  }, []);

  // City not active condition
  const filterData = () => {
    if (props?.filtered.length > 0 && props?.filtered[0].is_active) {
      return true;
    } else {
      return false;
    }
  };

  const FAQS = [
    {
      id: 1,
      question: `What services do we offer at our Redcliffe Labs diagnostic centre in ${props?.city
        .split("-")
        .map(capitalize)
        .join(" ")}?`,
      answer: `To provide high-quality diagnostic care, Redcliffe Labs, being a reliable diagnostic centre in ${props?.city
        .split("-")
        .map(capitalize)
        .join(
          " "
        )}, offers comprehensive pathology services, including Kidney Function Test (KFT), Liver Function Test (LFT), Urine Test, Blood Sugar Test, Lipid Test, and more.`,
    },
    {
      id: 2,
      question: `Is fasting mandatory for all tests offered at our pathology lab in ${props?.city
        .split("-")
        .map(capitalize)
        .join(" ")}?`,
      answer:
        "No, fasting is not necessary for all types of tests. However, your doctor might ask you to avoid certain food items or medications (if you are already taking some) to ensure maximum accuracy. It is always advisable to seek assistance and follow all their guidelines. Do not alter your diet or medicine without consulting your health care professional.",
    },
    {
      id: 3,
      question:
        "How long does it take to get test reports from our nearest diagnostic centre?",
      answer:
        "We understand that other than being accurate, the test reports should be timely available for clinical reasoning. Therefore, we make most test reports accessible within 24-48 hours. However, it can be varied in some cases, depending on the type of test, sample collection time, and other factors.",
    },
    {
      id: 4,
      question:
        "Is it possible to book the diagnostic test online from our pathology lab?",
      answer:
        "Yes, you can book most diagnostic tests online directly from the website or mobile app with a few simple steps. You can also book it on a call with the assistance of our representative.",
    },
    {
      id: 5,
      question: "Why book a blood test from our diagnostic lab?",
      answer:
        "We take all preventive measures into account for smooth and precise testing with maximum precision. We also provide accurate reports to your registered email Id or WhatsApp number.",
    },
  ];

  useEffect(() => {
    try {
      if (cmsmeta?.faq) {
        setFaq(cmsmeta?.faq);
      } else if (FAQS) {
        setFaq(FAQS);
      } else {
        setFaq([]);
      }
    } catch (e) {
      setFaq([]);
    }
  }, [cmsmeta?.faq]);

  return (
    <>
      {router.query.city === props.city.toLowerCase() ? (
        <>
          <CityPageMeta cmsmeta={cmsmeta} cityName={props?.city} />
          <Header deviceType={deviceType} />
          <TopSection deviceType={deviceType} new_banners={props?.new_banners} />

          <div className={styles.citypage_text}>
            <div className={styles.citypage_container_div}>
              <h1 className={styles.citypage_heading_h1}>
                Best Diagnostic Centre in{" "}
                {props?.city.split("-").map(capitalize).join(" ")}
              </h1>
              <h2 className={styles.citypage_heading_h2}>
                Book Blood Tests/Packages at Affordable Prices
              </h2>
            </div>
          </div>

          {/* Top Package Data */}

          {filterData() && (
            <div className={styles.citypage_container}>
              <div className={styles.citypage_package_container}>
                <p className={styles.city_page_ourLabs_p}>
                  Top Selling Packages in{" "}
                  {props?.city.split("-").map(capitalize).join(" ")}
                </p>
                <div
                  type="button"
                  onClick={() =>
                    router.push(
                      `/${citySel ? citySel.toLowerCase() : "delhi"}/package`
                    )
                  }
                  className={styles.citypage_seeall}
                >
                  See All
                </div>
              </div>
              <div className={styles.carouselDiv_scan}>
                {deviceType !== "mobile" ? (
                  <CommonCarousel customArrowsDesign="two">
                    {props?.packageDetails?.results?.map((val, i) => {
                      return (
                        <PackageCard
                          package_or_tests="package"
                          packageDetails={val}
                          customArrowsDesign="two"
                          id={"city__page__cards"}
                          key={i}
                        />
                      );
                    })}
                  </CommonCarousel>
                ) : (
                  <>
                    {props?.packageDetails?.results?.map((val, i) => {
                      return (
                        <PackageCard
                          key={i}
                          package_or_tests="package"
                          packageDetails={val}
                        />
                      );
                    })}
                  </>
                )}
              </div>
            </div>
          )}

          {/* Top Tests package */}
          {filterData() && (
            <div className={styles.citypage_container}>
              <div className={styles.citypage_package_container}>
                <p className={styles.city_page_ourLabs_p}>
                  Top Selling Tests in{" "}
                  {props?.city.split("-").map(capitalize).join(" ")}
                </p>
                <div
                  onClick={() =>
                    router.push(
                      `/${citySel ? citySel.toLowerCase() : "delhi"}/tests`
                    )
                  }
                  type="button"
                  className={styles.citypage_seeall}
                >
                  See All
                </div>
              </div>

              <div className={styles.carouselDiv_scan}>
                {deviceType !== "mobile" ? (
                  <CommonCarousel customArrowsDesign="two">
                    {props?.testDetails?.results?.map((val, i) => {
                      return (
                        <div key={i}>
                          <PackageCard
                            package_or_tests="tests"
                            packageDetails={val}
                            id={"city__page__cards"}
                          />
                        </div>
                      );
                    })}
                  </CommonCarousel>
                ) : (
                  <>
                    {props?.testDetails?.results?.map((val, i) => {
                      return (
                        <PackageCard
                          key={i}
                          package_or_tests="tests"
                          packageDetails={val}
                        />
                      );
                    })}
                  </>
                )}
              </div>
            </div>
          )}

          {/* section 4 (imaging scans) */}
          {props?.city in imagingData && (
            <div className={styles.citypage_container3}>
              <div className={styles.citypage_package_container}>
                <p className={styles.city_page_ourLabs_p}>
                  Most Recommended Scans in{" "}
                  {props?.city.split("-").map(capitalize).join(" ")}
                </p>
              </div>

              <div className={styles.carouselDiv_scan}>
                {deviceType !== "mobile" ? (
                  <CommonCarousel
                    top={35}
                    right={20}
                    imaging={props?.city !== "bikaner" ? true : false}
                    customArrowsDesign="two"
                  >
                    {imagingData[props?.city].split(",")?.map((val, i) => {
                      return (
                        <ImagingCard
                          key={i}
                          val={val}
                          setOpenImagingModal={setOpenImagingModal}
                          customArrowsDesign="two"
                          city={props?.city}
                          id={"city__page__cards"}
                        />
                      );
                    })}
                  </CommonCarousel>
                ) : (
                  <>
                    {imagingData[props?.city].split(",")?.map((val, i) => {
                      return (
                        <ImagingCard
                          key={i}
                          val={val}
                          setOpenImagingModal={setOpenImagingModal}
                        />
                      );
                    })}
                  </>
                )}
              </div>
            </div>
          )}

          {/* Lab and collection */}
          {props?.labs.length > 0 && (
            <div className={styles.citypage_container}>
              <div className={styles.citypage_container_labs_container}>
                <div className={styles.citypage_package_container_lab}>
                  <p className={styles.city_page_ourLabs_p}>
                    Our Labs and Collection Centers in{" "}
                    {props?.city.split("-").map(capitalize).join(" ")}
                  </p>

                  <div
                    onClick={() => {
                      router.push(
                        `/lab-centre-network?labcc_keyword=${props?.city}`
                      );
                    }}
                    type="button"
                    className={styles.citypage_seeall}
                  >
                    See All
                  </div>
                </div>
                <div className={styles.carouselDiv_lab_collection}>
                  {deviceType !== "mobile" ? (
                    <CommonCarousel top={0} right={1} customArrowsDesign="two">
                      {props?.labs?.map((data) => {
                        return <LCCCard data={data} key={data?.id} />;
                      })}
                    </CommonCarousel>
                  ) : (
                    <>
                      {props?.labs?.map((data) => {
                        return <LCCCard data={data} key={data?.id} />;
                      })}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className={styles.citypage_labs}>
            {deviceType == "mobile" && <LocateNearLab />}
          </div>

          {/*Seo Content Data */}

          {cmsmeta?.seo_content1 ? (
            <div
              className={`${styles.readMoreDiv} ${styles.normal_text} ${styles.normal_text2}`}
              dangerouslySetInnerHTML={{
                __html: cmsmeta?.seo_content1,
              }}
            />
          ) : (
            <div className={styles.citypage_container1}>
              {props?.labs?.length > 0 ? (
                <>
                  <Content city={props.expectedcity} />
                </>
              ) : (
                <div className={styles.citypages_content_background}>
                  <div className={styles.citypage_container}>
                    <p className={styles.hpcw_sec6Heading}>
                      Diagnostic Center in{" "}
                      {props?.city.split("-").map(capitalize).join(" ")}
                    </p>
                    <p className={styles.hpcw_sec6Para}>
                      Redcliffe Labs is the Digitally First Diagnostic Centre in{" "}
                      {props?.city.split("-").map(capitalize).join(" ")},
                      offering high-end services at an affordable price.
                      Irrespective of the requirement, be it pathology or
                      radiology services, we can accomplish it all. Booking your
                      test at our advanced diagnostic centres, you can not only
                      expect quick but clinically reliable results too.
                      <br />
                      If you have any concerns or queries regarding your
                      reports, our highly experienced and skilled team of
                      medical professionals is always ready to assist you. Your
                      search ends here when you are looking for 100%
                      transparent, accurate, and trusted testing laboratories in{" "}
                      {props?.city.split("-").map(capitalize).join(" ")}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ----- FAQ START */}
          <div className={styles.citypage_container_faq}>
            <AccordionPDP
              title={"Frequently Asked Questions"}
              subtitle={"Helps you know your test better"}
            >
              {faq?.length > 0 &&
                faq?.map((data, index) => {
                  return <Faq accordionData={data} key={index} />;
                })}
            </AccordionPDP>
          </div>

          <BreadCrumbs />

          <Footer labCityData={props?.whyChooseData} />

          <CallBackModal
            callbackDrawer={modalOpen}
            closecallbackDrawer={() => setModalOpen(false)}
          />
        </>
      ) : (
        <PackagePage props={props} cmsmeta={cmsmeta} showCity={false} />
      )}

      {router?.query?.city === props.city.toLowerCase() && (
        <>
          <BottomNavBarMobile />
        </>
      )}

      <CartBottomStrip
        bottom={router.query.city === props.city.toLowerCase() ? 64 : 0}
      />

      <ScansForm
        callbackDrawer={openImagingModal}
        closecallbackDrawer={() => setOpenImagingModal(false)}
        imagingCity={props?.city}
        imaging={true}
      />
    </>
  );
};
export async function getServerSideProps({ req, res, params, resolvedUrl }) {
  const userAgent = req.headers["user-agent"];
  const mobileRegex =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

  const serverDeviceType = mobileRegex.test(userAgent) ? "mobile" : "desktop";

  const citySlugFromUrl = params.city;
  if (containsUppercase(citySlugFromUrl)) {
    return {
      redirect: {
        destination: `/${citySlugFromUrl.toLowerCase()}`,
        permanent: true,
      },
    };
  }
  const browsingCity = citySlugFromUrl.split("-").map(capitalize).join("_");
  const coreCityData = unwrapResult(await store.dispatch(fetchCityCore()));
  const filtered = coreCityData.filter(
    (item) => item.display_name === browsingCity
  );

  // if (filtered.length > 0) {
  const options = {
    headers: {
      Authorization: `bearer  ${process.env.CMS_TOKEN_BC}`,
      "Content-Type": "application/json",
    },
  };

  let cmsdata = null;
  try {
    const { data } = await axios.get(
      `${process.env.CMS_URL}/api/slugs/?[filters][slug][$eq]=${resolvedUrl}`,
      options
    );
    cmsdata = data;
  } catch (err) {
    cmsdata = null;
  }

  if (
    cmsdata?.data?.length &&
    cmsdata.data[0].attributes?.redirect_code == 301
  ) {
    return {
      redirect: {
        destination: cmsdata.data[0].attributes?.redirect_url,
        permanent: false,
      },
    };
  }

  if (citySlugFromUrl.split("_").length > 1) {
    return {
      redirect: {
        destination: `/${citySlugFromUrl.split("_").join("-")}`,
        permanent: false,
      },
    };
  }

  const citiesResp = unwrapResult(await store.dispatch(fetchCity()));

  //why choose data
  let whyChooseData = null;
  try {
    const { data } = await axios.get(
      `${process.env.CMS_URL}/api/usp-datas`,
      options
    );
    whyChooseData = data;
  } catch (err) {
    whyChooseData = null;
  }

  //Banner Data
  const new_bannersData = await fetch(`${process.env.CMS_URL}/api/new-home-page-banners/?populate=%2A&[filters][name][$eq]=${params?.city}&[filters][name][$eq]=default`,options).then((res) => res.json());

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
          imgObj?.attributes?.mobile_web?.data?.attributes?.width ??null,
        height:
          imgObj?.attributes?.mobile_web?.data?.attributes?.height??null,
      },
    }
  });

  // convert city name to lower case and replace space underscore & hyphen with space
  const citiesSlug = citiesResp.cities?.map(getSlug);

  const cityCookie = getCookie("city", { req, res })
    ? getCookie("city", { req, res })
    : "Delhi";

  if (filtered.length > 0) {
    const data = {
      city: browsingCity,
    };

    if (filtered[0].is_active) {
      store.dispatch(setCity(citySlugFromUrl));
      store.dispatch(updateCityfromUrl(citySlugFromUrl));
    }

    const pack = await store.dispatch(getDisplayPackages(data));
    const packageDetails = unwrapResult(pack);
    const test = await store.dispatch(getDisplayTests(data));
    const testDetails = unwrapResult(test);

    const SOC = await fetch(
      `${PrefixApi}core/state/?display_name=${browsingCity}`
    );
    const stateOfCity = await SOC.json();

    const lab = await fetch(`${PrefixSearch}core/labccs/?city=${browsingCity}`);

    const labResponse = await lab.json();

    return {
      props: {
        packageDetails: packageDetails,
        testDetails: testDetails,
        city: citySlugFromUrl,
        stateOfCity: stateOfCity,
        all: citiesResp,
        labs: labResponse?.results,
        expectedcity: citySlugFromUrl,
        cmsdata: cmsdata?.data?.length ? cmsdata.data[0]?.attributes : null,
        filtered: filtered,
        serverDeviceType,
        whyChooseData: whyChooseData?.data?.length
          ? whyChooseData?.data[0]?.attributes
          : "",
        referer: req?.headers?.referer || null,
        new_banners: new_banners,
      },
    };
  } else {
    const nameLst = params.city?.split("-");
    let cityName = nameLst[nameLst?.length - 1];

    const lowercity_lst = citiesResp.cities?.map((x) => x.toLowerCase());
    if (lowercity_lst?.includes(cityName)) {
      return {
        redirect: {
          destination: `/${cityName}/package/${params.city?.replace(
            "-" + cityName,
            ""
          )}`,
          permanent: true,
        },
      };
    } else {
      const responseTest = await fetch(
        `${PrefixApiBeta}core/packages/data?slug=${
          params.city
        }&city=${cityCookie.toLowerCase()}&include_crm=true`
      );

      store.dispatch(setCity(cityCookie));

      let dataFetch = await responseTest.json();

      if (dataFetch?.results?.length) {
        dataFetch = dataFetch?.results[0];

        const paramsResp = await fetch(
          `${PrefixApi}package/pack-parameter/${dataFetch?.id}`
        );

        const paramsData = await paramsResp.json();
        dataFetch = JSON?.parse(
          JSON.stringify(dataFetch)?.replaceAll(
            /in Delhi/gi,
            `${"".replaceAll("_", " ")}`
          )
        );
        return {
          props: {
            intialState: {
              packageDetails: dataFetch,
              packageParams: paramsData.results ?? [],
            },
            filtered: filtered,
            city: dataFetch.display_name || citySlugFromUrl,
            cmsdata: cmsdata?.data?.length ? cmsdata.data[0]?.attributes : null,
            packageWithoutCity: true,
            whyChooseData: whyChooseData?.data?.length
              ? whyChooseData?.data[0]?.attributes
              : "",
            referer: req?.headers?.referer || null,
            new_banners: new_banners,
          },
        };
      } else {
        return {
          notFound: true,
        };
      }
    }
  }
}
export default CityPage;
