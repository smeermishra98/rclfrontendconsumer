import React from "react";
import styles from "./healthAndHeart.module.css";
const HealthAndHeart = ({ data }) => {
  return (
    <div className={styles.health_and_heart_container}>
      <div
        className={styles.health_and_heart_container_inner}
        dangerouslySetInnerHTML={{ __html: data }}
      >
        {/* <h2>Take your health to heart</h2>
        <p>
          World Heart Day is observed every year on the 29th of September. It is
          a global initiative to raise awareness about the early warning signs
          of heart disease. To fight against cardiovascular diseases, Redcliffe
          Labs provides different health checkup packages to prevent the risk of
          heart diseases and keep their heart healthy.
        </p>
        <h3>One Plus One Heart Day Special Essential Package</h3>
        <p>
          On booking this heart health package, you can avail of health checkups
          for two at the cost of one. This health checkup includes 92 essential
          tests consisting of ESR tests along with lipid profiles, diabetes,
          KFT, LFT, Vitamin levels, and other health vitals. ESR, or erythrocyte
          sedimentation rate, is a test that evaluates the inflammatory etiology
          of Coronary Heart Diseases.
        </p> */}
      </div>
    </div>
  );
};

export default HealthAndHeart;
