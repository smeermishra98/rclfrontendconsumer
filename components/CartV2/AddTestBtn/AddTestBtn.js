import Link from "next/link";
import React from "react";
import { ripple } from "../../../shared/utils";
import styles from "./AddTestBtn.module.css";

function AddTestBtn() {
  const addButtonClickHandler = (e) => {
    ripple(e, 250);
    gtag("event", "cart_add_more_tests", {
      screen_name: "cart",
    });
  };

  return (
    <Link href="/search">
      <a
        className={styles.add__test__btn__wrapper}
        onClick={addButtonClickHandler}
      >
        + Add More Tests
      </a>
    </Link>
  );
}

export default AddTestBtn;
