import React from "react";

import styles from "./redBtn.module.scss";

interface IProps {
  type: "submit" | "reset" | "button";
  children: React.ReactNode;
  disabled?: boolean;
  btnStyle?: React.CSSProperties;
  onClick?: () => void;
}

const RedButton: React.FC<IProps> = ({
  type,
  children,
  disabled,
  btnStyle,
  onClick,
}) => {
  return (
    <div className={styles.redBtn}>
      <button
        type={type}
        disabled={disabled}
        style={btnStyle}
        onClick={onClick}
      >
        {children}
      </button>
    </div>
  );
};

export default RedButton;
