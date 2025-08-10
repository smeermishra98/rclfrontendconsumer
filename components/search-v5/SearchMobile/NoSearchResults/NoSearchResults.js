import React from "react";
import styles from "./NoSearchResults.module.scss";

// icons
import DangerIconDesktop from "../../../../assets/svg/dangerIcon.svg";
import DangerIconMobile from "../../../../assets/svg/dangerIconMob.svg";

const NoSearchResults = () => {
  return (
    <div className={styles.noSearchResults}>
      <div className={styles.noSearchResults__iconContainer}>
        <DangerIconMobile
          className={styles.noSearchResults__iconContainer__iconMob}
        />
        <DangerIconDesktop
          className={styles.noSearchResults__iconContainer__iconDesk}
        />
      </div>
      <span className={styles.noSearchResults__text}>
        Try checking your spelling or use another term
      </span>
    </div>
  );
};

export default NoSearchResults;
