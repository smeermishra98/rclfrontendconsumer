import React from "react";
import styles from "./ViewPrescription.module.css";
import Modal from "@mui/material/Modal";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Image from "next/image";
import { AiOutlineClose } from "react-icons/ai";
import { useDeviceType } from "../../../customHooks";

function ViewPrescription({ open, setOpen, images }) {
  const handleClose = () => setOpen(false);
  const deviceType = useDeviceType();

  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 1,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  function getExtension(filename) {
    let parts = filename.split(".");
    return parts[parts.length - 1];
  }

  return (
    <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className={styles.carousel__container}>
          <div className={styles.close__icon} onClick={() => setOpen(false)}>
            <AiOutlineClose color="#000000" />
          </div>
          <Carousel
            swipeable={true}
            draggable={true}
            showDots={length === 1 ? false : true}
            responsive={responsive}
            ssr={true}
            deviceType={deviceType}
            infinite={false}
            autoPlay={false}
            transitionDuration={500}
            arrows={true}
          >
            {images?.map((img, index) => (
              <div
                key={index}
                className={styles.image_wrapper}
                id="image_wrapper"
              >
                {getExtension(img) === "pdf" ||
                getExtension(img) === "doc" ||
                getExtension(img) === "docx" ? (
                  <div className={styles.pdf__viewer}>
                    <div className={styles.pdf__image__wrapper}>
                      <Image
                        src={
                          getExtension(img) === "pdf"
                            ? "https://staticcdn.redcliffelabs.com/media/gallary-file/None/8f1eaaf0-0c41-470d-a9bb-46ab475025b0.png"
                            : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c02fcdb4-e0a6-490d-9554-e17b11e2b9f6.png"
                        }
                        alt="pdf"
                        fill
                      />
                    </div>

                    <a href={img} target="_blank" rel="noreferrer">
                      Click here to view file
                    </a>
                  </div>
                ) : (
                  <Image
                    src={img}
                    alt="Prescription"
                    fill
                    style={{
                      objectFit: "contain",
                      objectPosition: "center",
                    }}
                    priority={true}
                  />
                )}
              </div>
            ))}
          </Carousel>
        </div>
      </Modal>
    </div>
  );
}

export default ViewPrescription;
