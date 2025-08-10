import React, { useState } from "react";
import { RiArrowUpSLine } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";
import styles from "./testParameter.module.css";

const QuestionsAnswers = ({ data }) => {
  const [show, setShow] = useState(true);
  const { question, answer } = data;

  return (
    <div className={styles.accordionDiv}>
      <div className={styles.topAccordion}>
        <h4 className={styles.AccordionHeading} onClick={() => setShow(!show)}>
          {question}
        </h4>

        {!show && <IoIosArrowDown onClick={() => setShow(!show)} />}
        {show && <RiArrowUpSLine onClick={() => setShow(!show)} />}
      </div>
      {data && show && <div className={styles.bottomAccrodion}>{answer}</div>}
    </div>
  );
};

export default QuestionsAnswers;
