import React, { useEffect } from "react";
import styles from "./WhyChooseUs.module.css";
import Image from "next/image";
import ReportHours from "../../../assets/svg/report-hourse.svg";
import FreeConsultation from "../../../assets/svg/free-report-consultation.svg";
import AffordablePrice from "../../../assets/svg/affordable-price.svg";
import SampleCollection from "../../../assets/svg/sample-collection.svg";
import NablLabs from "../../../assets/svg/nabl-labs.svg";
import PresenceInCity from "../../../assets/svg/presence-in-cities.svg";
import { getWhyChooseData } from "../../../src/slice/cmsDataSlice";
import { useDeviceType } from "../../../customHooks";
import { useSelector, useDispatch } from "react-redux";

const WhyChooseUs = ({
  heading,
  headingColor,
  borderRadius,
  headingAlignment,
  columnGap,
  rowGap,
  inDrawer,
  labCityData,
}) => {
  const deviceType = useDeviceType();
  const dispatch = useDispatch();

  const cityLabData = useSelector(
    (state) => state?.cmsDataSlice?.whychooseData
  );

  // hitting whyChooseData Api whenever data is not in store
  useEffect(() => {
    if (labCityData?.why_choose_us === undefined) {
      dispatch(getWhyChooseData());
    }
  }, []);

  const finalLabCityData =
    labCityData?.why_choose_us ??
    (cityLabData?.data !== undefined
      ? cityLabData?.data[0]?.attributes?.why_choose_us
      : []);

  return (
    <section
      className={`${styles.whyChooseUs_Container} ${styles.hpParentContainer} ${
        inDrawer === true ? styles.whyChooseUs_Container__inDrawer : ""
      }`}
      style={deviceType === "desktop" ? { borderRadius: 0 + "px" } : {}}
    >
      <div className={styles.mainContainer}>
        <div className={styles.headingDiv}>
          <h2
            className={styles.hpHeading}
            style={
              deviceType === "desktop"
                ? { textAlign: headingAlignment, color: headingColor }
                : { color: headingColor }
            }
          >
            {heading}
          </h2>
        </div>
        <div
          className={`${styles.contentDiv}  ${
            inDrawer === true ? styles.contentDiv__inDrawer : ""
          }`}
          style={
            deviceType === "desktop"
              ? { columnGap: columnGap + "px", rowGap: rowGap + "px" }
              : {}
          }
        >
          {finalLabCityData?.map((item, index) => {
            return (
              <div className={styles.cardDiv} key={index}>
                <Image
                  src={item?.image}
                  alt="image"
                  width={40}
                  height={40}
                  quality={100}
                />
                <div
                  className={styles.cardpart2}
                  dangerouslySetInnerHTML={{ __html: item?.description }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

WhyChooseUs.defaultProps = {
  headingColor: "#0e3f6c",
  inDrawer: false,
};

export default WhyChooseUs;
