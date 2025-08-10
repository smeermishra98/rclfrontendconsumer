import React from "react";
import GrayBorderBox from "../GrayBorderBox";

import styles from "./booking.module.scss";

interface IProps {
  collectionDateTime: string;
  collectionAddress: string;
  style?: React.CSSProperties
}

const SampleCollection: React.FC<IProps> = ({
  collectionDateTime,
  collectionAddress,
  style
}) => {
  return (
    <div className={styles.sampleCollection} style={style}>
      <GrayBorderBox className={styles.sampleCollection__details}>
        <h3>Sample Collection Address</h3>
        <p>{collectionAddress}</p>
      </GrayBorderBox>
      <GrayBorderBox className={styles.sampleCollection__details}>
        <h3>Sample Collection Time</h3>
        <p>{collectionDateTime}</p>
      </GrayBorderBox>
    </div>
  );
};

export default SampleCollection;
