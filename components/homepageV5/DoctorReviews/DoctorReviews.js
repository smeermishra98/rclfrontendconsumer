import React from "react";
import dynamic from "next/dynamic";
import styles from "./DoctorReviews.module.scss";

// Internal Reuseable Component
import DoctorReviewCard from "./DoctorReviewCard/DoctorReviewCard";
const CommonCarousel = dynamic(
  () => import("../../CommonCarousel/CommonCarousel"),
  { ssr: true }
);
import { useDeviceType } from "../../../customHooks";

const DoctorReviews = ({ testimonials }) => {
  const deviceType = useDeviceType();

  return (
    <section className={`main-container ${styles.doctorReview}`}>
      {testimonials?.length > 0 && (
        <>
          <h2 className={styles.doctorReview__heading}>
            What Doctors Are Saying
          </h2>
          <div className={styles.doctorReviewCards}>
            {deviceType !== "mobile" ? (
              <CommonCarousel top={15} right={30}>
                {testimonials?.map((item, index) => (
                  <DoctorReviewCard data={item} key={index} />
                ))}
              </CommonCarousel>
            ) : (
              testimonials?.map((item, index) => (
                <DoctorReviewCard data={item} key={index} />
              ))
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default DoctorReviews;
