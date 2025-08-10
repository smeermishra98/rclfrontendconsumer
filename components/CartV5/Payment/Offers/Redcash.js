import { useState } from "react";
import { useCart } from "../../../../src/providers/cart";

import { Checkbox, SwipeableDrawer } from "@mui/material";

import { getDrawerAnchor, getDrawerBorderRadius, getDrawerHeight } from "../../../../shared/utils";

import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import { RxCross2 } from "react-icons/rx";
import styles from "./Offers.module.css"

const RedcashSummary = ({ setOpenRedcashDrawer }) => {
  const { cartInfo, userInfo, editBookingData } = useCart()
  const availableRedcash= (userInfo?.redcash?.coins ?? 0) + (editBookingData?.redcashUsed ?? 0);
  const getRedeemableRedcash = () => {
    let redCash = cartInfo.discountedPrice * ((userInfo.redcash.redcash_percentage ?? 10) / 100);
    redCash = Math.floor(Math.min(redCash, availableRedcash));
    return redCash;
  }

  return (
    <div className={styles.redcashSummaryCont}>
      <div className={styles.redcashSummaryHeadCont}>
        <span>RedCash</span>
        <RxCross2 onClick={() => setOpenRedcashDrawer(false)} />
      </div>
      <div className={styles.redcashSummaryValuesCont}>
        <p>You can pay up to {userInfo?.redcash?.redcash_percentage ?? "5"}% of the order value <br />in RedCash.</p>
        <div>
          <span>Points Available</span>
          <span style={{ color: 'black' }}>{ availableRedcash}</span>
        </div>
        <div>
          <span>Points Redeemable</span>
          <span style={{ color: 'black' }}>{cartInfo?.redcash?.amount || getRedeemableRedcash()}</span>
        </div>
        {/* <div>
          <span>Points Available</span>
          <span style={{ color: 'black' }}>{userInfo.redcash.coins}</span>
        </div>
        <div>
          <span>RedCash applied in current booking</span>
          <span style={{ color: '#0E3F6C' }}>{cartInfo.redcash.amount}</span>
        </div> */}
      </div>
    </div>
  )
}

const Redcash = () => {
  const { cartInfo, userInfo, offer, applyRedCash, editBookingData } = useCart();

  const [openRedcashDrawer, setOpenRedcashDrawer] = useState(false);

  const disableRedcash = () => {
    if (offer.type !== null && offer.type !== 'redcash')
      return true
    return false;
  }
  const availableRedcash= (userInfo?.redcash?.coins ?? 0) + (editBookingData?.redcashUsed ?? 0);
  const redeemRedcashHandler = () => {
    // ------------------Gtag Event----------------
    window?.gtag("event", cartInfo?.redcash?.applied ? "rcl_redcash_checkbox_click_remove" : "rcl_redcash_checkbox_click", {
      location: 'cart_payment_page'
    });

    window?.Moengage?.track_event(cartInfo?.redcash?.applied ? "rcl_redcash_checkbox_click_remove" : "rcl_redcash_checkbox_click", {
      location: 'cart_payment_page'
    });

    // if (!cartInfo?.redcash?.applied) {
    //   gtag && gtag("event", "cart_redeem_redcash", {
    //     page_title: "Payment",
    //   });
    // }
    // ------------------End Gtag Event----------------

    applyRedCash(!cartInfo?.redcash?.applied)
  }

  const infoClickHandler = (e) => {
    setOpenRedcashDrawer(true);
  }

  return (
    <>
      {availableRedcash > 0 && (
        <div className={`${styles.offerCont} ${styles.redcashCont} ${disableRedcash() && styles.disableOffer} ${offer.type === 'redcash' && styles.selectedOffer}`}>
          <Checkbox
            checked={cartInfo.redcash.applied}
            onChange={() => redeemRedcashHandler()}
            sx={{
              "&.Mui-checked": {
                color: "#0E3F6C",
              },
              "& .MuiSvgIcon-root": { fontSize: 24 },
              marginLeft: '4px',
            }}
          />
          <span className={styles.offerHead}>Redeem up to <em>₹{availableRedcash} RedCash</em></span>
          <InfoRoundedIcon className={styles.info} onClick={infoClickHandler} />
        </div>
      )}

      <SwipeableDrawer
        open={openRedcashDrawer}
        onOpen={() => { }}
        onClose={() => { setOpenRedcashDrawer(false) }}
        anchor={getDrawerAnchor()}
        sx={{
          "& .MuiDrawer-paper": {
            height: getDrawerHeight('auto'),
            borderRadius: getDrawerBorderRadius('15px 15px 0 0'),
            // overflowY: deviceType === 'mobile' ? "visible" : "scroll",
          },
          // "&.MuiDrawer-modal": {
          //   zIndex: "2100",
          // },
        }}
      >
        <RedcashSummary setOpenRedcashDrawer={setOpenRedcashDrawer} />
      </SwipeableDrawer>
    </>
  )
}

export default Redcash;