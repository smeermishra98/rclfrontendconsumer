import Image from "next/image";
import React from "react";
import styles from "./DoctorReviewCard.module.scss";

const DoctorReviewCard = ({ data }) => {
  return (
    <div className={styles.doctorReviewCard}>
      <div className={styles.doctorReviewCard__about}>
      <div className={styles.doctorReviewCard_image}>
        <Image
          src={data?.image}
          width={80}
          height={80}
          quality={100}
          alt="Doctor Profile Image"
          style={{borderRadius:"5px"}}
        />
        </div>
        <div className={styles.doctorReviewCard__aboutDetails}>
          <p className={styles.doctorReviewCard__aboutName}>{data?.author_name}</p>
          <p className={styles.doctorReviewCard__aboutEdu}>
            {data?.qualification} - {data?.address}
          </p>
          <p className={styles.doctorReviewCard__aboutWork}>
            {data?.designation}{" "}{data?.working_at && <>for</>}{" "}<span>{data?.working_at}</span>
          </p>
        </div>
      </div>
      <div className={styles.doctorReviewCard__review}>{data?.description}</div>
    </div>
  );
};

export default DoctorReviewCard;
