import React from "react";
import styles from "./header.module.scss";

import WhatsAppIcon from "../../assets/svg/whatsapp_green.svg";
import CallIcon from "../../assets/svg/call_new.svg";

const WhatsappAndCall = () => {
  function handleWhatsAppClick() {
    //----------------------GA--------------------------------
    window.gtag("event", "home_whatsapp_call", {
      page_title: "Home Page",
    });

    //------------------Moengage-------------------------
    if (window?.Moengage)
      window.Moengage.track_event("home_whatsapp_call", {
        version: "v5",
        page_title: "Home Page",
        version: "v5",
      });
  }
  const supportCallEvent = () => {
    window?.gtag("event", "rcl_call_us_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_call_us_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
  }
  // function handleCallIconClick() {
  //   //----------------------GA--------------------------------
  //   window.gtag("event", "home_phone_call", {
  //     page_title: "Home Page",
  //   });

  //   //------------------Moengage-------------------------
  //   if (window?.Moengage)
  //     window.Moengage.track_event("home_phone_call", {
  //       version: "v5",
  //       page_title: "Home Page",
  //       version: "v5",
  //     });
  // }
  return (
    <div className={styles.header__contact}>
      <div className={styles.header__contact__whatsapp}>
        <a
          href="https://api.whatsapp.com/send?phone=918988980606&amp;text=Hi, can you assist me?"
          onClick={handleWhatsAppClick}
          aria-label="Contact on WhatsApp"
        >
          <WhatsAppIcon />
        </a>
      </div>
      <div className={styles.header__contact__call}>
        <a
          href={"tel:898 898 8787"}
          onClick={supportCallEvent}
          aria-label="Call"
        >
          <CallIcon />
        </a>
      </div>
    </div>
  );
};

export default WhatsappAndCall;
