import Image from "next/legacy/image";
import React from "react";
import Carousel from "react-multi-carousel";
import { useSelector } from "react-redux";
import { getCity } from "../../../src/slice/citySlice";
import styles from "./mobileBanners.module.css";
import 'react-multi-carousel/lib/styles.css';

const CarouselCustomDot = ({ onClick, ...rest }) => {
  const {
    onMove,
    index,
    active,
    carouselState: { currentSlide, deviceType },
  } = rest;
  // const carouselItems = [CarouselItem1, CaourselItem2, CarouselItem3];
  // onMove means if dragging or swiping in progress.
  // active is provided by this lib for checking if the item is active or not.
  return (
    <li>
      <button
        className={`${styles.carouselCustomDotButton} ${
          active ? styles.carouselCustomDotButtonActive : ""
        }`}
        onClick={() => onClick()}
        aria-label="carousel-btn"
      />
    </li>
  );
};

const MobileBanners = ({ banners }) => {
  const responsive = {
    mobile: {
      breakpoint: { max: 480, min: 0 },
      items: 1,
    },
  };

  const city = useSelector(getCity);

  const getHref = (link, link_type) => {
    if (link_type === "test") return `/${city.toLowerCase()}/tests/${link}`;
    if (link_type === "package")
      return `/${city.toLowerCase()}/package/${link}`;
    return link;
  };

  const gtagEvent = (link, name, order) => {
    gtag("event", "homepage_banner_tap", {
      screen_name: "homepage",
      banner_link: link,
      banner_name: name,
      banner: order + 1,
    });
  };

  return (
    <div className={styles.mobileCarousel}>
      <Carousel
        swipeable={true}
        draggable={true}
        showDots={true}
        responsive={responsive}
        ssr={true}
        deviceType="mobile"
        infinite={false}
        autoPlay={false}
        autoPlaySpeed={5000}
        transitionDuration={500}
        arrows={false}
        containerClass={styles.carouselCont}
        // dotListClass={styles.carouselDot}
        itemClass={styles.carouselItem}
        customDot={<CarouselCustomDot />}
        // sliderClass=""
        // className=''
        // renderDotsOutside=''
        // minimumTouchDrag=''
      >
        {banners.map((banner, index) => {
          if (banner.link && banner.link_type) {
            return (
              <a
                key={index}
                href={getHref(banner.link, banner.link_type)}
                target="_blank"
                className={styles.anchorWrapper}
                rel="noreferrer"
                onClick={(e) =>
                  gtagEvent(
                    getHref(banner.link, banner.link_type),
                    banner?.name,
                    index
                  )
                }
              >
                <Image
                  className={styles.image}
                  src={banner.mobile_web}
                  width={banner.mobile_web_image_size.width}
                  height={banner.mobile_web_image_size.height}
                  layout="intrinsic"
                  priority={index < 2 ? true : false}
                  alt={banner?.name}
                  // sizes="(max-width: 480px) 360px, 480px"
                  // sizes="160px"
                  // quality={100}
                  // unoptimized
                />
              </a>
            );
          } else {
            return (
              <Image
                className={styles.image}
                src={banner.mobile_web}
                width={banner.mobile_web_image_size.width}
                height={banner.mobile_web_image_size.height}
                layout="intrinsic"
                priority={index < 2 ? true : false}
                key={index}
                alt={banner?.name}
                // quality={100}
                // unoptimized
                onClick={(e) =>
                  gtagEvent(
                    getHref(banner.link, banner.link_type),
                    banner?.name,
                    index
                  )
                }
              />
            );
          }
        })}
      </Carousel>
    </div>
  );
};
export default MobileBanners;
