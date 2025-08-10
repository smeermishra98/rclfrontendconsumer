import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { Drawer } from "@mui/material";
import AddToCart from "../addToCartButton/addToCart";
import { getPackParameters } from "../../src/slice/packageSlice";
import { getCity } from "../../src/slice/citySlice";
import {
  getDrawerAnchor,
} from "../../shared/utils";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import styles from "./packageDetailsDrawer.module.css";
import Image from "next/legacy/image";

const PackageDetails = ({
  setShowPackageDetailsDrawer,
  packageDetails,
  showAdd,
  isInCart,
  name,
}) => {
  const dispatch = useDispatch();
  const ref = useRef(null);
  const router = useRouter();

  const [activeParamId, setActiveParamId] = useState("");

  const packageParams = useSelector(
    (state) => state.packageSlice.packageParams
  );

  const city = useSelector(getCity);

  useEffect(() => {
    packageDetails.id && dispatch(getPackParameters(packageDetails.id));

    const intersectionObserver = () => {
      const observerCallback = (entries, observer) => {};

      // let observer = new IntersectionObserver(observerCallback, {
      //   root:
      // })
    };
  }, []);

  const handleParamNameContainerClick = (e, id) => {
    activeParamId === id ? setActiveParamId("") : setActiveParamId(id);

    // let scrollHeight = e.target.offsetTop;

    // e.target.scrollIntoView({
    //   behavior: "smooth",
    //   block: "end",
    //   inline: "nearest"
    // });
    // // e.target.scrollTo(0, 240);
    // ref.current.scrollTop = scrollHeight;
    // ref.current = e.target;
  };

  // useEffect(() => {
  //   if (activeParamId) {

  //     ref.current.scrollIntoView({
  //       behavior: "smooth",
  //       block: "start",
  //       inline: "nearest"
  //     });
  //   }
  // }, [activeParamId])

  const getTatTime = () => {
    return (
      packageDetails?.package_city_prices?.tat_time ?? packageDetails?.tat_time
    );
  };

  // current path -------------
  let pathName = router.pathname;
  let currentURL = `https://redcliffelabs.com${pathName}`;

  // Packages Prices
  let offerPrice = `${
    packageDetails?.package_city_prices?.offer_price ??
    packageDetails?.offer_price
  }`;

  let packagePrice = `${
    packageDetails?.package_city_prices?.package_price ??
    packageDetails?.package_price
  }`;

  // Discount Percentage
  const getDiscount = () => {
    const discount = 100 - (offerPrice / packagePrice) * 100;
    return Math.floor(discount);
  };
  const [calDiscount] = useState(getDiscount());

  // Current Product URL
  let hostName = window.location.origin;
  let productURL = `${hostName}/${city.toLowerCase()}/${
    packageDetails?.package_or_test === "test" ? "tests" : "package"
  }/${packageDetails?.slug}`;

  // view more details click handle
  const viewMoreDetailsFunc = () => {
    router.push(
      `/${city.toLowerCase()}/${
        packageDetails?.package_or_test === "test" ? "tests" : "package"
      }/${packageDetails?.slug}`
    );
    setShowPackageDetailsDrawer(false);
  };

  const [windowWidth, setWindowWidth] = useState();
  useEffect(() => {
    if (window.screen) {
      setWindowWidth(window.screen.width);
    }
  }, []);

  return (
    <div
      className={styles.packageDetailsContainer}

      // ref={ref}
    >
      <div className={styles.packageDetailsTop}>
        {getDrawerAnchor() !== "right" && <hr className={styles.topLine} />}
        <div className={styles.topBar}>
          <ChevronLeftIcon
            className={styles.backArrow}
            onClick={() => setShowPackageDetailsDrawer(false)}
          />
          <span className={styles.packageDetailsHead}>Product Details</span>
        </div>
      </div>
      <div className={styles.packageDetails}>
        <div className={styles.packageDetailsHeading}>
          <span className={styles.packageDetailsName}>{name}</span>
          {windowWidth < 780 ? (
            <a
              href={`whatsapp://send?text=${productURL}`}
              data-action="share/whatsapp/share"
              target="_blank"
              rel="noreferrer"
            >
              <div className={styles.waIconDiv}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/781cd972-aacb-451d-bf2b-caa8ad2b36c9.svg"
                  alt="Whatsapp"
                  width="27"
                  height="27"
                />
              </div>
            </a>
          ) : null}
        </div>
        <span className={styles.packageDetailsParamCount}>
          Inclusions :{" "}
          {packageDetails.parameter +
            (packageDetails.parameter === 1 ? " Test" : " Tests")}
        </span>
        {(packageDetails?.details || packageDetails?.description) && (
          <p className={styles.packageDetailsDesc}>
            {packageDetails?.details
              ? packageDetails?.details
              : packageDetails?.description}
          </p>
        )}

        <div className={`${styles.packDetailsUSP}`}>
          <div className={styles.uspCard}>
            <div className={styles.uspCardImg}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c2419f74-0d92-4af9-b030-9918f2d78c91.png"
                alt="usp icon"
                width="15"
                height="18"
              />
            </div>
            <p className={styles.packageDetailsParamCount}>
              Fasting{" "}
              <span>
                {packageDetails?.fasting_time
                  ? packageDetails?.fasting_time
                  : "Not Required"}
              </span>
            </p>
          </div>
          {getTatTime() && (
            <div className={styles.uspCard}>
              <div className={styles.uspCardImg}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/754f4735-e9d2-4e08-85fd-fdd75aa2053b.png"
                  alt="usp icon"
                  width="20"
                  height="17"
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
          {packageDetails?.home_collection ? (
            <div className={styles.uspCard}>
              <div className={styles.uspCardImg}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/bec6ad6c-8804-4491-9275-a6cbad99b61c.png"
                  alt="usp icon"
                  width="26"
                  height="17"
                />
              </div>
              <p className={styles.packageDetailsParamCount}>
                Home Collection <span>Available</span>
              </p>
            </div>
          ) : null}
          {packageDetails?.recommended_age &&
          packageDetails?.recommended_age !== "" ? (
            <div className={styles.uspCard}>
              <div className={styles.uspCardImg}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/3b620ed7-dc17-4857-a6aa-9d8609bbd96a.png"
                  alt="usp icon"
                  width="15"
                  height="18"
                />
              </div>
              <p className={styles.packageDetailsParamCount}>
                Age Group <span>{packageDetails?.recommended_age}</span>
              </p>
            </div>
          ) : null}
        </div>
      </div>
      <div className={styles.packDetails_priceBar}>
        <div className={styles.priceBar_left}>
          <span className={styles.packageOfferPrice}>
            Rs. {offerPrice}
            /-
          </span>
          <span className={styles.packagePrice}>
            Rs. {packagePrice}
            /-
          </span>
        </div>
        <div className={styles.priceBar_right}>
          <div className={styles.priceBar_per}>
            <span>{calDiscount}&#37;</span>OFF
          </div>
          {showAdd ? (
            <div className={styles.packageDetailsAdd}>
              <AddToCart
                packDetails={packageDetails}
                isInCart={isInCart}
                onClick={() => setShowPackageDetailsDrawer(false)}
              />
            </div>
          ) : null}
        </div>
      </div>
      {packageParams?.length ? (
        <div className={styles.packageDetailsParamsText}>
          <span className={styles.packageDetailsParamsHead}>
            Test Parameters
          </span>
          <span className={styles.packageDetailsParamsSubHead}>
            Helps you know your test better
          </span>
        </div>
      ) : null}
      {packageParams?.length ? (
        <div className={styles.paramsDetailsContainer}>
          {packageParams.map((param, index) => (
            <div
              key={param?.name + index}
              className={styles.paramDetailContainer}
            >
              <div
                className={styles.paramNameContainer}
                onClick={(e) => handleParamNameContainerClick(e, param?.id)}
              >
                <span className={styles.paramName}>
                  {param?.name +
                    "  " +
                    (param?.package_details?.length > 0
                      ? "(" + param?.package_details?.length + ")"
                      : "")}
                </span>
                {param?.package_details?.length ? (
                  <ExpandMoreIcon
                    className={`${styles.paramDownArrow} ${
                      activeParamId === param.id
                        ? styles.paramDownArrowOpen
                        : ""
                    }`}
                  />
                ) : null}
              </div>
              {activeParamId === param.id && param?.package_details?.length ? (
                <div className={styles.paramDetailNames}>
                  {param.package_details.map((paramDetail, idx) => (
                    <span className={styles.paramDetailName} key={idx}>
                      &bull;&nbsp;{paramDetail?.name}
                    </span>
                  ))}
                </div>
              ) : null}
              {/* {index < packageParams.length - 1 && <Divider />} */}
            </div>
          ))}
        </div>
      ) : null}
      <div
        onClick={() => viewMoreDetailsFunc()}
        className={styles.viewMoreBtnDiv}
      >
        <a className={styles.viewMoreBtn}>View More Details</a>
      </div>
    </div>
  );
};

const PackageDetailsDrawer = ({
  showPackageDetailsDrawer,
  setShowPackageDetailsDrawer,
  packageDetails,
  showAdd,
  isInCart,
  name,
}) => {
  return (
    <Drawer
      open={showPackageDetailsDrawer}
      onClose={() => setShowPackageDetailsDrawer(false)}
      anchor="bottom"
      sx={{
        "& .MuiDrawer-paper": {
          borderRadius: "10px 10px 0 0",
        },
      }}
    >
      <PackageDetails
        setShowPackageDetailsDrawer={setShowPackageDetailsDrawer}
        packageDetails={packageDetails}
        showAdd={showAdd}
        isInCart={isInCart}
        name={name}
      />
    </Drawer>
  );
};

export { PackageDetailsDrawer as default, PackageDetails };
