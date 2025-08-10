// ImageModal.js
import React, { useEffect } from "react";
import Modal from "@mui/material/Modal";
import { Box } from "@mui/material";
import Carousel from "react-multi-carousel";
import Image from "next/image";
import styles from "./imageModal.module.css";
import carousalStyles from "../../CommonCarousel/CommonCarousel.module.scss";
import { IoClose } from "react-icons/io5";

import CarouselRight from "../../../assets/svg/carouselRight.svg";
import CarouselLeft from "../../../assets/svg/carouselLeft.svg";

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

const displayButtonGroup = (deviceType, length) => {
  if (deviceType !== "mobile") {
    switch (deviceType) {
      case "tablet":
        if (length > responsive.tablet.items) return true;
      default:
        if (length > responsive.desktop.items) return true;
    }
    return false;
  }
};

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
          ? carousalStyles.carousel__btn_city
          : carousalStyles.carousel__btnUnactive_city
        : isActive
        ? carousalStyles.carousel__btn
        : carousalStyles.carousel__btnUnactive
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
          ? carousalStyles.carousel__btn_city
          : carousalStyles.carousel__btnUnactive_city
        : isActive
        ? carousalStyles.carousel__btn
        : carousalStyles.carousel__btnUnactive
    }
    aria-label="right-button"
  >
    <CarouselRight />
  </button>
);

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
            ? carousalStyles.carousel__buttonGroup_city
            : carousalStyles.carousel__buttonGroup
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
          buttonColor="#3A8D17"
          
        />
        <CustomRightArrow
          onClick={() => next()}
          isActive={currentSlide + slidesToShow === totalItems ? false : true}
          customArrowsDesign={customArrowsDesign}
          buttonColor= "#3A8D17"
        />
      </div>
    </>
  );
};

const ImageModal = ({ isOpen, handleClose, albums, deviceType }) => {
  useEffect(() => {
    // Dynamically load the third-party CSS file
    import("react-multi-carousel/lib/styles.css")
      .then(() => {
        console.log("Third-party CSS file loaded successfully");
      })
      .catch((error) => {
        console.error("Error loading third-party CSS file:", error);
      });
  }, []);

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: deviceType === "mobile" ? "90vw" : "80vw",
    height: "65vh",
    bgcolor: "transparent",
    overflow: "hidden",
  };

  const responsive = {
    desktop: {
      breakpoint: { max: 1920, min: 1024 },
      items: 1,
      slidesToSlide: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
      slidesToSlide: 1,
    },
  };

  return (
    <>
      <Modal open={isOpen} onClose={handleClose}>
        <Box sx={style}>
          <button className={styles.closeButton} onClick={handleClose}>
            <IoClose />
          </button>
          <div className={styles.carousalContainer}>
            <Carousel
              arrows={false}
              draggable
              responsive={responsive}
              noOfCards = {1}
              infinite
              customButtonGroup={
                deviceType === "mobile" ? null :
                <ButtonGroup
                  top={0}
                  right={0}
                  deviceType={deviceType}
                  length={albums?.length ?? 0}
                  customArrowsDesign={""}
                  buttonColor={""}
                />
              }
            >
              {albums?.map((image, index) => (
                <div key={index} className={styles.modalImageContainer}>
                  <div className={styles.modalImage}>
                    <Image
                      src={image}
                      alt={`image-${index}`}
                      fill
                      style={{ objectFit: "contain", objectPosition: "center" }}
                    />
                  </div>
                </div>
              ))}
            </Carousel>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default ImageModal;
