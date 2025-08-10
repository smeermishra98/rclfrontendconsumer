import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import styles from "./CommonCarousel.module.scss";

import { useDeviceType } from "../../customHooks";

// svg's
import CarouselRight from "../../assets/svg/carouselRight.svg";
import CarouselLeft from "../../assets/svg/carouselLeft.svg"; 

// // custom left right buttons
const CustomLeftArrow = ({
  onClick,
  isActive,
  customArrowsDesign,
  buttonColor,
}) => (
  <button
    onClick={onClick}
    className={
      customArrowsDesign === "two"
        ? isActive
          ? styles.carousel__btn_city
          : styles.carousel__btnUnactive_city
        : isActive
        ? styles.carousel__btn
        : styles.carousel__btnUnactive
    }
    style={{
      left: 0,
      background: buttonColor && isActive ? buttonColor : null,
    }}
    aria-label="left-button"
  >
    <CarouselLeft />
  </button>
);

const CustomRightArrow = ({
  onClick,
  isActive,
  customArrowsDesign,
  buttonColor,
}) => (
  <button
    onClick={onClick}
    style={{
      right: 0,
      background: buttonColor && isActive ? buttonColor : null,
    }}
    className={
      customArrowsDesign === "two"
        ? isActive
          ? styles.carousel__btn_city
          : styles.carousel__btnUnactive_city
        : isActive
        ? styles.carousel__btn
        : styles.carousel__btnUnactive
    }
    aria-label="right-button"
  >
    <CarouselRight />
  </button>
);

const displayButtonGroup = (deviceType, length) => {
  if (deviceType !== "mobile") {
    switch (deviceType) {
      case "tablet":
        if (length > responsive.tablet.items) return true;
      default:
        if (length >= responsive.desktop.items) return true;
    }
    return false;
  }
};

const ButtonGroup = (props) => {
  const {
    next,
    previous,
    goToSlide,
    top,
    right,
    deviceType,
    customArrowsDesign,
    length,
    buttonColor,
    ...rest
  } = props;
  const {
    carouselState: { currentSlide, totalItems, slidesToShow },
  } = rest;

  return (
    <>
      <div
        className={
          customArrowsDesign === "two"
            ? styles.carousel__buttonGroup_city
            : styles.carousel__buttonGroup
        }
        style={{
          top: top + "px",
          right: right + "px",
          display: displayButtonGroup(deviceType, length) ? "block" : "none",
        }}
      >
        <CustomLeftArrow
          isActive={currentSlide === 0 ? false : true}
          onClick={() => previous()}
          customArrowsDesign={customArrowsDesign}
          buttonColor={buttonColor}
        />
        <CustomRightArrow
          onClick={() => next()}
          isActive={currentSlide + slidesToShow === totalItems ? false : true}
          customArrowsDesign={customArrowsDesign}
          buttonColor={buttonColor}
        />
      </div>
    </>
  );
};

// cards count as per breakpoints
let responsive = {
  large_desktop: {
    breakpoint: { min: 1920, max: 4000 },
    items: 3,
    partialVisibilityGutter: 25,
    slidesToSlide: 1,
  },
  desktop: {
    breakpoint: { max: 1920, min: 1100 },
    items: 3,
    partialVisibilityGutter: 25,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1100, min: 600 },
    items: 2,
    partialVisibilityGutter: 80,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 600, min: 0 },
    items: 1,
    partialVisibilityGutter: 50,
    slidesToSlide: 1,
  },
};

const CommonCarousel = ({
  children,
  top,
  right,
  imaging,
  customArrowsDesign,
  noOfCards,
  buttonColor,
  pledgePlay,
  dots
}) => {
  const deviceType = useDeviceType();

  responsive = {
    large_desktop: {
      ...responsive.large_desktop,
      items: noOfCards ? noOfCards : customArrowsDesign === "two" ? 3 : 3,
      partialVisibilityGutter: customArrowsDesign === "two" ? 0 : 25,
    },
    desktop: {
      ...responsive.desktop,
      items: noOfCards ? noOfCards : customArrowsDesign === "two" ? 3 : 3,
      partialVisibilityGutter:
        customArrowsDesign === "esg"
          ? 0
          : customArrowsDesign === "two"
          ? 25
          : 25,
    },
    tablet: {
      ...responsive.tablet,
      items: noOfCards ? 4 : customArrowsDesign === "two" ? 3 : 2,
      partialVisibilityGutter: customArrowsDesign === "two" ? 0 : 25,
    },
    mobile: {
      ...responsive.mobile,
      items: noOfCards ? 2 : customArrowsDesign === "two" ? 1 : 1,
      partialVisibilityGutter: customArrowsDesign === "two" ? 0 : 25,
    },
  };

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

  return (
    <>
      <Carousel
        swipeable={true}
        draggable={true}
        showDots={deviceType === "mobile" || dots? true : false}
        responsive={responsive}
        ssr={true}
        deviceType={deviceType}
        infinite={false}
        autoPlay={pledgePlay ? pledgePlay : false}
        autoPlaySpeed={  pledgePlay ? 2000 :5000}
        transitionDuration={500}
        arrows={false}
        rewind={pledgePlay? true:false}
        renderButtonGroupOutside={true}
        customButtonGroup={
          imaging ? null : (
            <ButtonGroup
              top={top}
              right={right}
              deviceType={deviceType}
              length={children?.length ?? 0}
              customArrowsDesign={customArrowsDesign}
              buttonColor={buttonColor}
            />
          )
        }
        partialVisible={true}
        centerMode={false}
        additionalTransfrom={
          children?.length === responsive[deviceType]?.items
            ? deviceType === "tablet"
              ? -159
              : -74
            : 0
        }
        customDot={deviceType === "mobile" || dots ? <CarouselCustomDot/> : ""}
      >
        {children}
      </Carousel>
    </>
  );
};

CommonCarousel.defaultProps = {
  top: 15,
  right: 30,
  imaging: false,
  customArrowsDesign: "one",
};

export default CommonCarousel;