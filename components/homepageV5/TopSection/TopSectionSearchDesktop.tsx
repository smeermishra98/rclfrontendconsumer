import DesktopSearch from "../../HeaderV5/DesktopSearch/DesktopSearch";
import styles from "./TopSection.module.scss";
import { useEffect } from "react";

const TopSectionSearchDesktop = ({ observer }) => {

  useEffect(() => {
    if (observer) {
      let ele = document.getElementById('desktop-top-section')
      // console.log('ele', ele);
      ele && observer.observe(ele)
    }

    return () => {
      let ele = document.getElementById('desktop-top-section')
      observer && ele && observer.unobserve(ele)
    }
  }, [observer])

  return (
    <div className={styles["banner__input--desktop"]}>
      <h1>Looking for a test ?</h1>
      {/* @ts-ignore */}
      <DesktopSearch id={'desktop-top-section'} />
    </div>
  );
};

export default TopSectionSearchDesktop;
