import React from "react";

import styles from "./styles.module.css";

interface Iprops {
  privacyCheckbox: boolean;
  setPrivacyCheckbox: React.Dispatch<React.SetStateAction<boolean>>;
  divCss?: React.CSSProperties;
  inputCss?: React.CSSProperties;
  textCss?: React.CSSProperties;
  className?: string;
}

const PrivacyCheckbox: React.FC<Iprops> = ({
  privacyCheckbox,
  setPrivacyCheckbox,
  divCss,
  inputCss,
  textCss,
  className
}) => {
  return (
    <div className={`${styles.privacyCheckbox} ${className}`} style={divCss}>
      <div>
        <input
          // value={privacyCheckbox}
          checked={privacyCheckbox}
          onChange={() => setPrivacyCheckbox((prev) => !prev)}
          type="checkbox"
          style={{ width: "22px", height: "22px", ...inputCss }}
        />
      </div>
      <p style={textCss}>
        You hereby affirm & authorise Redcliffe Labs to process the personal
        data as per the Privacy Policy.
      </p>
    </div>
  );
};

export default PrivacyCheckbox;
