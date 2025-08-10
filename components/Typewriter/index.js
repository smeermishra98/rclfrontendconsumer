import React, { useState, useEffect } from "react";
import chat from "../../components/ChatGPT/chat.module.css";

function Typewriter({ data, setDisableInput, btnCallSubmit }) {
  const [textToShow, setTextToShow] = useState("");
  const [displayButtons, setDisplayButtons] = useState(false);
  const text = data?.text;
  const buttons = data?.buttons || [];

  const cancelAutoScroll = () => {
    window.userInteracted = true;
  };

  useEffect(() => {
    window.userInteracted = false;

    setDisableInput(true);
    const responseIntervalId = setInterval(() => {
      setTextToShow((prev) => {
        if (text?.length === prev?.length) {
          clearInterval(responseIntervalId);
          setDisplayButtons(true);
          setDisableInput(false);
        }
        let len = (prev?.length ?? 0) + 1;

        return text?.slice(0, len);
      });
    }, 25);

    const scrollIntervalId = setInterval(() => {
      if (!window.userInteracted) {
        let lastElement = document.getElementById("last__element");
        lastElement?.scrollIntoView();
      } else {
        clearInterval(scrollIntervalId);
      }
    }, 1000);

    document.addEventListener("touchmove", cancelAutoScroll);
    document.addEventListener("keydown", cancelAutoScroll);
    document.addEventListener("mousedown", cancelAutoScroll);
    document.addEventListener("wheel", cancelAutoScroll);

    return () => {
      document.removeEventListener("touchmove", cancelAutoScroll);
      document.removeEventListener("keydown", cancelAutoScroll);
      document.removeEventListener("mousedown", cancelAutoScroll);
      document.removeEventListener("wheel", cancelAutoScroll);
    };
  }, []);

  return (
    <div className={chat.type_writer_box}>
      {textToShow}

      {displayButtons && buttons.length > 0 && (
        <div className={chat.btn__wrapper}>
          {buttons.map((button, index) => (
            <button
              className={chat.add__button}
              key={index}
              onClick={() => {
                btnCallSubmit(button);
              }}
            >
              {button.text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Typewriter;
