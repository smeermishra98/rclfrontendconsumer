import Image from "next/image";
import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import styles from "./AwardSection.module.css";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useRouter } from "next/router";

const CommonCarousel = dynamic(
  () => import("../../CommonCarousel/CommonCarousel"),
  { ssr: true }
);

const CarouselCustomDot = ({ onClick, ...rest }) => {
  const {
    onMove,
    index,
    active,
    carouselState: { currentSlide, deviceType, transform, containerWidth },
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

const AwardSection = ({ awards, deviceType ,head}) => {
  const responsive = {
    mobile: {
      breakpoint: { max: 480, min: 0 },
      items: 1,
    },
  };
  const router = useRouter();

  return (
    <>
      <section className={`${styles.topSection_web} ${styles.topSection_mob}`}>
        <h2 className={styles.tophealthpackage_heading}>
          {head}
        </h2>
        <div className={`${styles.tophealthpackage_container} main-container`}>
          {deviceType === "mobile" ? (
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
              itemClass={styles.carouselItem}
              customDot={<CarouselCustomDot />}
            >
              {awards.map((data, index) => (
                <Image
                  key={index}
                  src={data.award_banner}
                  width={500}
                  height={500}
                  alt={data.Title}
                  className={styles.Image}
                  onClick={()=>router.push('/awards')}
                />
              ))}
            </Carousel>
          ) : (
            <>
              <CommonCarousel top={-38} right={30}>
                {awards.map((data, index) => (
                  <Image
                    key={index}
                    src={data.award_banner}
                    width={500}
                    height={500}
                    alt={data.Title}
                    className={styles.Image}
                    onClick={()=>router.push('/awards')}
                  />
                ))}
              </CommonCarousel>
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default AwardSection;