import React from "react";

import { CircularProgress, SwipeableDrawer } from "@mui/material";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
} from "../../../../shared/utils";
import styles from "./DeleteAddress.module.css";
import { AiOutlineClose } from "react-icons/ai";
import {
  deleteAddress,
  selectAddressLoading,
} from "../../../../src/slice/userSlice";

function DeleteAddress({
  open,
  setOpen,
  addressDetails,
  setOpenAddressDetails,
}) {
  const dispatch = useDispatch();
  const [addressDeleted, setAddressDeleted] = useState(false);
  const addressLoading = useSelector(selectAddressLoading);

  useEffect(() => {
    if (!addressLoading && addressDeleted) {
      setOpen(false);
    }
  }, [addressLoading]);

  const deleteAddressHandler = () => {
    let data = {
      addressId: addressDetails.id,
    };
    dispatch(deleteAddress(data));
    setAddressDeleted(true);
  };

  return (
    <div>
      <SwipeableDrawer
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => {
          setOpen(false);
        }}
        anchor={getDrawerAnchor()}
        sx={{
          "& .MuiDrawer-paper": {
            borderRadius: getDrawerBorderRadius(),
          },
        }}
        ModalProps={{ keepMounted: false, disablePortal: true }}
      >
        <div className={styles.delete__address__wrapper}>
          <div className={styles.head}>
            <h6>Delete Address</h6>

            <div className={styles.cross} onClick={() => setOpen(false)}>
              <AiOutlineClose />
            </div>
          </div>

          <div className={styles.mid}>
            <p>Are you sure you want to delete this address?</p>

            <div className={styles.btn__wrapper}>
              <button
                className={styles.button}
                onClick={() => deleteAddressHandler()}
              >
                {addressLoading ? (
                  <CircularProgress
                    style={{ color: "#2b2b2b" }}
                    size={15}
                    thickness={6}
                  />
                ) : (
                  "Yes"
                )}
              </button>
              <button
                className={styles.button}
                onClick={() => {
                  setOpen(false);
                  setOpenAddressDetails(true);
                }}
              >
                No
              </button>
            </div>
          </div>
        </div>
      </SwipeableDrawer>
    </div>
  );
}

export default DeleteAddress;
