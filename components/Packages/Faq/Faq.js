import React, { useState } from "react";
import styles from "./Faq.module.css";
import { useRouter } from "next/router";

function Faq({ citySelected, cmsdata }) {
  const [expand, setExpand] = useState("");
  const router = useRouter();
  const data = [
    {
      id: 1,
      question: "Which lab is best for a blood test?",
      answer: `Redcliffe Labs is one of the most trusted labs for a series of blood tests in ${citySelected}. We offer many tests under a roof at competitive rates so everyone can get quality diagnostics within their budget.`,
    },
    {
      id: 2,
      question: "What are the common lab tests?",
      answer: `Some common lab tests include CBC, Urine Routine & Microscopy, KFT, LFT, Blood Sugar Fasting, Lipid Profile, and Thyroid.`,
    },
    {
      id: 3,
      question: `Why choose Redcliffe Labs for lab tests in ${citySelected}?`,
      answer: `Besides being packed with advanced diagnostic resources, a team of skilled researchers, and phlebotomists, we offer home sample collection services and more assistance that stand us ahead of others for providing the best lab tests in ${citySelected}. `,
    },
    {
      id: 4,
      question: `Can I book Lab Test at home in ${citySelected}?`,
      answer: `Yes, with Redcliffe Labs, you can book a laboratory test in ${citySelected} to help you get tested comfortably from the comfort of your home.`,
    },
  ];

  return router?.asPath?.includes("tests") ? (
    <div>
      {cmsdata?.faq?.length ? (
        <div className={styles.faq__container}>
          <h2 className={styles.heading}>FAQs</h2>

          <div className={styles.questions__wrapper}>
            {cmsdata.faq?.map((val) => {
              return (
                <div className={styles.mono__question}>
                  <div
                    key={val.id}
                    onClick={() => {
                      if (expand == val.id) {
                        setExpand("");
                      } else {
                        setExpand(val.id);
                      }
                    }}
                    className={`${styles.faqExpand}
                    
                    // ${styles.faq}`}
                  >
                    <div className={styles.faq_question}>{val?.question}</div>
                  </div>
                  <div className={styles.normal_text}>{val.answer}</div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className={styles.faq__container}>
          <h2 className={styles.heading}>FAQs</h2>

          <div className={styles.questions__wrapper}>
            {data?.map((val) => {
              return (
                <div className={styles.mono__question}>
                  <div
                    key={val.id}
                    onClick={() => {
                      if (expand == val.id) {
                        setExpand("");
                      } else {
                        setExpand(val.id);
                      }
                    }}
                    className={
                      // expand == val.id
                      //   ?

                      `${styles.faqExpand}
                    
                    // ${styles.faq}`
                      // : styles.faq
                    }
                  >
                    <div className={styles.faq_question}>{val?.question}</div>
                    {/* <span>
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/30ed01c1-6afb-4f0f-b09d-01536138a6df.svg"
                    width={30}
                    height={30}
                    alt="Icon"
                    style={
                      expand == val.id
                        ? {
                            transform: "rotateZ(-180deg)",
                            transition: "all 0.4s ease",
                          }
                        : {
                            transform: "rotateZ(0deg)",
                            transition: "all 0.4s ease",
                          }
                    }
                  />
                </span> */}
                  </div>
                  {/* {expand == val.id ? ( */}
                  <div className={styles.normal_text}>{val.answer}</div>
                  {/* ) : null} */}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  ) : (
    <div>
      {cmsdata?.faq?.length ? (
        <div className={styles.faq__container}>
          <h2 className={styles.heading}>FAQs</h2>

          <div className={styles.questions__wrapper}>
            {cmsdata.faq?.map((val) => {
              return (
                <div className={styles.mono__question}>
                  <div
                    key={val.id}
                    onClick={() => {
                      if (expand == val.id) {
                        setExpand("");
                      } else {
                        setExpand(val.id);
                      }
                    }}
                    className={`${styles.faqExpand}
                  
                  // ${styles.faq}`}
                  >
                    <div className={styles.faq_question}>{val?.question}</div>
                  </div>
                  <div className={styles.normal_text}>{val.answer}</div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default Faq;
