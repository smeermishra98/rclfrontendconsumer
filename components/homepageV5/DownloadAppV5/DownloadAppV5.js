import React from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import styles from "./DownloadAppV5.module.scss";

const DownloadAppV5 = () => {
  const router = useRouter();

  // fucntion for gtags and moengage events handle click android user click on playstore link
  function handleAndroidClick() {
    //----------------------GA--------------------------------
    window.gtag("event", "download_app_android", {
      page_title: router?.asPath === "/" ? "Home Page" : router?.asPath,
    });

    //------------------Moengage-------------------------
    if (window?.Moengage)
      window.Moengage.track_event("download_app_android", {
        version: "v5",
        page_title: router?.asPath === "/" ? "Home Page" : router?.asPath,
        version: "v5",
      });
  }

  // fucntion for gtags and moengage events handle click ios user click on playstore link
  function handleIosClick() {
    //----------------------GA--------------------------------
    window.gtag("event", "download_app_ios", {
      page_title: router?.asPath === "/" ? "Home Page" : router?.asPath,
    });

    //------------------Moengage-------------------------
    if (window?.Moengage)
      window.Moengage.track_event("download_app_ios", {
        version: "v5",
        page_title: router?.asPath === "/" ? "Home Page" : router?.asPath,
        version: "v5",
      });
  }

  // onelink for entire downloadbanner click
  const oneLink = () => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const isIOS = /iPad|iPhone|iPod/.test(userAgent) && !window.MSStream;
    const isAndroid = /android/i.test(userAgent);

    if (isIOS) {
      router.push("https://apps.apple.com/in/app/redcliffe-labs/id1602990503");
    } else if (isAndroid) {
      router.push(
        "https://play.google.com/store/apps/details?id=com.redcliffelabs"
      );
    }
  };

  return (
    <div className={styles.downloadApp} onClick={oneLink}>
      <div className={styles.downloadApp__text}>
        <p className={styles.downloadApp__text__heading}>Download Our App</p>
        <p className={styles.downloadApp__text__subHeading}>
          To track your booking and get your reports
        </p>
      </div>
      <div className={styles.downloadApp__links}>
        <a
          href="https://apps.apple.com/in/app/redcliffe-labs/id1602990503"
          target="_blank"
          rel="noreferrer"
          onClick={handleIosClick}
        >
          <Image
            className={styles.downloadApp__links__appStore}
            src={"https://staticcdn.redcliffelabs.com/media/gallary-file/None/f6969c79-60be-470d-9127-69220d32b859.png"}
            width={118}
            height={35}
            alt="appstore image"
          />
        </a>
        <a
          href="https://play.google.com/store/apps/details?id=com.redcliffelabs"
          target="_blank"
          rel="noreferrer"
          onClick={handleAndroidClick}
        >
          <Image
            className={styles.downloadApp__links__playStore}
            src={"https://staticcdn.redcliffelabs.com/media/gallary-file/None/dccf7ade-8b81-4502-bb23-fc5d49c85297.png"}
            width={118}
            height={35}
            alt="playstore image"
          />
        </a>
      </div>
    </div>
  );
};

export default DownloadAppV5;
