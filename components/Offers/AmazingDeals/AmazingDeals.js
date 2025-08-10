
import Image from "next/image";
import React  from "react";
import dynamic from "next/dynamic";
import { useSelector } from "react-redux";
import { getCity } from "../../../src/slice/citySlice";
import styles from "./AmazingDeals.module.css";
import Link from "next/link";
import { useDeviceType } from "../../../customHooks";


const CommonCarousel = dynamic(
  () => import("../../CommonCarousel/CommonCarousel"),
  { ssr: true }
);

const AmazingDeals = ({amazingDeals}) => {
  const city = useSelector(getCity);
  const deviceType = useDeviceType();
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

   

  return (
    <section className={`${styles.topSection_web} ${styles.topSection_mob}`}>
      <h2 className={styles.tophealthpackage_heading}>Amazing Deals</h2>

      <div className={`${styles.tophealthpackage_container} main-container`}>
        {deviceType === "desktop" ? (
          <CommonCarousel top={-38} right={30}>
            {amazingDeals.map((data, index) => {
              return (
                <Link
                  key={index}
                  href={getHref(data?.link, data?.link_type)}
                  className={styles.tophealthpackage_anchorWrapper}
                  passHref
                >
                  <Image
                    src={data.web}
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
            amazingDeals.map((data, index) => {
            return (
              <div className={styles.tophealthpackage_image} key={index}>
                <Link
                  key={index}
                  href={getHref(data?.link, data?.link_type)}
                  className={styles.tophealthpackage_anchorWrapper}
                  passHref
                >
                  <Image
                    src={data.web}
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

export default AmazingDeals;
