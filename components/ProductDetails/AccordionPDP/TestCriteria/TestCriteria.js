import React, { useState } from "react";
import styles from "../InnerAccordionPDP.module.scss";

// imported svgs
import DownArrowIcon from "../../../../assets/svg/downArrow.svg";

const TestCriteria = ({ accordionData, inDrawer }) => {
  const {
    question,
    answer: { list: answer },
  } = accordionData;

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
            className={`${styles.innerAccordion__head__icon} ${
              isOpen
                ? styles.innerAccordion__head__openIcon
                : styles.innerAccordion__head__closedIcon
            }`}
          />
        )}
      </div>
      {answer?.length > 0 && (
        <ul
          className={`${styles.innerAccordion__content} ${
            isOpen ? styles.innerAccordion__open : styles.innerAccordion__closed
          } ${inDrawer ? styles.innerAccordion__content__inDrawer : ""}`}
        >
          {answer.map((item, index) => {
            return (
              <li className={styles.listAccordion__item} key={index}>
                {item}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default TestCriteria;
