import React, { useState } from "react";
import { RiArrowUpSLine } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";
import styles from "./planDetailsAccordion.module.css";
import Image from "next/legacy/image";

function PlanDetailAccordion({ data }) {
  const [show, setShow] = useState(true);
  const { answer, question, image } = data;

  return (
    <div className={styles.accordionDiv}>
      <div className={styles.topAccordion} onClick={() => setShow(!show)}>
        {data?.image && (
          <Image
            src={image}
            width={100}
            height={100}
            className={styles.toolIMg}
            alt="banenr"
          />
        )}
        <h4 className={`${styles.AccordionHeading}`}>{data?.question}</h4>

        {!show && <IoIosArrowDown onClick={() => setShow(!show)} />}
        {show && <RiArrowUpSLine onClick={() => setShow(!show)} />}
      </div>
      {data?.answer && show && (
        <div className={styles.bottomAccrodion}>
          <div className={`${styles.AccordionUL} ${styles.AccordionUL2}`}>
            {data?.answer &&
              data?.answer?.list?.map((val, index) => {
                return (
                  <span className={styles.paramDetailName} key={index}>
                    <span>&bull;&nbsp;</span>
                    <span>{val}</span>
                  </span>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}

export default PlanDetailAccordion;
