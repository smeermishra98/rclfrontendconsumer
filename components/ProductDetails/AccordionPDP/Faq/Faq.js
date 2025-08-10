import React, { useState } from "react";
import styles from "../InnerAccordionPDP.module.scss";

// imported svgs
import DownArrowIcon from "../../../../assets/svg/downArrow.svg";

const Faq = ({ accordionData, inDrawer }) => {
  const { question, answer } = accordionData;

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
        <p className={styles.innerAccordion__head__text}>{question}</p>

        {answer?.length > 0 && (
          <DownArrowIcon
            className={`${styles.innerAccordion__head__icon} ${isOpen
                ? styles.innerAccordion__head__openIcon
                : styles.innerAccordion__head__closedIcon
              }`}
          />
        )}
      </div>

      <div
        className={`${styles.innerAccordion__content} ${styles.innerAccordion__content__faq} 
        ${isOpen ? styles.innerAccordion__open : styles.innerAccordion__closed} 
          ${inDrawer ? styles.innerAccordion__content__inDrawer : styles.innerAccordion__content__faq_city}`}
      >
        {answer}
      </div>
    </div>
  );
};

export default Faq;
