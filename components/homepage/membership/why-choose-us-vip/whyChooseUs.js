import React from "react";
import styles from "./whyChooseUs.module.css";

// svg icons imports
import HoursIcon from "../../../../assets/svg/hours.svg";
import PercentageWhiteIcon from "../../../../assets/svg/percentageSim.svg";
import AmbulanceIcon from "../../../../assets/svg/ambulance.svg";
import WhiteCheckIcon from "../../../../assets/svg/whiteCheck.svg";

const WhyChooseUs = () => {
  // why choose us data
  const whyChooseUs = [
    {
      id: 1,
      icon: HoursIcon,
      description: "Smart Reports In 24 hours*",
    },
    {
      id: 2,
      icon: PercentageWhiteIcon,
      description: "Most Affordable Pricing",
    },
    {
      id: 3,
      icon: AmbulanceIcon,
      description: "On-time Sample Collection",
    },
    {
      id: 4,
      icon: WhiteCheckIcon,
      description: "NABL Certified Labs",
    },
  ];

  return (
    <>
      <div className={styles.whyChooseUs}>
        <p className={styles.whyChooseUs__heading}>WHY CHOOSE US</p>
        <div className={styles.whyChooseUs__items}>
          {whyChooseUs.length &&
            whyChooseUs.map((item, index) => {
              return (
                <div className={styles.whyChooseUs__item} key={index}>
                  <item.icon className={styles.whyChooseUs__item__icon} />
                  <p className={styles.whyChooseUs__item__text}>
                    {item?.description}
                  </p>
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
};

export default WhyChooseUs;
