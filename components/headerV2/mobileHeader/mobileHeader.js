import CityAndAddress from "../cityAndAddress/cityAndAddress";
import Profile from "../profile/profile";
import MobileSearch from "./mobileSearch/mobileSearch";
import UploadPrescription from "../uploadPrescription/uploadPrescription";

import styles from "./mobileHeader.module.css"

const MobileHeader = () => {
  return (
    <>
      <div className={styles.mobileHeaderTopBar}>
        <CityAndAddress />
        <Profile />
      </div>
      <div id='mobile-header-bottom-bar' className={styles.mobileHeaderBottomBar}>
        <MobileSearch />
        <UploadPrescription />
      </div>
      <hr className={styles.horizontalLine} />
    </>
  )
}

export default MobileHeader;