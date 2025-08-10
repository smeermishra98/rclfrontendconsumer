import Link from "next/link";
import Image from "next/image";
import Menu from "./Menu/Menu";
import City from "./City/City";
// import redcliffeLogo from "../../assets/images/logo.png";
import WhatsappAndCall from "./WhatsappAndCall";
import styles from "./header.module.scss";
import { useRouter } from "next/router";

const MobileHeader = () => {
   const router = useRouter();

  // GTA Events
  const logoEvent = () => {
    window?.gtag("event", "rcl_header_logo_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
    window?.Moengage?.track_event("rcl_header_logo_click", {
      screen_name: `https://redcliffelabs.com/${router?.asPath}`
    });
  }

  return (
    <div className={styles.header__mobile}>
      <div className={styles.header__mobile__top}>
        <div className={styles.header__mobile__menu}>
          <Menu />
          <Link className={styles.header__mobile__logo} href="/" onClick={logoEvent} passHref >
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/03414158-3ba9-4dfb-9064-568f1109a7ea.png"
              alt="redcliffelabs logo"
              width={69}
              height={27}
              style={{ width: "100%", height: "100%" }}
              priority
            />
          </Link>
        </div>
        <WhatsappAndCall />
      </div>
      <City />
    </div>
  );
};

export default MobileHeader;
