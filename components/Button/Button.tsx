import React from "react";

import styles from "./button.module.css";

interface IProps {
  type: "button" | "submit" | "reset";
  children: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void
}

const BottomButton: React.FC<IProps> = ({ children, type, disabled = false, onClick }) => {
  const buttonOnClickListener = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    if(type === "button" && onClick) {
      onClick();
    }
  }

  return (
    <button disabled={disabled} className={styles.button} type={type} onClick={buttonOnClickListener}>
      {children}
    </button>
  );
};

export default BottomButton;
