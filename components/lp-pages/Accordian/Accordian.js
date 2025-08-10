import React, { useState } from "react";
import styles from "./Accordian.module.css";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";

function Accordian({ parameter, description }) {
  const [expand, setExpand] = useState(false);

  return (
    <div className={styles.banner__parameter__accordian}>
      <div
        className={styles.upper__deck}
        onClick={() => {
          setExpand(!expand);
        }}
      >
        <div>
          <p>Parameters</p> • {parameter} {+parameter === 1 ? "Test" : "Tests"} Included{" "}
        </div>
        {expand ? (
          <BsChevronUp
            color={"#000000"}
            style={{
              fontWeight: "600",
            }}
          />
        ) : (
          <BsChevronDown
            color={"#000000"}
            style={{
              fontWeight: "600",
            }}
          />
        )}
      </div>

      {expand && <div className={styles.lower__deck}>{description}</div>}
    </div>
  );
}

export default Accordian;
