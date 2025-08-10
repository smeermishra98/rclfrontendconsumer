import React from "react";
import styles from "./BottomSelector.module.css";
import { useRouter } from "next/router";

function BottomSelector({
  userAgent
}) {
  const router = useRouter();

  return (
    <div className={styles.bottom__div__wrapper}>
      <div className={styles.left__div}>
        <h4>
          <span>🤔</span>
          Still confused about your package search?
        </h4>
      </div>
      <div className={styles.right__div}>
        <button
          onClick={() => {
            gtag("event", "click_packageSelector");

            if(userAgent === "Web") {
              router.push("/recommendation");
            } else {
              window?.MyJSClient?.onPackageSelector("PackageSelector");
            }
          }}
        >
          Try package selector
        </button>
      </div>
    </div>
  );
}

export default BottomSelector;
