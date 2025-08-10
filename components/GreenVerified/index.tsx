import React from "react";
import GreenIcon from "assets/svg/green_verified.svg";

import styles from "./green.module.scss";

interface IProps {
  className?: string;
  css?: React.CSSProperties;
  title: string;
  subText: string;
  iconCss?: React.CSSProperties;
}

const GreenVerified: React.FC<IProps> = ({ className, css, title, subText, iconCss }) => {
  return (
    <div style={css} className={`${styles.verified} ${className}`}>
      <div className={styles.verified__icon} style={iconCss}>
        <GreenIcon style={{ width: '100%', height: '100%' }} />
      </div>
      <div className={styles.verified__info}>
        <h3>{title}</h3>
        <p dangerouslySetInnerHTML={{ __html: subText }} />
      </div>
    </div>
  );
};

export default GreenVerified;
