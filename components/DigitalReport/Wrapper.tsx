import React from "react";

import styles from "./digital.module.scss";

interface IProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void | {};
  style?: React.CSSProperties;
}

const Wrapper: React.FC<IProps> = ({ children, className, style, onClick }) => {
  return (
    <div
      style={style}
      onClick={onClick}
      className={`${styles.wrapper} ${className ? className : ""}`}
    >
      {children}
    </div>
  );
};

export default Wrapper;
