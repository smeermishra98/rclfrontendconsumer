import Image from "next/legacy/image";
import React from "react";
import * as styles1 from "./../OurSpecialities/OurSpecialities.module.css";
import * as styles from "./WhyUs.module.css";

const WhyUs = () => {
  const pacakgesData = [
    {
      id: 1,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/e45102d0-d334-4588-9193-964676e36096.svg",
      title: "Widest Network",
      desc: "of Lab and collection centers",
    },
    {
      id: 2,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/7da12a73-eb5c-4dbf-9464-ddfbd4bb4b4e.svg",
      title: "Genetic Testing",
      desc: "Next Generation Sequencing (NGS)",
    },
    {
      id: 3,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/485e052c-eb3b-4b82-add1-65a6f79564e3.svg",
      title: "3600+ Tests",
      desc: "covering all routine & specialized tests",
    },
    {
      id: 4,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a6225c08-dc39-4fd4-9d1f-154de4e60a60.svg",
      title: "Health Packages",
      desc: "Preventive Health Check Packages",
    },
  ];
  return (
    <div style={{ marginBottom: "0" ,padding : "0"}} className={styles1.parentContainer}>
      <div className={styles.container}>
        <div className={styles.dflex}>
          <div className={styles.left}>
            <div className={styles.heading}>Why Us?</div>
            <div className={styles.subHeading}>
              We are India’s fastest-growing diagnostic service provider, with a
              presence in more than 220+ cities. We offer a holistic in-house
              end-to-end solution - Right from the time of receiving a call, to
              the home collection, testing of the sample, generating report and
              mailing it further to the patient, every step is carefully and
              professionally executed by the experienced in-house team. Our
              expertise lies in on-demand 1-hour home collection and same-day
              reports within 24 hours. All our owned pathology labs and
              diagnostic centres are equipped with state-of-the-art
              infrastructure and staffed with a highly trained medical team to
              meet the testing requirements of the patients. Our automated
              processes ensure minimal human interference, which helps maintain
              a high degree of accuracy that leads to better patient diagnosis.
            </div>
          </div>
          <div className={styles.right}>
            <Image
              style={{ borderRadius: "8px" }}
              width={500}
              height={300}
              alt=""
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/bbc5cabd-c09f-4246-8451-cc28053da03e.webp"
            />
          </div>
        </div>
        <div className={`${styles1.cardContainer} ${styles.cardContainer}`}>
          {pacakgesData.map((values) => (
            <div className={styles1.card} key={values.id}>
              <div className={styles1.cardContent}>
                <div>
                  <Image
                    width={46}
                    height={46}
                    src={values.img}
                    alt={values.img}
                  ></Image>
                </div>
                <div className={styles1.cardTxt}>
                  <div className={styles1.cardTitle}>
                    <span>{values.title}</span>
                  </div>
                  <div className={styles1.cardDesc}>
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
export default WhyUs;
