import React from "react";
import styles from "./MainCarousel.module.css";
import Image from "next/legacy/image";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Link from "next/link";

const MainCarousel = (props) => {
  return (
    <div className={styles.mainCaraousel}>
      <Carousel
        autoPlay={true}
        showIndicators={true}
        showArrows={false}
        showStatus={false}
        showThumbs={false}
        interval={2500}
        infiniteLoop={true}
        transitionTime={1000}
        preventMovementUntilSwipeScrollTolerance={true}
        swipeScrollTolerance={150}
      >
        {props?.props?.map((item) => {
          return (
            <>
              <Link
                href={`${
                  item?.package == "" || item?.package === null
                    ? item?.youtube_link
                    : item?.package
                }`}
                passHref
              >
                <a target="_blank" className={styles.anchorWrapper}>
                  <div
                    className={`${styles.cur_pointer} ${styles.carouselImgContainer}`}                    
                  >
                    <Image
                      priority={true}
                      className={styles.carouselItem}
                      width={1250}
                      height={480}
                      src={item?.images?.image}
                      alt={
                        item?.package_info?.name == ""
                          ? item?.name
                          : item?.package_info?.name
                      }
                    />
                  </div>
                </a>
              </Link>
            </>
          );
        })}
      </Carousel>
    </div>
  );
};
export default MainCarousel;
