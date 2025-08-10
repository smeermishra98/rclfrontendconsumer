import React, { useState, useEffect } from "react";
import Image from "next/legacy/image";

// styles
import styles from "./prescriptionImgPreview.module.css";

// External Assests
import { Modal } from "@mui/material";
import Box from "@mui/material/Box";
import Carousel from "react-multi-carousel";
import CrossIcon from "../../../assets/svg/crossIconDownloaded.svg";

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
    <button
      className={`${styles.carouselCustomDotButton} ${
        active ? styles.carouselCustomDotButtonActive : ""
      }`}
      onClick={() => onClick()}
    />
  );
};

const ModalDetails = ({ setOpenPreviewModal, prescriptioinImages }) => {
  const responsive = {
    desktop: {
      breakpoint: { max: 2560, min: 0 },
      items: 1,
    },
  };

  let filePreviewImg = {
    pdf: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/e225ded4-1080-40dd-9310-b913cc6f1f0d.svg",
    docx: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a07aa792-ebe7-4ee5-8d53-db13f12a5d4c.svg",
    doc: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a07aa792-ebe7-4ee5-8d53-db13f12a5d4c.svg",
  };

  const checkFileType = (fileName) => {
    let extension = fileName?.slice(fileName.lastIndexOf(".") + 1);
    return extension;
  };

  let fileTypeRegex = /^((pdf)|(docx)|doc)$/;

  return (
    <>
      <div className={styles.presImgPreviewModal} id="presImgPrev_modal">
        <CrossIcon
          className={styles.previewModal__crossIcon}
          onClick={() => setOpenPreviewModal(false)}
        />
        <Carousel
          swipeable={true}
          draggable={true}
          showDots={prescriptioinImages.length === 1 ? false : true}
          responsive={responsive}
          // ssr={false}
          deviceType="desktop"
          infinite={false}
          autoPlay={false}
          shouldResetAutoplay={true}
          rewind={true}
          rewindWithAnimation={true}
          autoPlaySpeed={5000}
          transitionDuration={500}
          arrows={false}
          containerClass={styles.carouselCont}
          dotListClass={styles.carouselDotCont}
          itemClass={styles.carouselItem}
          customDot={<CarouselCustomDot />}
        >
          {prescriptioinImages.map((banner, index) => {
            return fileTypeRegex.test(checkFileType(banner)) ? (
              <div className={styles.presFilePreview}>
                <a target="_blank" href={banner} rel="noopener noreferrer">
                  <div className={styles.presFilePreview__container}>
                    <Image
                      src={filePreviewImg[checkFileType(banner)]}
                      alt="file preview"
                      width={60}
                      height={114}
                      layout="responsive"
                    />
                  </div>
                  <span className={styles.presFilePreview__msg}>Click For View</span>
                </a>
              </div>
            ) : (
              <div className={styles.presImgPreview}>
                <Image
                  className={styles.image}
                  src={banner}
                  width={595}
                  height={842}
                  layout="intrinsic"
                  key={index}
                  alt="Prescriptions Images"
                />
              </div>
            );
          })}
        </Carousel>
      </div>
    </>
  );
};

const PrescriptionImgPreview = ({
  openPreviewModal,
  setOpenPreviewModal,
  prescriptioinImages,
}) => {
  //  handling Screen Size Change
  const [windowWidth, setWindowWidth] = useState(480);
  useEffect(() => {
    setWindowWidth(window.screen.width);
  }, []);

  // Modal Styles
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: windowWidth > 720 ? 595 : 300,
    outline: "none",
  };

  return (
    <Modal
      open={openPreviewModal}
      onClose={() => setOpenPreviewModal(false)}
      aria-labelledby="previewImgPres-modal-title"
      aria-describedby="previewImgPres-modal-description"
    >
      <Box sx={style}>
        <ModalDetails
          setOpenPreviewModal={setOpenPreviewModal}
          prescriptioinImages={prescriptioinImages}
        />
      </Box>
    </Modal>
  );
};

export { PrescriptionImgPreview as default, ModalDetails };
