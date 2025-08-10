import React, { useState } from "react";
// import './FAQforhomepage.css';
// import "./TestCr.css";
import { VscChromeClose, VscAdd } from "react-icons/vsc";

const FaqAccorComponent = ({ value }) => {
  const [show, setshow] = useState(true);
  const [isopen, setisopen] = useState("bgcolorNew");
  const [forBg, setBg] = useState(false);
  // const { id, title, desc } = value;



  const TogglebgColor = () => {
    setshow(!show);
    setBg(!forBg);
  };
  return (
      <div className="faqNew">
        <div
          className={forBg ? "bgBlue bgcolorNew" : "bgcolorNew"}
          onClick={TogglebgColor}
        >
          {/* <h3 className={`title ${isopen}`}>{title}
            </h3> */}
          <h3 className={forBg ? " " : "colorGray"}>{value?.question}</h3>
          <div className={forBg ? "FontWhite" : "forIcons"}>
            <span>
              {!show && <VscChromeClose cursor="pointer" strokeWidth="0.5px" />}
            </span>
            <span>{show && <VscAdd cursor="pointer" strokeWidth="1px" />}</span>
          </div>
        </div>
        <p hidden={show}>
          <p>{value?.answer?.faq}</p>
          {value?.answer?.list
            ? value?.answer?.list?.map((val, index) => (
                   <p key={index}>{val}</p>
                
              ))
            : value?.answer}
        </p>
      </div>
  );
};

export default FaqAccorComponent;
