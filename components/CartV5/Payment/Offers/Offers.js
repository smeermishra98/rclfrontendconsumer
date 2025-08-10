import { useState } from "react";

import Coupon from "./Coupon";
import Redcash from "./Redcash";

import { ripple } from "../../../../shared/utils";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./Offers.module.css";
import MemberDiscount from "./MemberDiscount";

const Offers = ({ setCartErrorMessage }) => {
  const [showOffers, setShowOffers] = useState(true);

  const offersClickHandler = (e) => {
    ripple(e, 250);
    setShowOffers(!showOffers);
  };

  return (
    <div>
      <div className={styles.headCont} onClick={offersClickHandler}>
        <div>
          <h6>Offers</h6>
          <p>Only one offer at a time is allowed</p>
        </div>
        <ExpandMoreIcon
          style={{ transform: showOffers ? "rotate(-180deg)" : "rotate(0deg)" }}
        />
      </div>
      <div
        className={styles.offersWrapper}
        style={{
          maxHeight: showOffers ? "unset" : "0px",
          paddingTop: showOffers ? "20px" : "0px",
        }}
      >
        <Redcash />
        <MemberDiscount />
        <Coupon setCartErrorMessage={setCartErrorMessage} />
      </div>
    </div>
  );
};

export default Offers;
