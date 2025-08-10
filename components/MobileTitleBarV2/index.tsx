import React from "react";
import { useRouter } from "next/router";
import { ripple } from "../../shared/utils";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import styles from "./mobile.module.scss";
import WhatsappAndCall from "../HeaderV5/WhatsappAndCall";
interface IProps {
  title: string;
  sappbtn?: string;
  onBack?: () => {} | void;
  sappBtnHandeler?: () => {};
  showWhatsappAndCall?: boolean;
  showBackButton?: boolean;
  AdditionalButton?: any;
}

const MobileTitleBarV2: React.FC<IProps> = ({
  title,
  onBack,
  sappbtn,
  sappBtnHandeler,
  AdditionalButton,
  showWhatsappAndCall = false,
  showBackButton = true,
}) => {
  const router = useRouter();
  const backHandler = (e: any) => {
    //----------------Event---------------
    window?.gtag("event", "rcl_back_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_back_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
    //---------------------EndEvent---------------------------------

    // @ts-ignore
    const referer = window?.referer;

    if (referer === null) {
      router.replace("/");
      return;
    }

    if (onBack) {
      onBack();
    } else {
      ripple(e, 250);
      const isFromGoogle =
        document.referrer && !document.referrer.includes("redcliffelabs");

      // Consider SEO and ethical implications before enabling
      if (isFromGoogle && router.back) {
        router.replace("/");
      } else {
        router.back();
      }
    }
  };

  return (
    <div className={styles.mobileTitleBar}>
      <div className={styles.mobileTitleBar__first}>
        {showBackButton && (
          <div className={styles.mobileTitleBar__icon} onClick={backHandler}>
            <ArrowBackIosIcon />
          </div>
        )}
        <p className={styles.mobileTitleBar__title}>{title}</p>
      </div>
      <div
        className={styles.mobileTitleBar__sapp__btn}
        onClick={sappBtnHandeler}
      >
        {sappbtn}
      </div>
      {AdditionalButton}

      {showWhatsappAndCall ? <WhatsappAndCall /> : null}
    </div>
  );
};

MobileTitleBarV2.defaultProps = {
  AdditionalButton: () => null,
};

export default MobileTitleBarV2;
