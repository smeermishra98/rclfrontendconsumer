import React, { useState, useEffect } from "react";
import { scrollToTop as Scroll} from "shared/utils" ;
import { FaArrowUp } from "react-icons/fa";
import styles from "./scrolltotop.module.css";

function ScrolltoTop() {
  const [top, setTop] = useState(true);

  useEffect(() => {
    const mybutton = document.getElementById("myBtn");
    window.onscroll = function () {
      scrollFunction();

    };
    function scrollFunction() {
      if (
        window.screen.scrollTop > 0 ||
        document.documentElement.scrollTop > 0
      ) {
        mybutton.style.display = "block";
      } else {
        mybutton.style.display = "none";
      }

    }
  }, [top]);

  return (
    <button
      id="myBtn"
      className={styles.Scrolltotop}
      onClick={() => {
        Scroll();
      }}
    >
      <FaArrowUp />
    </button>
  );
}

export default ScrolltoTop;
