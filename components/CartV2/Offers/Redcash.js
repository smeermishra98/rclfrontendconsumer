import { Checkbox } from "@mui/material"
import Image from "next/legacy/image"
import { isMobile } from "../../../shared/utils"
import { useCart } from "../../../src/providers/cart"
import styles from "./Offers.module.css"

const Redcash = () => {

  const { cartInfo, userInfo, applyRedCash, offer } = useCart()

  const disableRedcash = () => {
    if (offer.type !== null && !(offer.type === 'clubbed' || offer.type === 'redcash' || offer.type === 'referral'))
      return true
    return false;
  }

  return (
    <>
      {userInfo.redcash.coins ? (
        <div
          className={`${styles.offers__referral__section} ${disableRedcash() ? styles.offers__disable__offer : ""}`}
          style={{ borderTop: "1px solid #e1ebed" }}
        >
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b1c99256-8d16-4729-9efa-9964a083834a.png"
            width={isMobile() ? 16 : 21}
            height={isMobile() ? 16 : 21}
            alt="Wallet Icon"
          />
          <div className={styles.offers__referral__mono__div__text}>
            <p> Redcash Used ₹{cartInfo.redcash.amount} </p>
            <p> Available Redcash Balance ₹{userInfo.redcash.coins} </p>
          </div>
          <Checkbox
            checked={cartInfo.redcash.applied}
            onChange={() => applyRedCash(!cartInfo.redcash.applied)}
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
  )
}

export default Redcash;