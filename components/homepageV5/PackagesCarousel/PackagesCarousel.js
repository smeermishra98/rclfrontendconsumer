import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import { useCart } from "../../../src/providers/cart";
import { useDeviceType, useLoggedIn } from "../../../customHooks";
// import moment from "moment";
import { CircularProgress } from "@mui/material";
import PackageDetailsDrawer from "../../packageDetailsDrawer/packageDetailsDrawer";
import ShimmerCard from "../../shimmerCard/shimmerCard";
// import UpgradeCard from "../../UpsellV2/UpgradeCard/UpgradeCard";
import UpgradeCardDetails from "../../UpsellV2/UpgradeDrawer/UpgradeDrawer";
import dynamic from "next/dynamic";
import { ripple } from "../../../shared/utils";
import { extractNumbersAndUnitsFromString } from "../../../shared/utils/extractNumbersAndUnitsFromString";
import ScansForm from "../../ScansForm/ScansForm";
import { getCity } from "../../../src/slice/citySlice";

// helper functions
import { productDiscount } from "../../../helperFunctions/getProductDiscount";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import * as styles from "./PackagesCarousel.module.css";
import { getLeadSource } from "../../../helperFunctions/getLeadSource";

const CommonCarousel = dynamic(
  () => import("../../CommonCarousel/CommonCarousel"),
  { ssr: false, loading: () => <ShimmerCard forceShimmer={true} /> }
);

const PackageCard = ({
  packageDetails,
  id,
  packageCardObserver,
  viewIn,
  filtered,
  page,
  suggested,
}) => {
  const router = useRouter();
  const isLoggedIn = useLoggedIn();
  const city = useSelector(getCity);
  const { cart, addPackageToCart, loading, upgradePackage, addOnPackage } =
    useCart();
  const [packageLoading, setPackageLoading] = useState(false);
  // const [upgradeDrawer, setUpgradeDrawer] = useState(false);
  const [upgradeDetailDrawer, setUpgradeDetailDrawer] = useState(false);
  const [showPackageDetailsDrawer, setShowPackageDetailsDrawer] =
    useState(false);
  const isMobile = useDeviceType() === "mobile";
  const [showLeadform, setShowLeadform] = useState(false);

  // index of card
  const index = id?.substring(id?.length - 2);

  const isPackageInCart = useMemo(() => {
    for (let index = 0; index < cart.length; index++) {
      const cartItem = cart[index];
      if (packageDetails?.id === cartItem?.product?.package?.id) return true;
    }
    return false;
  }, [cart]);

  useEffect(() => {
    if (packageCardObserver) {
      let ele = document.getElementById(id);
      ele && packageCardObserver?.observe(ele);
    }

    return () => {
      if (packageCardObserver) {
        let ele = document.getElementById(id);
        ele && packageCardObserver?.unobserve(ele);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [packageCardObserver]);

  useEffect(() => {
    if (packageLoading && !loading) {
      setPackageLoading(false);
      // router.push("/checkout");
    }
  }, [loading]);

  const packageNameClickHandler = (e) => {
    if (page === "healthy_heart") {
      router.push(`/cms-lp/${packageDetails?.slug}`);
    } else {
      ripple(e, 250);
      // let packOrTest = packageDetails?.package_or_test === 'package' ? 'package' : 'tests';
      // router.push("/" + stringToURL(citySel) + "/" + packOrTest + "/" + packageDetails?.slug)

      const packageDetailsForCategories =
        packageDetails?.category_for_web?.reduce((prev, cur, i) => {
          return { ...prev, [`item_category${i + 2}`]: cur?.name ?? null };
        }, {});

      if (viewIn === "recentlyViewed") {
        const cardData = {
          item_id: packageDetails?.id,
          item_name: packageDetails?.name,
          discount: packageDetails?.discount,
          index: index,
          item_brand: "Redcliffe labs",
          item_category: packageDetails?.package_or_test,
          item_list_id: "recentlyViewed",
          item_list_name: "Recently Viewed",
          ...packageDetailsForCategories,
          price: packageDetails?.package_city_prices
            ? packageDetails?.package_city_prices?.offer_price
            : packageDetails?.offer_price,
        };
        gtag("event", "select_item", {
          items: [cardData],
        });
      }
      setShowPackageDetailsDrawer(true);

      //handle GA events for opening the pdp drawer in package selector
      if (router?.asPath?.includes("/recommendation/suggest-package")) {
        try {
          gtag("event", "pkg_pdp_page", {
            page_title: "Package Selector",
          });
        } catch {}
      }
    }
  };

  // tat time of package/test
  const getTatTime = () => {
    return (
      packageDetails?.package_city_prices?.tat_time ?? packageDetails?.tat_time
    );
  };

  const tatTime =
    packageDetails?.package_city_prices?.tat_time ||
    packageDetails?.tat_time ||
    "";
  const reportsIn = extractNumbersAndUnitsFromString(tatTime);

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

  const bookButtonHandler = () => {
  
    if (isPackageInCart) {
      router.push("/checkout");
      return;
    }

    if (packageDetails?.best_package_app) {
      setShowLeadform(true);
      return;
    }

    if (page === "healthy_heart" && window !== undefined) {
      router.push(`/cms-lp/${packageDetails?.slug}`);
    } else {
      if (packageDetails?.upgrade && !suggested && !checkUpgradeIsInCart()) {
        setUpgradeDetailDrawer(true);
      }
      addPackageToCart(
        packageDetails,
        !window.location.pathname.includes("/recommendation")
      );
      isLoggedIn ? setPackageLoading(true) : null;

      //handle GA events for book btn on recomm. package card in package selector
      if (router?.asPath?.includes("/recommendation/suggest-package")) {
        try {
          gtag("event", "pkg_add_to_cart", {
            page_title: "Package Selector",
          });
        } catch {}
      }
    }
  };

  const getProductURL = (link, link_type) => {
    if (link_type)
      return `/${city
        .toLowerCase()
        .replaceAll("_", "-")
        .replaceAll(" ", "-")}/${
        link_type === "package" ? "package" : "tests"
      }/${link}`;
    return link;
  };

  //------------------------------Event-------------------------
  const pdpDrawerClickEvent = () => {
    window?.gtag("event", "rcl_package_name_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      package_name: packageDetails?.name
    });

    window?.Moengage?.track_event("rcl_package_name_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      package_name: packageDetails?.name
    });
  }

  const pdpClickEvent = () => {
    window?.gtag("event", "rcl_package_details_view", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      package_name: packageDetails?.name
    });

    window?.Moengage?.track_event("rcl_package_details_view", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      package_name: packageDetails?.name
    });
  }

  const bookButtonClickEvent = () => {
    if (isPackageInCart) {
      window?.gtag("event", "rcl_goto_cart_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`,
        package_name: packageDetails?.name
      });

      window?.Moengage?.track_event("rcl_goto_cart_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`,
        package_name: packageDetails?.name
      });
    // } else {
    //   window?.gtag("event", "add_to_cart", {
    //     item_id: packageDetails?.id,
    //     quantity : '1',
    //     item_name: packageDetails?.name,
    //     purchaseDate: moment(new Date()).format("YYYY-MM-DD"),
    //     currency : 'INR',
    //     price : Number(packageDetails?.package_city_prices?.offer_price ?? packageDetails?.offer_price ?? 0) ,
    //     screen_name: `https://redcliffelabs.com${router?.asPath}`
    //   });

    //   window?.Moengage?.track_event("add_to_cart", {
    //     item_id: packageDetails?.id,
    //     quantity : '1',
    //     item_name: packageDetails?.name,
    //     purchaseDate: moment(new Date()).format("YYYY-MM-DD"),
    //     currency : 'INR',
    //     price : Number(packageDetails?.package_city_prices?.offer_price ?? packageDetails?.offer_price ?? 0) ,
    //     screen_name: `https://redcliffelabs.com${router?.asPath}`
    //   });
    }
  }

  return (
    <>
      <div id={id} className={styles.packageCard}>
        <div className={styles.packageCardTop}>
          <div
            className={styles.packageNameWrapper}
            onClick={()=>{pdpDrawerClickEvent(),packageNameClickHandler()}}
          >
            <div className={styles.packageName}>{packageDetails?.name}</div>
            {page !== "healthy_heart" && <ExpandMoreIcon />}
          </div>
          <div className={styles.packageCardTopLeft}>
            {tatTime && (
              <p>
                Reports in &nbsp;
                <span>
                  {reportsIn?.length > 0
                    ? (reportsIn[0]?.number ?? "") +
                      " " +
                      (reportsIn[0]?.unit ?? "")
                    : packageDetails?.tat_time}
                </span>
              </p>
            )}
            {packageDetails?.parameter > 0 ? (
              <p>
                {packageDetails?.parameter > 1 ? "Parameters" : "Parameter"}
                &nbsp;
                <span>{packageDetails?.parameter}</span>
              </p>
            ) : null}
          </div>
        </div>
        {(packageDetails?.details || packageDetails?.description) && (
          <div
            className={styles.packageCardMid}
            onClick={() => {
              pdpClickEvent();
              if (page === "healthy_heart") {
                router.push(`/cms-lp/${packageDetails?.slug}`);
              } else {
                router.push(
                  getProductURL(
                    packageDetails?.slug,
                    packageDetails?.package_or_test
                  )
                );
              }
            }}
          >
            {packageDetails?.details
              ? packageDetails?.details
              : packageDetails?.description}
          </div>
        )}
        <div className={styles.packageCardBottom}>
          <div>
            <div className={styles.packagePrice}>
              <span className={styles.packagePrice__offerPrice}>
                ₹
                {packageDetails?.package_city_prices?.offer_price ??
                  packageDetails?.offer_price}
              </span>
              {(packageDetails?.package_city_prices?.offer_price ??
                packageDetails?.offer_price) !==
                (packageDetails?.package_city_prices?.package_price ??
                  packageDetails?.package_price) && (
                <span className={styles.packagePrice__mainPrice}>
                  ₹
                  {packageDetails?.package_city_prices?.package_price ??
                    packageDetails?.package_price}
                </span>
              )}
            </div>
            <div className={styles.horizontalLine}></div>
            {productDiscount(packageDetails) > 0 && (
              <div className={styles.packageRedcash}>
                <span>{productDiscount(packageDetails)}% off</span>
                <span>for a limited period</span>
              </div>
            )}
          </div>
          {page === "healthy_heart" ? (
            <button
              id={id + "-" + "book"}
              className={styles.bookButton}
              style={{
                backgroundColor: isPackageInCart ? "#31CCB0" : "#E00646",
              }}
              onClick={bookButtonHandler}
            >
              Book
            </button>
          ) : (
            <button
              id={id + "-" + "book"}
              // disabled={isPackageInCart}
              className={styles.bookButton}
              style={{
                backgroundColor: isPackageInCart ? "#31CCB0" : "#E00646",
                fontSize: packageDetails?.best_package_app
                  ? isMobile
                    ? "12px"
                    : "15px"
                  : "",
              }}
              onClick={()=>{bookButtonClickEvent(),bookButtonHandler()}}
            >
              {isPackageInCart ? (
                "View Cart"
              ) : packageLoading ? (
                <CircularProgress
                  style={{ color: "white" }}
                  thickness={6}
                  size={15}
                />
              ) : packageDetails?.best_package_app ? (
                "Get Info"
              ) : (
                "Book"
              )}
            </button>
          )}
        </div>
      </div>

      {upgradeDetailDrawer && (
        <UpgradeCardDetails
          upgradeDetailDrawer={upgradeDetailDrawer}
          setUpgradeDetailDrawer={setUpgradeDetailDrawer}
          upgradeDetails={packageDetails}
          addPackageToCart={addPackageToCart}
          setShowPackageDetailsDrawer={setShowPackageDetailsDrawer}
        />
      )}
      {/* Package Detail Drawer */}

      <PackageDetailsDrawer
        showPackageDetailsDrawer={showPackageDetailsDrawer}
        setShowPackageDetailsDrawer={setShowPackageDetailsDrawer}
        packageDetails={packageDetails}
        showAdd={true}
        isInCart={isPackageInCart}
        suggested={suggested}
      />
      <ScansForm
        imaging={true}
        callbackDrawer={showLeadform}
        closecallbackDrawer={() => setShowLeadform(false)}
        packageDetails={{
          package_name: packageDetails?.name,
          price: packageDetails?.package_city_prices
            ? packageDetails?.package_city_prices?.offer_price
            : packageDetails?.offer_price,
        }}
        leadSource={getLeadSource(packageDetails)}
      />
    </>
  );
};

const PackagesCarousel = ({ data, deviceType, page }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [packageCardObserver, setPackageCardObserver] = useState(null);
  const clientDeviceType = useDeviceType();

  let device = deviceType || clientDeviceType;

  const observerCallback = (entries) => {
     
    entries.forEach((entry) => {
      // console.log('entry', entry);
      if (entry.intersectionRatio === 1) {
        let index = entry.target?.id?.slice(-1); //breaks if index goes upto is 10 or more.
        // console.log('entry index', index)
        setActiveSlide(Number(index));
      }
    });
  };

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px 0px 0px 0px",
      threshold: 1,
    };

    let observer = new IntersectionObserver(observerCallback, options);
    setPackageCardObserver(observer);

    // let cardEles = document.querySelectorAll(styles.packageCard)
    // cardEles.forEach((cardEle) => {
    //   console.log('cardEle', cardEle);
    //   observer.observe(cardEle)
    // })

    return () => {
      packageCardObserver && packageCardObserver.disconnect();

      // let cardEles = document.querySelectorAll(styles.packageCard)
      // cardEles.forEach((cardEle) => {
      //   observer.unobserve(cardEle)
      // })
    };
  }, []);

  return (
    <section className="main-container" style={{ position: "relative" }}>
      <h2 className={styles.head}>{data?.head}</h2>

      {device === "mobile" ? (
        <div className={styles.carouselContainer} style={{ height: 187 }}>
          {data?.packages?.map((packageDetails, index) => (
            <PackageCard
              key={data?.id + "-" + index}
              id={
                data?.head?.toLowerCase().replace(/\s/g, "-") +
                "-carousel-card-" +
                index.toString().padStart(2, "0")
              }
              packageDetails={packageDetails}
              packageCardObserver={packageCardObserver}
              viewIn="recentlyViewed"
              page={page}
            />
          ))}
        </div>
      ) : (
        <div className={styles.carouselContainer} style={{ height: 256 }}>
          <CommonCarousel>
            {data?.packages?.map((packageDetails, index) => (
              <PackageCard
                key={data?.id + "-" + index}
                id={
                  data?.head?.toLowerCase().replace(/\s/g, "-") +
                  "-carousel-card-" +
                  index.toString().padStart(2, "0")
                }
                packageDetails={packageDetails}
                packageCardObserver={packageCardObserver}
                viewIn="recentlyViewed"
                page={page}
              />
            ))}
          </CommonCarousel>
        </div>
      )}

      {data?.packages?.length > 1 && device === "mobile" ? (
        <div className={styles.carouselDotsContainer}>
          {Array.from(Array(data?.packages?.length ?? 0), () => null)?.map(
            (val, index) => (
              <span
                key={index}
                id={data?.head + "-carousel-dot-" + index}
                className={styles.carouselDots}
                style={{
                  backgroundColor:
                    index === activeSlide ? "#194B79" : "#D9D9D9",
                }}
              />
            )
          )}
        </div>
      ) : null}
    </section>
  );
};

PackagesCarousel.defaultProps = {
  data: {
    head: "Recently Viewed",
    subHead: "",
  },
};

PackageCard.defaultProps = {
  viewIn: "",
};

export { PackagesCarousel as default, PackageCard };
