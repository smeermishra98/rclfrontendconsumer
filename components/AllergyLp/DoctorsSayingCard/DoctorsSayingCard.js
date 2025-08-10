import React from "react";
import dynamic from "next/dynamic";
import styles from "./DoctorsSaying.module.css";
import { useDeviceType } from "../../../customHooks";
import DoctorsCard from "./DoctorsCard/DoctorsCard";
const CommonCarousel = dynamic(
  () => import("../../CommonCarousel/CommonCarousel"),
  { ssr: true }
);
// import CommonCarousel from "../CommonCarousel/CommonCarousel";

const DoctorsSayingCard = ({ testimonialData }) => {
  const isMobile = useDeviceType() === "mobile";
  return (
    <section className={`main-container ${styles.doctorReview}`}>
      {testimonialData?.length > 0 && (
        <>
          <h2 className={styles.doctorReview__heading}>
            What Doctors Are Saying
        </h2>
          <div className={styles.doctorReviewCards}>
            {isMobile ? (
              testimonialData?.map((item, index) => (
                <DoctorsCard data={item} key={index} />
              ))
            ) : (
              <CommonCarousel top={50} right={30}>
                {testimonialData?.map((item, index) => (
                  <DoctorsCard data={item} key={index} />
                ))}
              </CommonCarousel>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default DoctorsSayingCard;
