import React, { useState } from "react";
import Image from "next/image";
import styles from "./ProductDetailInstructions.module.scss";
import SpecimenInfo from "../../../components/PackageDetails/specimenInfos";
import PdpVideo from "../../PdpVideo/PdpVideo";
import ReportCard from "../../SampleReportCard/ReportCard"
// import { useDeviceType } from "../../../customHooks";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

// reusable components
import { extractNumbersAndUnitsFromString } from "../../../shared/utils/extractNumbersAndUnitsFromString";
// import CommonCarousel from "../../CommonCarousel/CommonCarousel";
import SampleViewIcon from "../../../assets/svg/sample_report_viewIcon.svg";
import dynamic from "next/dynamic";
import Modal from "@mui/material/Modal";

const PdfRender = dynamic(() => import("./pdfRender"), { ssr: false });

const ProductDetailInstructions = ({
  details,
  deviceType,
  image,
  imageAltText,
  specimenInfo,
  specimen_more,
  video,
  Og,
}) => {
  // tatTime of product
  const tatTime =
    details?.package_city_prices?.tat_time || details?.tat_time || "";
  const reportsIn = extractNumbersAndUnitsFromString(tatTime);

  const [open, setOpen] = useState(false);

  //* function to replace staticredcliffelabs.s3.amazonaws.com to staticcdn.redcliffelabs.com
  const replaceImageURLPrefix = (inputString) => {
    const replacedString = inputString?.replace(
      "staticredcliffelabs.s3.amazonaws.com",
      "staticcdn.redcliffelabs.com"
    );
    return replacedString;
  };


  //responsive style for carousel

  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 1,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 1,
      partialVisibilityGutter: 3,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <>
      <div className={styles.product}>
        <div className={styles.product__instructions}>
          <div
            className={`${styles.product__instructions__box} ${styles.product__instructions__fasting}`}
          >
            <span className={styles.product__instructions__box__heading}>
              Fasting
            </span>
            <span className={styles.product__instructions__box__fastingDur}>
              {details?.fasting_time
                ? details?.fasting_time?.replace(/fasting required/i, "")
                : "Not Required"}
            </span>
          </div>

          {tatTime && (
            <div
              className={`${styles.product__instructions__box} ${styles.product__instructions__report}`}
            >
              <span className={styles.product__instructions__box__heading}>
                Get reports in
              </span>
              <span className={styles.product__instructions__box__fastingDur}>
                {reportsIn?.length > 0
                  ? (reportsIn[0]?.number ?? "") +
                    " " +
                    (reportsIn[0]?.unit ?? "")
                  : details?.tat_time}
              </span>
            </div>
          )}
        </div>

        {/* Sample Information/Instructions */}
        {specimenInfo && (
          <SpecimenInfo
            specimen_instructions={specimenInfo}
            specimen_more={specimen_more}
          />
        )}

        <div className={styles.product__about}>
          {(details?.details || details?.description) && (
            <div className={styles.product__about__itIsFor}>
              <p className={styles.product__about__itIsFor__heading}>
                What is it for ?
              </p>
              <p className={styles.product__about__itIsFor__para}>
                {details?.details ? details?.details : details?.description}
              </p>
            </div>
          )}

          {details?.also_known_as ? (
            <p className={styles.product__alsoKnownAs}>
              Also known as: <span>{details?.also_known_as}</span>
            </p>
          ) : null}

          {details?.sample_types?.length > 0 ? (
            <div className={styles.product__sample_type_container}>
              <h4>Sample Type</h4>
              <p>
                {details?.sample_types?.map(
                  (el, idx) =>
                    el.display_name +
                    (idx === details?.sample_types.length - 1 ? "" : ", ")
                )}
              </p>
            </div>
          ) : null}

          {/* {report sample section start} */}

          {Og?.sample_report_pdf && (
            <div className={styles.sample_report_container}>
               <h4 >View Sample Report</h4>
              <div className={styles.sample_report_card} >
                {/* <button onClick={() => setOpen(true)}> */}
                  {/* <SampleViewIcon className={styles.view_icon} /> View Sample
                  Report */}
                 
                  <ReportCard  clickProp={() => setOpen(true)}/>
                {/* </button> */}
              </div>
              
              <Modal
                open={open}
                onClose={() => setOpen(!open)}
                aria-labelledby="modal-title"
                aria-describedby="modal-description"
              >
                <div className={styles.modal_box}>
                  <h1>
                    Sample Report -{" "}
                    <span style={{ color: "#E00646" }}>{details.name}</span>
                  </h1>

                  <PdfRender pdfFile={Og?.sample_report_pdf} />
                  <button
                    className={styles.sample_close_button}
                    onClick={() => setOpen(false)}
                  >
                    Close
                  </button>
                </div>
              </Modal>
            </div>
          )}

          {video?.trim().length > 0 ? <PdpVideo video={video} /> : null}
          {details?.recommended_age && (
            <div className={styles.product__about__instructions}>
              <p className={styles.product__about__instructions__heading}>
                {details?.package_or_test} Instructions
              </p>

              <ul>
                {details?.recommended_age && (
                  <li>
                    <span>Age Group: {details?.recommended_age}</span>
                  </li>
                )}
                {/* <li>
                <span>Sample Type : Blood</span>
              </li> */}
                {/* <li>
                <span>Free Report Consultation</span>
              </li> */}
              </ul>
              {/* <p className={styles.product__about__instructions__des}>
              Receive expert medical assistance to understand if your reports
              are normal or require treatment.
            </p> */}
            </div>
          )}

          {/* {carousel part start} */}

          {Og?.package_images_carousel &&
          Og?.package_images_carousel?.length > 0 ? (
            <Carousel
              responsive={responsive}
              swipeable={true}
              draggable={true}
              transitionDuration={500}
              removeArrowOnDeviceType={["desktop", "mobile"]}
              deviceType={"desktop"}
              showDots={true}
              minimumTouchDrag={50}
              autoPlay
              autoPlaySpeed={3000}
              pauseOnHover={false}
              infinite
            >
              {Og?.package_images_carousel?.map((item, index) => (
                <div key={index} className={styles.carousel_image}>
                  <Image
                    src={item}
                    sizes="100vw"
                    width={500}
                    height={400}
                    alt="carousel_img"
                  />
                </div>
              ))}
            </Carousel>
          ) : null}
          {/* {carousel part end} */}

          {image && (
            <Image
              className={styles.product__about__paramsBanner}
              src={replaceImageURLPrefix(image)}
              height={deviceType === "m" ? 570 : 268}
              width={deviceType === "m" ? 480 : 768}
              alt={imageAltText || details?.name || "Instructions Image"}
              style={{
                borderRadius: "10px",
              }}
              priority
            />
          )}
        </div>
      </div>
    </>
  );
};

export default ProductDetailInstructions;
