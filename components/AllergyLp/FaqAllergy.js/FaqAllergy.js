import React, { useState } from "react";
import styles from "./FaqAllergy.module.css";
import Image from "next/image";

const FaqAllergy = ({ faqData }) => {
  const [toggle, setToggle] = useState(0);

  return (
    <div className={styles.faq_container}>
      <div className={styles.faq_heading}>
        {faqData?.map((value, index) => {
          return (
            <>
              <div className={styles.faq_container__box} key={index}>
                <div
                  onClick={() => {
                    if (toggle === index) {
                      setToggle(null);
                    } else {
                      setToggle(index);
                    }
                  }}
                  className={styles.faq}
                >
                  <div className={styles.faq_question}>
                    {value?.question || value?.title}
                  </div>
                  <span>
                    <Image
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/30ed01c1-6afb-4f0f-b09d-01536138a6df.svg"
                      width={30}
                      height={30}
                      alt="Icon"
                      style={{
                        transform:
                          toggle != index
                            ? "rotateZ(0deg)"
                            : "rotateZ(-180deg)",
                        transition: "all 0.4s ease",
                      }}
                    />
                  </span>
                </div>
                {toggle === index && (
                  <>
                    <p className={styles.faq_answer}>{value?.answer}</p>
                  </>
                )}
              </div>
            </>
          );
        })}
      </div>
    </div>
  );
};

export default FaqAllergy;
