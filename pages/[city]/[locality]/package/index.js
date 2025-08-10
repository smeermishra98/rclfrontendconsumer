import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { unwrapResult } from "@reduxjs/toolkit";
import Head from "next/head";
// import Image from "next/legacy/image";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "react-responsive-modal";
import * as styles1 from "../../../../components/BestHealthPacks/BestHealthPacks.module.css";
import { PackageCard } from "../../../../components/homepageV5/PackagesCarousel/PackagesCarousel";
import Footer from "../../../../components/Footer";
import Header from "../../../../components/Header";
import Loader from "../../../../components/Loader/Loader";
import CallBackModal from "../../../../common/callBackModal/callBackModal";
import ContentLight, {
  PresenceDiv,
} from "../../../../components/Packages/Component";
import { scrollToTop as scroll } from "shared/utils";
import { getCity, setCity, getCityList } from "../../../../src/slice/citySlice";
import {
  getFilterPackage,
  fetchCityCore,
  fetchLocalityCore,
} from "../../../../src/slice/packageSlice";
import { store } from "../../../../src/store";
import * as styles2 from "../../cityPage.module.css";
import * as style4 from "../../package/healthCheckupPacks.module.css";
/////////// for filters
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import axios from "axios";
import { BiFilterAlt } from "react-icons/bi";
import { getFamilyCartData } from "../../../../src/slice/CartPageSlice";
import { PrefixApi } from "../../../../src/slice/PrefixApi";
import packageListing from "../../package/packageListing.module.css";
import SearchHere from "../../package/SearchHere";
import "react-toastify/dist/ReactToastify.css";
import { containsUppercase, capitalize } from "../../../../common";
import TopSection from "../../../../components/homepageV5/TopSection/TopSection";
import MyHealth from "../../../../components/Packages/MyHealthV5Package/MyHealthPackage";
import { useDeviceType } from "../../../../customHooks";
import LocateNearLab from "../../../../components/homepageV5/LocateNearLab/LocateNearLab";
import { getDrawerBorderRadius } from "../../../../shared/utils";
import CartBottomStrip from "../../../../components/search-v5/SearchMobile/CartBottomStripe/CartBottomStripe";
import BreadCrumbs from "../../../../components/ProductDetails/BreadCrumbs/BreadCrumbs";

function HealthPackage(props) {
  const deviceType = useDeviceType();
  const cmsmeta = props?.cmsdata;
  const cartDataApi = useSelector((state) => state.BookingSlice);
  const { cartData, members } = cartDataApi;
  const [allFilters, setAllFilters] = useState({
    diseasesFilter: {},
    bodyPartFilter: {},
    categoryFilter: {},
  });

  useEffect(() => {
    // setWidth(screen.width);
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user && user.token;
    if (!token) {
    } else {
      dispatch(getFamilyCartData({ token: token, city: "" }));
    }
  }, []);

  const bookNowPackage = {
    id: 12,
    name: "Smart Full Body Checkup",
    package_price: 1499,
    offer_price: 699,
    package_city_prices: null,
    parameter: 82,
    description:
      "Complete Hemogram (27 tests), Thyroid Tests (3 tests), Urine Routine & Microscopy (23 tests), Liver Function Tests (12 tests), Kidney Function Tests (10 tests), Lipid Profile Tests (9 tests), Blood Sugar Fasting",
    is_addon: false,
    addon_price: null,
    org_type: "homedx",
    package_center_prices: null,
    package_center_address_prices: null,
    available: null,
    min_booking_amount_for_phlebo: 99,
  };
  const [packageArray, setPackageArray] = useState([]);
  const [count, setCount] = useState();
  const city = useSelector(getCity);
  const [cityData, setCityData] = useState();

  useEffect(() => {
    axios
      .get(`${PrefixApi}core/displaycities/?is_display_web=true`)
      .then((res) => {
        setCityData(res.data.cities);
      });
  }, []);

  const familyCartData = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );

  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];
  const [itemInCart, setItemInCart] = useState([]);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof window !== undefined && window) {
      if (window.screen.width < 480) {
        setIsMobile(true);
      }
    }
  }, []);

  useEffect(() => {
    let newArray = [];
    if (familyCartData && familyCartData.length > 0) {
      familyCartData.map((item) => {
        newArray.push(item?.product?.package?.id);
      });
    }
    setItemInCart(newArray);
  }, [familyCartData]);

  const [bookingPackId, setBookingPackId] = useState("");
  const [bookingPackName, setBookingPackName] = useState("");
  const [bookingPackPrice, setBookingPackPrice] = useState("");
  const [opendrawer, setOpendrawer] = useState(false);

  const router = useRouter();

  const cityOnLanding = useRef("");
  const dispatch = useDispatch();

  useEffect(() => {
    !cities?.length && dispatch(getCityList());
  }, []);

  useEffect(() => {
    if (
      cities &&
      cities?.length > 0 &&
      cities
        .map((city) => city.toLowerCase())
        ?.includes(router?.query?.city?.replace("-", "_"))
    ) {
      let expectedcity = router.query.city;
      let underSoreCityNameFound = expectedcity?.split("-");

      if (underSoreCityNameFound?.length > 1) {
        dispatch(
          setCity(
            capitalize(underSoreCityNameFound[0]) +
              `_${capitalize(underSoreCityNameFound[1])}`
          )
        );
        cityOnLanding.current = capitalize(
          underSoreCityNameFound[0] +
            `_${capitalize(underSoreCityNameFound[1])}`
        );
      } else {
        dispatch(setCity(capitalize(expectedcity)));
        cityOnLanding.current = capitalize(expectedcity);
      }
    } else {
      cityOnLanding.current = city;
    }
  }, [router, cities]);
  const [setSelectpackageArray, setSelectedPackageArray] = useState([]);

  const [page, setPage] = useState(1);
  const [activePackage, setActivePackage] = useState("");
  const [isBookNow, setIsBookNow] = useState(false);
  const [openCheckoutModal, setOpenCheckoutModal] = useState(false);
  const [filter, setFilter] = useState({});
  const [bodyFilter, setBodyFilter] = useState({});
  const [packCategory, setPackCategory] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [bodyApi, setBodyApi] = useState({});
  const param = {
    page,
    city,
  };
  const Active = {
    packageName: activePackage,
    page,
    city,
  };
  // const { isLoading, data, isError } = useGetAllPackagesQuery(param);
  // const {
  //   isLoading: activeLoading,
  //   data: activeData,
  //   isError: activeError,
  // } = useGetActivePackageQuery(Active);
  const handleChange = (event, value) => {
    setPage(value);
    scroll();
  };

  // useEffect(() => {
  //   if (isLoading) {
  //   } else {
  //     setPackageArray(data?.results);
  //   }
  // }, [isLoading, page, data]);

  useEffect(() => {
    if (cityOnLanding?.current != city && router?.query?.city) {
      if (router.asPath?.includes("package")) {
        router.push(`/${city?.toLowerCase()}${router?.query?.locality ?"/"+router?.query?.locality + "/":"/"}package/`);
      } else {
        router.push(`/${city?.toLowerCase()}${router?.query?.locality ?"/"+router?.query?.locality + "/":"/"}tests/`);
      }
    }
  }, [city]);

  // useEffect(() => {
  //   if (activeLoading && activePackage !== "") {
  //   } else {
  //     setSelectedPackageArray(activeData?.results);
  //   }
  // }, [activeLoading, activePackage, activeData, count]);

  // function scrollWin() {
  //   var div = document.getElementById("allPackage");

  //   let x = 100;
  //   let y = 100;
  //   div.scrollBy(x, y);
  // }
  // function scrollLeftWin() {
  //   var div = document.getElementById("allPackage");
  //   div.scrollBy(-100, 0);
  // }

  const [scWidth, setScWidth] = useState();
  useEffect(() => {
    setScWidth(window.innerWidth);
  }, []);

  // let localTag = JSON.parse(localStorage.getItem("tagLocal"))

  const [apply, setApply] = useState(false);

  useEffect(() => {
    setBodyApi({
      page,
      // search: null,
      city: city ? city : "delhi",
      tag: filter.diseasesFilterString,
      body_part: bodyFilter.bodypartsFilterString,
      category: packCategory.categoryFilterString,
      package_or_test: packOrTest === "tests" ? "test" : "package",
    });
  }, [city, filter, bodyFilter, packCategory]);

  const getPackaageOrTest = () => {
    if (props?.type === "test") return "tests";
    return "package";
  };

  const [packOrTest, setPackOrTest] = useState(getPackaageOrTest());

  useEffect(() => {
    const body = {
      page: page,
      // search: null,
      city: city,
      package_or_test: packOrTest === "tests" ? "test" : "package",
      tag: filter.diseasesFilterString,
      body_part: bodyFilter.bodypartsFilterString,
      category: packCategory.categoryFilterString,
      limit: 8,
    };

    // dispatch(getPackageList(body));
    dispatch(getFilterPackage(body));
  }, [page, city, packOrTest]);

  const getApiData = (num) => {
    bodyApi.page = 1;
    // dispatch(getPackageList(bodyApi));
    dispatch(getFilterPackage(bodyApi));
  };

  // useEffect(() => {

  //   if (activePackage && activePackage == "") {
  //     setCount(Math.ceil(data?.count / data?.page_size));

  //   } else {
  //     setCount(Math.ceil(activeData?.count / activeData?.page_size));

  //   }
  // }, [activePackage, isLoading, activeData, data, count]);

  // const { filterPackages, packageLoading } = useSelector(
  //   (state) => state.packageSlice
  // );

  const { filterPackages, filterPackagesLoading } = useSelector(
    (state) => state.packageSlice
  );

  useEffect(() => {
    //-------------FOR CRITEO TRACKING-------------------------
    if (filterPackages?.results && filterPackages.results.length) {
      const getProductIds = () => {
        const ids = filterPackages.results.map((item) => item.id);
        return ids;
      };

      const getCategories = () => {
        const categoryFilter = allFilters.categoryFilter;

        for (const cat in categoryFilter) {
          if (categoryFilter[cat] === true) {
          }
        }
      };

      const compArray = (array1, array2) => {
        return !!(
          array1.length === array2.length &&
          array1.every((value, index) => value === array2[index])
        );
      };

      let productIdsArr = getProductIds().splice(0, 3);
      if (
        !window.globalProductIdsArr ||
        !compArray(globalProductIdsArr, productIdsArr)
      ) {
        let pageValue = "";

        const arr = [];

        filterPackages?.count > 0 && filterPackages && filterPackages?.results
          ? filterPackages?.results.map((values, index) => {
              pageValue = values?.package_or_test;

              const recentlyViewedObjects = values?.category_for_web?.reduce(
                (prev, cur, i) => {
                  return {
                    ...prev,
                    [`item_category${i + 2}`]: cur?.name ?? null,
                  };
                },
                {}
              );

              const cardData = {
                item_id: values?.id,
                item_name: values?.name,
                discount: values?.discount,
                index: index + (page >= 2 ? 9 : 0),
                item_brand: "Redcliffe labs",
                item_category: values?.package_or_test,
                // item_category2: values?.category_for_web[0]
                //   ? values?.category_for_web[0]?.name
                //   : null,
                // item_category3: values?.category_for_web[1]
                //   ? values?.category_for_web[1]?.name
                //   : null,
                // item_category4: values?.category_for_web[2]
                //   ? values?.category_for_web[2]?.name
                //   : null,
                // item_category5: values?.category_for_web[3]
                //   ? values?.category_for_web[3]?.name
                //   : null,
                // item_category6: values?.category_for_web[4]
                //   ? values?.category_for_web[4]?.name
                //   : null,
                ...recentlyViewedObjects,
                item_list_id: values?.id,
                item_list_name: values?.name,
                price: values?.package_city_prices
                  ? values?.package_city_prices?.offer_price
                  : values?.offer_price,
                page_index: page,
              };
              arr.push(cardData);
            })
          : [];

        if (
          filterPackages?.count > 0 &&
          filterPackages &&
          filterPackages?.results
        ) {
          gtag("event", "view_item_list", {
            item_list_id: `cityname_${pageValue}_list`,
            item_list_name: `${
              pageValue.charAt(0).toUpperCase() + pageValue.slice(1)
            } List`,
            items: arr,
          });
        }

        // ----------------CRITEO LIST TRACKING-------------------------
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
          {
            event: "viewList",
            item: JSON.stringify(productIdsArr),
            category: packOrTest,
            keywords: "##Search Keyword##",
          }
        );
        // ----------------END CRITEO LIST TRACKING-------------------------

        window.globalProductIdsArr = productIdsArr;
      }
    }
    //-------------END FOR CRITEO TRACKING-------------------------
  }, [filterPackages, router.isReady]);

  useEffect(() => {
    let id = "";
  }, [filterPackages]);

  const [filterSlider, setFilterSlider] = useState(false);
  const openFilterSlider = () => setFilterSlider(true);
  const closeFilterSlider = () => setFilterSlider(false);

  const isAlreadyInCart = (id) => {
    return itemInCart.includes(id);
  };

  const jsonMeta = `
  
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{
      "@type": "Question",
      "name": "Which lab is best for a blood test?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Redcliffe Labs is one of the most trusted labs for a series of blood tests in ${props?.locality ? capitalize(props?.locality.replace(
          "-",
          " "
        ))+", ":" "}${capitalize(props?.city.replace(
          "-",
          " "
        ))}. We offer many tests under a roof at competitive rates so everyone can get quality diagnostics within their budget."
      }
    },{
      "@type": "Question",
      "name": "What are the common lab tests?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Some common lab tests include CBC, Urine Routine & Microscopy, KFT, LFT, Blood Sugar Fasting, Lipid Profile, and Thyroid."
      }
    },{
      "@type": "Question",
      "name": "Why choose Redcliffe Labs for lab tests in ${props?.locality ? capitalize(props?.locality.replace("-", " "))+", ":" "}${capitalize(props?.city.replace("-"," "))}?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Besides being packed with advanced diagnostic resources, a team of skilled researchers, and phlebotomists, we offer home sample collection services and more assistance that stand us ahead of others for providing the best lab tests in ${props?.locality ? capitalize(props?.locality.replace("-", " "))+", ":" "}${capitalize(props?.city.replace("-"," "))}."
      }
    },{
      "@type": "Question",
      "name": "Can I book Lab Test at home in ${props?.locality ? capitalize(props?.locality.replace("-", " "))+", ":" "}${capitalize(props?.city.replace("-"," "))}?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, with Redcliffe Labs, you can book a laboratory test in ${props?.locality ? capitalize(props?.locality.replace("-", " "))+", ":" "}${capitalize(props?.city.replace(
          "-",
          " "
        ))} to help you get tested comfortably from the comfort of your home."
      }
    }]
  }
  

  `;

  let structuredpackage = `${JSON.stringify(cmsmeta?.schema)}`;
  let schemaPackageTest = cmsmeta?.schema ? structuredpackage : jsonMeta;

  let defaultOgImage =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg";

  // active city condition

  const filterData = () => {
    if (props?.filtered.length > 0 && props?.filtered[0].is_active) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <>
      <Head>
        {/* // package page meta */}
        {router?.asPath?.includes("package") ? (
          <title>
            {cmsmeta?.meta_title
              ? cmsmeta?.meta_title
              : `Book Affordable Health check-up Packages in
              ${props?.locality ? capitalize(props?.locality.replace("-", " "))+", ":" "}${capitalize(props?.city.replace("-", " "))} at Redcliffe Labs`}
          </title>
        ) : null}

        {router?.asPath?.includes("package") ? (
          <meta
            name="description"
            content={
              cmsmeta?.meta_description
                ? cmsmeta?.meta_description
                : ` Redcliffe Labs is a trusted healthcare service provider in ${props?.locality ? capitalize(props?.locality.replace("-", " "))+", ":" "}${capitalize(props?.city.replace("-", " "))}
                offering vital health checkup packages for all age groups. Book preventive health packages with doorstep sample collection and free report consultations.`
            }
          />
        ) : null}

        {/* tests page meta */}

        {router?.asPath?.includes("tests") ? (
          <title>
            {cmsmeta?.meta_title
              ? cmsmeta?.meta_title
              : `Book Lab Test in ${props?.locality ? capitalize(props?.locality.replace("-", " "))+", ":" "}${capitalize(props?.city.replace("-", " "))} 
              at Best Price - Redcliffe Labs`}
          </title>
        ) : null}

        {router?.asPath?.includes("tests") ? (
          <meta
            name="description"
            content={
              cmsmeta?.meta_description
                ? cmsmeta?.meta_description
                : `Looking for High-End Lab Test in ${props?.locality ? capitalize(props?.locality.replace("-", " "))+", ":" "}${capitalize(props?.city.replace("-", " "))}? 
                At Redcliffe Labs, we offer health tests at an affordable price with 100% accurate reports. Free Report Consultation Available!`}
          />
        ) : null}

        {router?.asPath?.includes("tests") ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: schemaPackageTest,
            }}
          ></script>
        ) : null}

        <link
          rel="canonical"
          href={`https://redcliffelabs.com${router.asPath}`}
        />
        {cmsmeta?.meta_keyword && (
          <meta name="keyword" content={cmsmeta?.meta_keyword} />
        )}
        {cmsmeta?.og_tag?.title && (
          <meta property="og:title" content={cmsmeta?.og_tag?.title} />
        )}
        {cmsmeta?.og_tag?.site && (
          <meta property="og:site_name" content={cmsmeta?.og_tag?.site} />
        )}
        {cmsmeta?.og_tag?.url && (
          <meta property="og:url" content={cmsmeta?.og_tag?.url} />
        )}
        {cmsmeta?.og_tag?.description && (
          <meta
            property="og:description"
            content={cmsmeta?.og_tag?.description}
          />
        )}
        {cmsmeta?.og_tag?.type && (
          <meta property="og:type" content={cmsmeta?.og_tag?.type} />
        )}

        <meta
          property="og:image"
          content={cmsmeta?.og_tag?.image ?? defaultOgImage}
        />

        {cmsmeta?.twitter_card?.card && (
          <meta name="twitter:card" content={cmsmeta?.twitter_card.card} />
        )}
        {cmsmeta?.twitter_card?.site && (
          <meta name="twitter:site" content={cmsmeta?.twitter_card.site} />
        )}
        {cmsmeta?.twitter_card?.title && (
          <meta name="twitter:title" content={cmsmeta?.twitter_card.title} />
        )}
        {cmsmeta?.twitter_card?.description && (
          <meta
            name="twitter:description"
            content={cmsmeta?.twitter_card.description}
          />
        )}
        {cmsmeta?.twitter_card?.image && (
          <meta name="twitter:image" content={cmsmeta?.twitter_card.image} />
        )}

        {router?.asPath?.includes("package") && cmsmeta?.schema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: structuredpackage,
            }}
          ></script>
        )}
      </Head>

      <Header deviceType={deviceType} />
      <TopSection deviceType={deviceType} new_banners={props?.new_banners} />
      <div className={styles2.banner}>
        <div className={styles2.bannerTxt}>
          {router.asPath.includes("tests") ? (
            <>
              <div className={styles2.citypage_text}>
                <div className={styles2.citypage_container_package_tests}>
                  <h1 className={styles2.citypage_heading_h1}>
                    Book High-End Health Tests <br />
                    <span className={styles2.citypage_heading_h2}>
                      in{" "}
                      <span style={{ textTransform: "capitalize" }}>
                      {props?.locality ? props?.locality.replace("-", " ")+", ":" "}{props?.city.replace("-", " ")}
                      </span>{" "}
                      at Affordable Price
                    </span>
                  </h1>
                </div>
              </div>
            </>
          ) : null}

          {router.asPath.includes("package") ? (
            <>
              <div className={styles2.citypage_text}>
                <div className={styles2.citypage_container_package_tests}>
                  <h1 className={styles2.citypage_heading_h1}>
                    Book High-Quality Affordable <br />
                    <span className={styles2.citypage_heading_h2}>
                      Health check-up packages in{" "}
                      <span style={{ textTransform: "capitalize" }}>
                      {props?.locality ? props?.locality.replace("-", " ")+", ":" "}{props?.city.replace("-", " ")}
                      </span>{" "}
                    </span>
                  </h1>
                </div>
              </div>
            </>
          ) : null}
          {/* {filterData() ? (
            <div onClick={onClickBookYourTestNow} style={{ width: "175px" }}>
              <CityCard
                data={bookNowPackage}
                package_or_tests={"button"}
                packOrTest={packOrTest}
              />
            </div>
          ) : (
            <button
              className={style4.inActiveBookButton}
              onClick={() => {
                setModalOpen(!modalOpen);
              }}
            >
              Book Now
            </button>
          )} */}
        </div>
      </div>

      {filterData() && (
        <div className={style4.backBlue}>
          <p className={style4.healthpackage_filter}>
            Top Selling{" "}
            <span style={{ textTransform: "capitalize" }}>
              {packOrTest === "package" ? "packages" : "Tests"}
            </span>{" "}
            in{" "}
            <span style={{ textTransform: "capitalize" }}>
            {props?.locality ? props?.locality.replace("-", " ")+", ":" "}{props?.city.replace("-", " ")}
            </span>
          </p>
          {deviceType === "mobile" ? (
            <div
              className={packageListing.filterButton}
              onClick={openFilterSlider}
            >
              Filter
              <BiFilterAlt
                style={{
                  marginLeft: "5px",
                  fontSize: "20px",
                }}
              />
            </div>
          ) : null}
        </div>
      )}

      {filterData() && (
        <div className="allPackages bg_dark">
          <SwipeableDrawer
            anchor="bottom"
            open={filterSlider}
            onClose={closeFilterSlider}
            onOpen={openFilterSlider}
            sx={{
              "& .MuiDrawer-paper": {
                borderRadius: getDrawerBorderRadius(),
              },
            }}
          >
            <div className={packageListing.filterSlider}>
              <SearchHere
                allFilters={allFilters}
                setAllFilters={setAllFilters}
                setFilter={setFilter}
                setBodyFilter={setBodyFilter}
                closeFilterSlider={closeFilterSlider}
                callApi={getApiData}
                setPage={setPage}
                setPackCategory={setPackCategory}
                packOrTest={packOrTest}
                setPackOrTest={setPackOrTest}
                city={props?.city}
              />
            </div>
          </SwipeableDrawer>

          <div className={packageListing.mainContainer}>
            <div
              style={
                scWidth < 720
                  ? { width: "0%", display: "none" }
                  : { width: "25%" }
              }
            >
              <div className={packageListing.filter}>
                <SearchHere
                  allFilters={allFilters}
                  setAllFilters={setAllFilters}
                  callApi={getApiData}
                  setFilter={setFilter}
                  setBodyFilter={setBodyFilter}
                  closeFilterSlider={closeFilterSlider}
                  setPage={setPage}
                  setPackCategory={setPackCategory}
                  packOrTest={packOrTest}
                  setPackOrTest={setPackOrTest}
                  city={props?.city}
                />
              </div>
              {/* <div className={packageListing.MobileViewFilters}>
          <MobileViewFilters />
        </div> */}
            </div>

            <div
              style={scWidth > 720 ? null : { width: "100%" }}
              className={packageListing.cards_div}
            >
              <p className={style4.healthpackage_filter2}>
                Top Selling{" "}
                <span style={{ textTransform: "capitalize" }}>
                  {packOrTest === "package" ? "packages" : "Tests"}
                </span>{" "}
                in{" "}
                <span style={{ textTransform: "capitalize" }}>
                {props?.locality ? props?.locality.replace("-", " ")+", ":" "}{props?.city.replace("-", " ")}
                </span>
              </p>
              <div className={style4.gridCard_container}>
                <div className={style4.gridCard}>
                {filterPackagesLoading === false ? (
                  <>
                    {filterPackages?.count > 0 ? (
                      filterPackages &&
                      filterPackages?.results &&
                      filterPackages?.results.map((values, index) => {
                        const cardData = {
                          id: values.id,
                          name: values.name,
                          package_price: values.package_price,
                          offer_price: values.offer_price,
                          parameter: values.parameter,
                          discount: values.discount,
                          parameter: values.parameter,
                          package_or_tests: "package",
                          slug: values.slug,
                          ...values,

                          package_price: values.package_price,
                          inCart: isAlreadyInCart(values.id),
                        };
                        return (
                          <PackageCard
                            key={values.id + "-" + index}
                            id={"additional-card" + index}
                            packageDetails={values}
                            filtered={props.filtered}
                          />
                        );
                      })
                    ) : (
                      <h1>Packages/Tests not available</h1>
                    )}
                  </>
                ) : (
                  <div>
                    <Loader />
                  </div>
                )}
                </div>
              </div>
              <div className={packageListing.pagination_btn_div}>
                <Stack spacing={2}>
                  <Pagination
                    // variant="outlined"
                    // shape="rounded"
                    count={Math.ceil(filterPackages?.count / 8)}
                    className={packageListing.pagination}
                    // color="primary"
                    page={page}
                    size="medium"
                    onChange={handleChange}
                  />
                </Stack>
              </div>
            </div>
          </div>
          <Modal
            closeOnEsc={true}
            classNames={{ modal: `${styles1.modal}` }}
            open={openCheckoutModal}
            onClose={() => setOpenCheckoutModal(false)}
            center
          >
            <div className={styles1.modalContent}>
              <h2 className={styles1.modalHead}>Cart Not Empty?</h2>

              <span className={styles1.cnfMsg}>
                You have pending items in your cart for different location?
              </span>

              <div className={styles1.modalBtn}>
                <button
                  className={styles1.modalBtnConf}
                  onClick={() => {
                    router.push("/cart");
                  }}
                  style={{ width: "150px" }}
                >
                  Checkout My Cart
                </button>
                <button
                  className={styles1.modalBtnNo}
                  // style={{ width: "170px" }}
                  onClick={() => setOpenCheckoutModal(false)}
                >
                  Keep Browsing
                </button>
              </div>
            </div>
          </Modal>
        </div>
      )}

      <div>
        {/* <ContentLight
          citySelected={
            props?.filtered.length > 0
              ? props?.filtered[0].display_name
              : city ?? "Delhi"
          }
          cmsdata={cmsmeta}
        /> */}
        <PresenceDiv cityArray={cityData} />
        <MyHealth />
        {deviceType == "mobile" && <LocateNearLab />}
      </div>

      <CartBottomStrip />
      <BreadCrumbs/>
      <Footer />
      <CallBackModal
        callbackDrawer={modalOpen}
        closecallbackDrawer={() => setModalOpen(false)}
      />
    </>
  );
}

export async function getServerSideProps(context) {
  const citySlugFromUrl = context.params.city;
  const resolvedUrl = context.resolvedUrl;
  const localityFromURL = context.params.locality.toLowerCase();

  if (citySlugFromUrl.split("_").length > 1) {
    return {
      redirect: {
        destination: `/${citySlugFromUrl.split("_").join("-")}/package`,
        permanent: false,
      },
    };
  }

  if (containsUppercase(citySlugFromUrl)) {
    return {
      redirect: {
        destination: `/${citySlugFromUrl.toLowerCase()}/package`,
        permanent: false,
      },
    };
  }
  const browsingCity = citySlugFromUrl.split("-").map(capitalize).join("_");
  const coreCityData = unwrapResult(await store.dispatch(fetchCityCore()));
  const filtered = coreCityData.filter(
    (item) => item.display_name === browsingCity
  );
  const coreLocalityData = unwrapResult(
    await store.dispatch(fetchLocalityCore())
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
    if (citySlugFromUrl.split("_").length > 1) {
      return {
        redirect: {
          destination: `/${citySlugFromUrl.split("_").join("-")}/package`,
          permanent: false,
        },
      };
    }

    const localityCheck = checkForLocality(localityFromURL);
    if(localityCheck) {
      return localityCheck
    }
    // const citiesResp = unwrapResult(await store.dispatch(fetchCity()));
    // convert city name to lower case and replace space underscore & hyphen with space
    // const citiesSlug = citiesResp.cities?.map(getSlug);
    const options = {
      headers: {
        Authorization: `bearer  ${process.env.CMS_TOKEN_BC}`,
        "Content-Type": "application/json",
      },
    };

    const cmsdata = await fetch(`${process.env.CMS_URL}/api/slugs/?[filters][slug][$eq]=${resolvedUrl}`, options).then((res) => res.json());

    //Banner Data
    const new_bannersData = await fetch(`${process.env.CMS_URL}/api/new-home-page-banners/?populate=%2A&[filters][name][$eq]=${context?.params?.city}&[filters][name][$eq]=default`, options).then((res) => res.json());

    const new_banners = new_bannersData?.data?.map((imgObj) => {
      return {
        link: imgObj?.attributes?.link ?? "",
        link_type: imgObj?.attributes?.link_type ?? "",
        valid_till: imgObj?.attributes?.valid_till ?? "",
        name: imgObj?.attributes?.name ?? "",
        order: imgObj?.attributes?.order ?? "",
        background_color: imgObj?.attributes?.background_color ?? "",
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

    if (
      cmsdata?.data?.length &&
      cmsdata?.data[0]?.attributes?.redirect_code === "301"
    ) {
      if (cmsdata?.data[0]?.attributes?.redirect_url) {
        return {
          redirect: {
            destination: `${cmsdata?.data[0]?.attributes?.redirect_url}`,
            permanent: true,
          },
        };
      }
    }

    return {
      props: {
        city: context?.params?.city,
        cmsdata: cmsdata?.data?.length ? cmsdata.data[0]?.attributes : null,
        filtered: filtered,
        new_banners: new_banners,
        locality: localityFromURL
      },
    };
  } else {
    return {
      notFound: true,
    };
  }
}

export default HealthPackage;
