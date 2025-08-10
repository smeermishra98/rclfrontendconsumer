import React from "react";
import * as styles from "./Faq.module.css";
import { AiOutlinePlus } from "react-icons/ai";
import { BsX } from "react-icons/bs";
import { useState, useEffect } from "react";

const FAQ = [
  {
    id: 1,
    title: "Can you reverse diabetes?",
    desc:
      "It’s a well-known fact that medical conditions like diabetes have no cure. On the other hand, studies have shown that with the help of changing lifestyle habits and exercise, it's possible for some to reverse diabetes mellitus. Following personalized diet plans and weight loss, you may be able to reach and maintain normal blood sugar levels without medicines. Type 2 diabetes is an ongoing medical condition and it cannot be cured.",
  },
  {
    id: 2,
    title: "What are the symptoms of diabetes mellitus?",
    desc:
      "Some of the early and common symptoms of diabetes mellitus are: Increased thirst Frequent urination Blurry vision Lethargy and fatigue Skin changes Kidney problems Food aversions Weight loss without trying",
  },
  {
    id: 3,
    title: "What is diabetes or diabetes mellitus?",
    desc:
      "Diabetes is a medical condition when your body fails to take up sugar (glucose) into its cells and use it for energy. It leads to the building up of extra sugar in the bloodstream. Unmanaged diabetes can cause severe consequences, damaging a wide range of the body's organs and tissues – including your heart, kidneys, eyes, and nerves.",
  },
  {
    id: 4,
    title: "What are the different types of diabetes?",
    desc:
      "The common types of diabetes are: Prediabetes Type 1 diabetes Type 2 diabetes Gestational diabetes Maturity onset diabetes of the young (MODY) Neonatal diabetes",
  },
];

const Faq = ({ faqData }) => {
  const [expand, setExpand] = useState("");
  
  const [width, setWidth] = useState("");
  useEffect(() => {
    setWidth(window.screen.width);
  }, []);

  return (
    <div className={styles.mainCont} name="faq">
      <div className="container">
        <div className="head">
          <div className="heading">
            {width > 780 ? " Frequently Asked Questions" : "FAQs"}
          </div>
        </div>
        <div className={styles.faqContainer}>
          {FAQ.map((val) => {
            return (
              <div key={val.id}>
                {" "}
                <div
                  onClick={() => {
                    if (expand == val.id) {
                      setExpand("");
                    } else {
                      setExpand(val.id);
                    }
                  }}
                  className={
                    expand == val.id
                      ? `${styles.faqExpand} ${styles.faq}`
                      : styles.faq
                  }
                >
                  {val.title}{" "}
                  {expand == val.id ? (
                    <span>
                      <BsX />
                    </span>
                  ) : (
                    <span>
                      <AiOutlinePlus />
                    </span>
                  )}{" "}
                </div>
                {expand == val.id ? (
                  <div className={styles.answer}>{val.desc}</div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default Faq;
