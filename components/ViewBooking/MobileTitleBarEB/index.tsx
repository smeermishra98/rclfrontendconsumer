import React from "react";
import { useRouter } from "next/router";
import { ripple } from "../../../shared/utils";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import styles from "./mobile.module.scss";
import WhatsappAndCall from "../../HeaderV5/WhatsappAndCall";
import ViewEditBooking from "../vieweditbooking";
import { useDeviceType } from "../../../customHooks";
interface IProps {
  title: string;
  sappbtn?: string;
  onBack?: () => {} | void;
  sappBtnHandeler?: () => {};
  showWhatsappAndCall?: boolean;
  showBackButton?: boolean;
  AdditionalButton?: any;
  bookingDetails?: any;
}

const MobileTitleBarEB: React.FC<IProps> = ({
  title,
  onBack,
  sappbtn,
  sappBtnHandeler,
  AdditionalButton,
  showWhatsappAndCall = false,
  showBackButton = true,
  bookingDetails= null,
}) => {
  const router = useRouter();
  const deviceType = useDeviceType();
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
      window.history.length > 1 ? router.back() : router.replace("/");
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
      {<AdditionalButton/>}

      {showWhatsappAndCall ? <WhatsappAndCall /> : null}
      {bookingDetails && deviceType==="desktop" && title === "Booking Details" && bookingDetails?.booking_type!=="b2b" && !bookingDetails?.center && !bookingDetails?.phlebo_start_time && bookingDetails?.booking_status !== "cancelled" && bookingDetails?.pickup_status !== "cancelled" && !bookingDetails?.phlebo_end_time && <ViewEditBooking bookingDetails={bookingDetails}/> }
      {/* {title === "Booking Details" && !bookingDetails?.phlebo_assign_time && bookingDetails?.booking_status !== "cancelled" && <ViewEditBooking bookingDetails={bookingDetails} />} */}
    </div>
  );
};

MobileTitleBarEB.defaultProps = {
  AdditionalButton: () => null,
};

export default MobileTitleBarEB;
