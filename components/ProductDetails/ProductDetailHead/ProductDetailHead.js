import React from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import { getCity } from "../../../src/slice/citySlice";
import { capitalize } from "../../../common";
import styles from "./ProductDetailHead.module.scss";
import { useDeviceType } from "../../../customHooks";

// reusable components

const ProductDetailHead = ({
  details,
  showCity,
  cmsMeta,
  title,
  showPackageDetailsDrawer,
  locality
}) => {
  const router = useRouter();
  const city = useSelector(getCity);
  const deviceType = useDeviceType();

  // getting product URL
  const getProductURL = (link, link_type) => {
    if (link_type)
      return `${locality ? "/"+
        locality.toLowerCase()
        .replaceAll("_", "-")
        .replaceAll(" ", "-")+"/":"/"}${city
        .toLowerCase()
        .replaceAll("_", "-")
        .replaceAll(" ", "-")}/${link_type === "package" ? "package" : "tests"
        }/${link}`;
    return `/${link}`;
  };

  const renderHeading = () => {
    if (
      router.asPath?.includes("/tests") ||
      router.asPath?.includes("/package") ||
      router.asPath?.includes("/checkout") ||
      router.asPath?.includes(`/${city?.toLowerCase()}`)
    ) {
      return details?.name;
    } else if (router.pathname === "/[city]") {
      return cmsMeta?.meta_title || details?.name;
    } else return details?.name;
  };

  return (
    <>
      <div className={styles.product__head}>
        <h1
          className={styles.product__head__name}
          onClick={() => {
            if (!(sessionStorage.getItem('booking-edit') && deviceType === 'mobile'))
              router.push(getProductURL(details?.slug, details?.package_or_test))
          }}
          style={{
            pointerEvents: showPackageDetailsDrawer ? "all" : "none",
            cursor: showPackageDetailsDrawer ? "pointer" : "unset",
          }}
        >
          {renderHeading()?.startsWith("Recommendation Package")
            ? "Your Special Package"
            : renderHeading()}

          {showCity && ` in ${router?.query?.locality ? router?.query?.locality.split("-").map(capitalize).join(" ")+", ":" "}${router?.query?.city.split("-").map(capitalize).join(" ")}`}
        </h1>
        <div className={styles.product__head__price}>
          <span className={styles.product__head__price__offerPrice}>
            &#8377;
            {details?.package_city_prices
              ? details?.package_city_prices.offer_price
              : details?.offer_price}
          </span>
          {(details?.package_city_prices
            ? details?.package_city_prices.offer_price
            : details?.offer_price) !==
            (details?.package_city_prices
              ? details?.package_city_prices.package_price
              : details?.package_price) && (
              <span className={styles.product__head__price__mainPrice}>
                &#8377;
                {details?.package_city_prices
                  ? details?.package_city_prices.package_price
                  : details?.package_price}
              </span>
            )}
        </div>
      </div>
    </>
  );
};

export default ProductDetailHead;
