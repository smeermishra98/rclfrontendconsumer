import React from "react";
import GpsIcon from "../../assets/svg/gps_red.svg";

import styles from "./styles.module.scss";

interface IProps {
  onClick: () => void;
}

const DetectLocation: React.FC<IProps> = ({ onClick }) => {
  return (
    <div className={styles.map__detectLocation}>
      <h3>Please provide location access</h3>
      <p>for on-time sample collection</p>
      <div className={styles.map__detectLocation__btn}>
        <button type="button" onClick={onClick}>
          <span>
            <GpsIcon style={{ width: "100%", height: "100%" }} />
          </span>
          Detect Location
        </button>
      </div>
    </div>
  );
};

export default DetectLocation;
