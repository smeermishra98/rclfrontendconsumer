import React from "react";
import * as styles from "./OurSpecialities.module.css";
import Image from "next/legacy/image";
const OurSpecialities = () => {
  const pacakgesData = [
    {
      id: 1,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/912a96ec-7248-4f71-8205-6861c8595631.svg",
      title: "Routine Testing",
      desc: "Routine investigations coverage from wellness to illness",
    },
    {
      id: 2,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/1dfd62c0-6459-457e-b2ee-328af8389b12.svg",
      title: "Pathology Services",
      desc: "Super specialized department to diagnose auto immune disorders",
    },
    {
      id: 3,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a49568b8-d8d6-42df-92da-3bb4d07e8fd4.svg",
      title: "Genomic Testing",
      desc: "Advanced genetic testing to know your health risks",
    },
    {
      id: 4,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/4931cab6-6b80-4ddc-9a5a-7a9445949a52.svg",
      title: "Radiology",
      desc: "Advanced Medical Imaging procedures for your health diagnosis",
    },
  ];
  return (
    <div className={styles.parentContainer}>
      <div className={styles.container}>
        <div className={styles.head}>
          <div className={styles.heading}>Our Specialities</div>
          <div className={styles.subHeading}>
            All Diagnostic Services Under One Roof
          </div>
        </div>
        <div className={styles.cardContainer}>
          {pacakgesData.map((values) => (
            <div className={styles.card} key={values.id}>
              <div className={styles.cardContent}>
                <div>
                  <Image
                    width={46}
                    height={46}
                    src={values.img}
                    alt={values.img}
                  ></Image>
                </div>
                <div className={styles.cardTxt}>
                  <div className={styles.cardTitle}>
                    <span>{values.title}</span>
                  </div>
                  <div className={styles.cardDesc}>
                    <span>{values.desc}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default OurSpecialities;
