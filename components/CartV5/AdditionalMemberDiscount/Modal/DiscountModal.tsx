import React from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import styles from "./DiscountModal.module.scss";

interface Props {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  discount: any;
}

function DiscountModal({ open, setOpen, discount }: Props) {
  const handleClose = () => setOpen(false);

  const modalPackageData = {
    1: {
      perPersonCost: Math.ceil(799 * 2 * 0.05) / 2,
      discount: Math.ceil(799 * 2 * 0.05),
    },
    2: {
      perPersonCost: Math.ceil(799 * 3 * 0.1) / 3,
      discount: Math.ceil(799 * 3 * 0.1),
    },
    3: {
      perPersonCost: Math.ceil(799 * 4 * 0.15) / 4,
      discount: Math.ceil(799 * 4 * 0.15),
    },
  };

  return (
    <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box>
          <div className={styles.discount__modal__wrapper}>
            <h4>How can you get discounts on health tests/packages ?</h4>

            <ul>
              <li>
                Add more than {discount?.member}{" "}
                {discount?.member > 1 ? "members" : "member"} to your health
                package or test and get an extra {discount?.percent}% discount
                on your booking (minimum cart amount greater than ₹800 )
              </li>
              <li>
                <span>Eg. </span>
                For Smart Full Body checkup package Discounted cost: ₹
                {modalPackageData[discount?.member]?.perPersonCost}/person{" "}
                <br />
                Discount: ₹{modalPackageData[discount?.member]?.discount}
              </li>
            </ul>

            <button onClick={() => setOpen(false)}>Got it</button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}

export default DiscountModal;
