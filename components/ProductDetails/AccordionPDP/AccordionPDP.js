import React, { useState } from "react";
import styles from "./AccordionPDP.module.scss";

import ArrowDownCircle from "../../../assets/svg/arrowdown__circle.svg";

const AccordionPDP = ({ title, subtitle, children, inDrawer }) => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    children && (
      <div
        className={styles.accordion}
        style={
          title === "Frequently Asked Questions" ? { marginBottom: "20px", border: "none" } : {}
        }
      >
        <div
          className={`${styles.accordion__header} ${
            inDrawer ? styles.accordion__header__inDrawer : ""
          }`}
          onClick={toggleAccordion}
        >
          <div className={styles.accordion__header__text}>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
          <ArrowDownCircle
            className={
              isOpen
                ? styles.accordion__header__openIcon
                : styles.accordion__header__closedIcon
            }
          />
        </div>
        <div
          className={`${styles.accordion__content} ${
            isOpen ? styles.accordion__open : styles.accordion__closed
          }`}
          style={isOpen ? { marginTop: "20px" } : {}}
        >
          {children}
        </div>
      </div>
    )
  );
};

export default AccordionPDP;
