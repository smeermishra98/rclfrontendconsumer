import React, { useState} from "react";
import { VscAdd, VscChromeClose } from "react-icons/vsc";
import styles from "./Faqcomponent.module.css";

const FaqAccorComponent = ({ value }) => {
   
  const [show, setshow] = useState(true);
  const [isopen, setisopen] = useState("bgcolorNew");
  const [forBg, setBg] = useState(false);

  const TogglebgColor = () => {
    setshow(!show);
    setBg(!forBg);
  };

  var Faq = value?.answer?.list || value?.list;

  return (
    <>
      <div className={styles.faqNew}>
        <div
          className={forBg ? styles.bgBlue : styles.bgcolorNew}
          onClick={TogglebgColor}
        >
          <h3 className={forBg ? styles.faq_question : styles.colorGray}>{value?.question || value?.title}</h3>
          <div className={forBg ? styles.FontWhite : styles.forIcons}>
            <span>
              {!show && <VscChromeClose cursor="pointer" strokeWidth="0.5px" />}
            </span>
            <span>{show && <VscAdd cursor="pointer" strokeWidth="1px" />}</span>
          </div>
        </div>
        <div hidden={show}>
          <p className={styles.faqAnswer}>{value?.answer?.faq ? value?.answer?.faq : value?.answer || value?.desc}</p>
          <div className={styles.faqAnswer}>
            {Faq && Faq.map((val, index) => (
              <p key={index}>{val}</p>
            ))
            }
          </div>
        </div>
      </div>
    </>
  );
};

export default FaqAccorComponent;
