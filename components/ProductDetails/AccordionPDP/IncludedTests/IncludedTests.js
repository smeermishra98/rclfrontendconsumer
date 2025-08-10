import React, { useState } from "react";
import styles from "../InnerAccordionPDP.module.scss";

// imported svgs
import DownArrowIcon from "../../../../assets/svg/downArrow.svg";

const IncludedTests = ({ accordionData, inDrawer }) => {
  const { name, package_details } = accordionData;

  const [isOpen, setIsOpen] = useState(inDrawer ? false : true);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={styles.innerAccordion}>
      <div
        className={`
            ${styles.innerAccordion__head} 
            ${inDrawer ? styles.innerAccordion__head__inDrawer : ""}
          `}
        onClick={toggleAccordion}
      >
        <p className={styles.innerAccordion__head__text}>
          {name} {package_details?.length > 0 && `(${package_details?.length})`}
        </p>
        {package_details?.length > 0 && (
          <DownArrowIcon
            className={`${styles.innerAccordion__head__icon} ${
              isOpen
                ? styles.innerAccordion__head__openIcon
                : styles.innerAccordion__head__closedIcon
            }`}
          />
        )}
      </div>
      {package_details?.length > 0 && (
        <ul
          className={`${styles.innerAccordion__content} ${
            isOpen ? styles.innerAccordion__open : styles.innerAccordion__closed
          } ${inDrawer ? styles.innerAccordion__content__inDrawer : ""}`}
        >
          {package_details.map((item, index) => {
            return (
              <li className={styles.listAccordion__item} key={index}>
                {item.name}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default IncludedTests;
