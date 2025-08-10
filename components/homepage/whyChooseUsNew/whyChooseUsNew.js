import React, { useEffect, useState } from "react";
import FreeConsultation from "../../../assets/svg/freeConsultation.svg";
import FreeHomeSamplePickup from "../../../assets/svg/freeHomeSamplePickup.svg";
import GetReports from "../../../assets/svg/getReports.svg";
import MicroScope from "../../../assets/svg/microScope.svg";
import MostAffordable from "../../../assets/svg/mostAfordable.svg";
import PainlessSampleCollection from "../../../assets/svg/painlessSampleCollection.svg";
import styles from "./WhyChooseUsNew.module.css";

const whyChooseUsNew = [
  {
    id: 1,
    Icon: MicroScope,
    desc: "Certified & Accredited Labs",
    altText: "NABL Approved labs",
  },
  {
    id: 2,
    Icon: MostAffordable,
    desc: "Most affordable Prices",
    altText: "Most affordable Prices",
  },
  {
    id: 3,
    Icon: FreeHomeSamplePickup,
    desc: "Free Home Sample Pickup",
    altText: "Free Home Sample Pickup",
  },
  {
    id: 4,
    Icon: PainlessSampleCollection,
    desc: "Painless Sample Collection",
    altText: "Painless Sample Collection",
  },
  {
    id: 5,
    Icon: GetReports,
    desc: "Get Reports In 24 hours",
    altText: "Get Reports In 24 hours",
  },
  {
    id: 6,
    Icon: FreeConsultation,
    desc: "Free Report Consultation",
    altText: "Free Report Consultation",
  },
];

const WhyChooseUsNew = () => {
  const [screenWidth, setScreenWidth] = useState();
  useEffect(() => {
    if (window !== undefined) {
      setScreenWidth(window.screen.width);
    }
    if (screenWidth > 480) {
      setIsDesktop(true);
    } else {
      setIsDesktop(false);
    }
  }, [screenWidth]);

  const [isDesktop, setIsDesktop] = useState(true);

  return (
    <section className={`hpContainer ${styles.whyChooseUs_Container}`}>
      <div className={styles.mainContainer}>
        <div className={styles.headingDiv}>
          <p className={`hpHeading`}>Why Choose Us?</p>
          <h1>Redcliffe Labs, Leading Diagnostic Centre</h1>
        </div>
        <div className={styles.contentDiv}>
          {whyChooseUsNew?.map(({ Icon, desc }, index) => {
            return (
              <div className={styles.cardDiv} key={index}>
                <Icon className={styles.cardpart2SVG} />
                <div className={styles.cardpart2}>{desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsNew;
