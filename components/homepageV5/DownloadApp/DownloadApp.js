import styles from "./DownloadApp.module.css";
import Image from "next/image";
import { useRouter } from "next/router";

const DownloadApp = () => {
  const router = useRouter();
  function handleAndroidClick() {
    //----------------------GA--------------------------------
    window.gtag("event", "download_app_android", {
      page_title: "Home Page",
    });

    //------------------Moengage-------------------------
    if (window?.Moengage)
      window.Moengage.track_event("download_app_android", {
        version: "v5",
        page_title: "Home Page",
        version: "v5",
      });
  }

  function handleIosClick() {
    //----------------------GA--------------------------------
    window.gtag("event", "download_app_ios", {
      page_title: "Home Page",
    });

    //------------------Moengage-------------------------
    if (window?.Moengage)
      window.Moengage.track_event("download_app_ios", {
        version: "v5",
        page_title: "Home Page",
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
    <section className="main-container">
      <div className={styles.download__app__card}>
        <Image
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e649b207-4240-4201-97d7-12dd89381806.png"
          fill
          alt="download app banner"
          onClick={oneLink}
        />
        <div className={styles.download__app__content}>
          <p>Download Our App</p>
          <a
            href="https://play.google.com/store/apps/details?id=com.redcliffelabs"
            target="_blank"
            rel="noreferrer"
            onClick={handleAndroidClick}
          >
            <Image
              className={styles.imgLink}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c15cf79e-001f-446a-8c97-2b8f142dfbb4.png"
              width={118}
              height={35}
              alt="playstore image"
            />
          </a>

          <a
            href="https://apps.apple.com/in/app/redcliffe-labs/id1602990503"
            target="_blank"
            rel="noreferrer"
            onClick={handleIosClick}
          >
            <Image
              className={styles.imgLink}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/584a8914-e48d-432d-95fd-2f6e5508ad83.png"
              width={118}
              height={35}
              alt="appstore image"
            />
          </a>
        </div>
      </div>
    </section>
  );
};
export default DownloadApp;
