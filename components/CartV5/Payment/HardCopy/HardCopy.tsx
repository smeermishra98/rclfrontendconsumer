import React from "react";
import styles from "./HardCopy.module.scss";
import { Checkbox } from "@mui/material";
import { BsFillInfoCircleFill } from "react-icons/bs";
import { useCart } from "../../../../src/providers/cart";
import HardCopyModal from "./HardCopyModal";

function HardCopy() {
  const { isHardCopyAdded, addRemoveHardCopy,  } = useCart();
  const [open, setOpen] = React.useState(false);

  // ------------------Gtag Event----------------
  const hardCopyEvent = () => {
    window?.gtag("event", isHardCopyAdded ? "rcl_hardcopy_checkbox_click_remove" : "rcl_hardcopy_checkbox_click", {
      location: 'cart_payment_page'
    });

    window?.Moengage?.track_event(isHardCopyAdded ? "rcl_hardcopy_checkbox_click_remove" : "rcl_hardcopy_checkbox_click", {
      location: 'cart_payment_page'
    });
  }

  return (
    <>
      <div className={styles.hard__copy__wrapper}>
        <div className={styles.top}>
          <h6>Hard Copy Reports</h6>
          <p>
            E-reports will be sent on your SMS, WhatsApp, & e-mail. Additionally
            you can get a hard copy of your reports by paying ₹150
          </p>
        </div>
        <div className={styles.bottom}>
          <Checkbox
            checked={isHardCopyAdded}
            onChange={() =>{hardCopyEvent(), addRemoveHardCopy(isHardCopyAdded)}}
            sx={{
              "&.Mui-checked": {
                color: "#0E3F6C",
              },
              "& .MuiSvgIcon-root": { fontSize: 24 },
              marginLeft: "4px",
            }}
          />
          <p>Add Hard Copy Reports @ ₹150</p>
          <span onClick={() => setOpen(true)}>
            <BsFillInfoCircleFill />
          </span>
        </div>
      </div>

      <HardCopyModal open={open} setOpen={setOpen} />
    </>
  );
}

export default HardCopy;
