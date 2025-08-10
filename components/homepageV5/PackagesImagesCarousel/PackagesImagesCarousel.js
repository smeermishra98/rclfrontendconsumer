import Image from "next/image";
import axios from "axios";
import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useSelector } from "react-redux";
import { getCity } from "../../../src/slice/citySlice";
import styles from "./PackageImage.module.css";
import Link from "next/link";

const CommonCarousel = dynamic(
  () => import("../../CommonCarousel/CommonCarousel"),
  { ssr: true }
);

const PackagesImagesCarousel = ({ deviceType, data: { head, packages } }) => {
  const city = useSelector(getCity);
  const getHref = (link, link_type) => {
    if (link_type === "test")
      return `/${city
        .toLowerCase()
        .replaceAll("_", "-")
        .replaceAll(" ", "-")}/tests/${link}`;
    if (link_type === "package")
      return `/${city
        .toLowerCase()
        .replaceAll("_", "-")
        .replaceAll(" ", "-")}/package/${link}`;
    return link;
  };

  const getWidth = () => {
    if (deviceType === "mobile") return 320;
    return 360;
  };

  const getHeight = () => {
    if (deviceType === "mobile") return 160;
    return 180;
  };

  const getCmsData = async () => {
    const options = {
      headers: {
        Authorization: `bearer ${process.env.CMS_TOKEN_BC}`,
      },
    };
    const res = await axios.get(
      `${process.env.CMS_URL}/api/promotional-package-banners/?populate=%2A&sort[0]=order%3Aasc`,
      options
    );
    return res;
  };

  useEffect(() => {
    getCmsData().then((data) => {
      const arr = [];

      if (data?.data?.data) {
        data?.data?.data.map((item, index) => {
          const data = {
            item_id: item.attributes.link,
            item_name: item.name,
            index: index + 1,
            item_brand: "Redcliffe labs",
            item_category: item.attributes.link_type,
            promotion_id: "pid_family_package_banner",
            promotion_name: "family_package_banner",
          };

          arr.push(data);
        });
      }

      gtag("event", "view_promotion", {
        creative_name: "family_package_banner",
        creative_slot: "family_package_banner_1",
        promotion_id: "pid_family_package_banner",
        promotion_name: "family_package_banner",
        items: arr,
      });
    });
  }, []);

  // banner click gtag event
  const gtagEvent = (link, name, link_type, index) => {
    const newIndex = index + 1;

    gtag("event", "select_promotion", {
      creative_name: "homepage_top_banner",
      creative_slot: `homepage_top_banner_${index}`,
      promotion_id: "pid_homepage_top_banner",
      promotion_name: "homepage_top_banner",
      items: [
        {
          item_id: link,
          item_name: name,
          index: newIndex,
          item_brand: "Redcliffe labs",
          item_category: link_type,
          promotion_id: "pid_homepage_top_banner",
          promotion_name: "homepage_top_banner",
        },
      ],
    });

    gtag("event", "rcl_family_package_detail_click", {
      name: name,
    });

    window.Moengage?.track_event("rcl_family_package_detail_click", {
      name: name,
    });
  };

  return (
    <section className={`${styles.topSection_web} ${styles.topSection_mob}`}>
      <h2 className={styles.tophealthpackage_heading}>{head}</h2>

      <div className={`${styles.tophealthpackage_container} main-container`}>
        {deviceType === "desktop" ? (
          <CommonCarousel top={-38} right={30}>
            {packages.map((data, index) => {
              return (
                <Link
                  key={index}
                  href={getHref(data?.link, data?.link_type)}
                  className={styles.tophealthpackage_anchorWrapper}
                  passHref
                  onClick={() =>
                    gtagEvent(data?.link, data?.name, data?.link_type, index)
                  }
                >
                  <Image
                    src={data?.image}
                    className={styles.familyimage}
                    alt={data.name}
                    width={getWidth()}
                    height={getHeight()}
                    quality={100}
                    priority
                    loading="eager"
                  />
                </Link>
              );
            })}
          </CommonCarousel>
        ) : (
          packages.map((data, index) => {
            return (
              <div className={styles.tophealthpackage_image} key={index}>
                <Link
                  key={index}
                  href={getHref(data?.link, data?.link_type)}
                  className={styles.tophealthpackage_anchorWrapper}
                  passHref
                  onClick={() =>
                    gtagEvent(data?.link, data?.name, data?.link_type, index)
                  }
                >
                  <Image
                    src={data?.image}
                    className={styles.familyimage}
                    alt={data.name}
                    width={getWidth()}
                    height={getHeight()}
                    quality={100}
                    priority
                    loading="eager"
                  />
                </Link>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};

export default PackagesImagesCarousel;
