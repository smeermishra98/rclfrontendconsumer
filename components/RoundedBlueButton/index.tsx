import React from "react";

import styles from "./button.module.scss";

interface IProps {
  type: "button" | "reset" | "submit";
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  css?: React.CSSProperties;
}

const RoundedBlueButton: React.FC<IProps> = ({
  type,
  children,
  onClick,
  disabled,
  className,
  css,
}) => {
  return (
    <button
      style={css}
      type={type}
      className={`${styles.button} ${className}`}
      disabled={disabled}
      onClick={() => {
        if (onClick) {
          onClick();
        }
      }}
    >
      {children}
    </button>
  );
};

export default RoundedBlueButton;
