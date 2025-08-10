import React, { useEffect } from "react";
import AddressComponent from "../../CartV5/AddressAndSlot/Address";
import styles from "./Address.module.css";
import { useDeviceType } from "../../../customHooks";
import MobileTitleBarV2 from "../../MobileTitleBarV2";
import { useDispatch, useSelector } from "react-redux";
import { getAddresses, selectAddresses } from "../../../src/slice/userSlice";
import { selectUserDetails } from "../../../src/slice/LoginPageSlice";
import { CircularProgress } from "@mui/material";
import EmptyScreen from "./EmptyScreen/EmptyScreen";

function Address() {
  const deviceType = useDeviceType();
  const dispatch = useDispatch();
  const userDetails = useSelector(selectUserDetails);
  const addresses = useSelector(selectAddresses);
  // const addresses = [];

  useEffect(() => {
    dispatch(getAddresses());
  }, [userDetails]);

  return (
    <div className={styles.address__wrapper}>
      {deviceType === "mobile" ? (
        <>
          <MobileTitleBarV2 title="Addresses" />
        </>
      ) : null}

      <h4>Saved Addresses</h4>

      <div className={styles.address__div} id="address-div">
        {addresses === null ? (
          <div className={styles.loading}>
            <CircularProgress
              style={{ color: "#659ac9" }}
              size={50}
              thickness={5}
            />
          </div>
        ) : addresses?.length > 0 ? (
          <>
            <AddressComponent type={"Profile"} />
          </>
        ) : (
          <>
            <EmptyScreen />
          </>
        )}
      </div>
    </div>
  );
}

export default Address;
