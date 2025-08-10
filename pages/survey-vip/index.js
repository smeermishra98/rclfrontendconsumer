import React from "react";
import Image from "next/image";
import styles from "./index.module.css";
import SurveyVipContainer from "../../components/survey-vip";

const SurveyVip = () => {
  return (
    <div>
      <div className={styles.survey__header__wrapper}>
        <Image
          src={
            "https://staticcdn.redcliffelabs.com/media/gallary-file/None/03414158-3ba9-4dfb-9064-568f1109a7ea.png"
          }
          width={104}
          height={41}
          alt="redcliffe logo"
        />
      </div>

      <SurveyVipContainer />
    </div>
  );
};

export default SurveyVip;
