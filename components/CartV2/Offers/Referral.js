import { Checkbox } from "@mui/material";
import Image from "next/legacy/image";
import { isMobile } from "../../../shared/utils";
import { useCart } from "../../../src/providers/cart";
import styles from "./Offers.module.css";

const Referral = () => {

  const { cartInfo, userInfo, applyReferral, offer } = useCart()

  const disableReferral = () => {
    if (offer.type !== null && !(offer.type === 'clubbed' || offer.type === 'redcash' || offer.type === 'referral'))
      return true
    return false;
  }

  return (
    <>
      {(userInfo.referral.current_point && userInfo.redcash.coins) ? (
        <hr className={styles.offers__referral__redcash__divider} />
      ) : null}

      {userInfo.referral.current_point ? (
        <div className={`${styles.offers__referral__section} ${disableReferral() ? styles.offers__disable__offer : ""}`}>
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/79d5681d-112a-4bb1-8ac6-7b6badbbb9c5.png"
            width={isMobile() ? 16 : 21}
            height={isMobile() ? 16 : 21}
            alt="User Icon"
          />
          <div className={styles.offers__referral__mono__div__text}>
            <p> Referral Points Used ₹{cartInfo.referral.amount} </p>
            <p> Available Referral Balance ₹{userInfo.referral.current_point} </p>
          </div>
          <Checkbox
            checked={cartInfo.referral.applied}
            onChange={() => applyReferral(!cartInfo.referral.applied)}
            sx={{
              color: 'rgba(112, 112, 112, 1)',
              '&.Mui-checked': {
                color: 'rgba(49, 204, 176, 1)',
              },
              // padding: "0px",
              '& .MuiSvgIcon-root': { fontSize: 20 },
              marginLeft: "10px"
            }}
          />
        </div>
      ) : null}
    </>
  );
}

export default Referral;