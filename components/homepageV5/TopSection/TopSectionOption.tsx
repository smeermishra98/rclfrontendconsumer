import Link from "next/link";
import React from "react";

import styles from "./TopSection.module.scss";

interface IProps {
  Icon: any;
  text: string;
  optionCss?: React.CSSProperties;
  iconCss?: React.CSSProperties;
  link: string;
}

const TopSectionOption: React.FC<IProps> = ({
  Icon,
  text,
  optionCss,
  iconCss,
  link,
}) => {
  function handleGTag() {
    if (link === "/recommendation") {
      // @ts-ignore
      window.gtag("event", "home_package_selector", {
        page_title: "Home Page",
      });

      //------------------Moengage-------------------------
      // @ts-ignore
      if (window?.Moengage)
        // @ts-ignore
        window.Moengage.track_event("home_package_selector", {
          page_title: "Home Page",
          version: "v5",
        });
    } else if (link === "/uploadprescription") {
      // @ts-ignore
      window.gtag("event", "rx_home_btn_click", {
        page_title: "Home Page",
      });

      //------------------Moengage-------------------------
      // @ts-ignore
      if (window?.Moengage)
        // @ts-ignore
        window.Moengage.track_event("rx_home_btn_click", {
          page_title: "Home Page",
          version: "v5",
        });
    }
  }

  return (
    // eslint-disable-next-line @next/next/link-passhref
    <Link
      className={styles.banner__option}
      style={optionCss}
      href={link}
      onClick={handleGTag}
    >
      <div className={styles["banner__option--icon"]} style={iconCss}>
        <Icon />
      </div>
      <p>{text}</p>
    </Link>
  );
};

export default TopSectionOption;
