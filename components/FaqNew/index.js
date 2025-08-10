import React from "react";
import styles from "./FaqNew.module.css";

const FaqNew = (props) => {
  return (
    <div className={`${styles.container} main-container`} id="faq">
      <h4 className={styles.heading}>Frequently Asked Questions</h4>

      <div className={styles.faqContainer}>
        {props?.faqData
          ? props?.faqData?.map((val, index) => {
              return (
                <div key={index} className={styles.q_a_cont}>
                  <div className={styles.faq}>{val.question}</div>
                  <div className={styles.answer}>
                    {!val.answer.list ? val.answer : val.answer.faq}
                    <ul className={styles.ul}>
                      {val?.answer?.list?.length > 0
                        ? val?.answer?.list?.map((item, index) => {
                            return <li key={index} className={styles.list}>{item}</li>;
                          })
                        : null}
                    </ul>
                  </div>
                </div>
              );
            })
          : null}
      </div>
    </div>
  );
};
export default FaqNew;
