import React, { useState, useEffect } from "react";
import MyAddress from "../../components/Dashboard/MyAddress";
import AddAddress from "../../components/Dashboard/AddAddress-old";
import DashboardMenu from "../../components/Dashboard/DashboardMenu";
import Header from "../../components/Header";
import Drawer from "@mui/material/Drawer";
import { AddressForm } from "../../components/checkout/ToggleComponents";
import { getAddresses } from "../../src/slice/BookingSlice";

import { useSelector, useDispatch } from "react-redux";
import * as styles from "../../components/Dashboard/AddAddress-old.module.css";
import { IoChevronBack } from "react-icons/io5";
import { useRouter } from "next/router";
import AddressForm2 from "../../components/checkout/AddressForm";
import Loader from "../../assets/Loader/Loader_white.gif";
import { setIsDisableLocality } from "../../src/slice/localcartSlice";
// import Loader from "../../components/Loader/Loader";

function Myaddress() {
  const dispatch = useDispatch();

  const [addAddress, setAddress] = useState(false);
  const [addressType, setAddressType] = useState("newAddress");
  const [openDrawer, setDrawer] = useState({ type: "newAdd", drawer: false });
  const [editableAddress, setEditableAdreess] = useState({});
  const [windowWidth, setWidth] = useState();
  // const [addressLength, setAddressLength] = useState([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  let citySel = useSelector((state) => state.city.citySelect);
  const { addresses } = useSelector((state) => state.BookingSlice);

  let addressLength = [];
  if (addresses && addresses?.length)
    addressLength = [...addresses?.filter((add) => add.latitude !== null)];

  const handleAddress = () => {
    setAddress(!addAddress);
    setAddressType("newAddress");
  };

  useEffect(() => {
    if (window.screen) {
      setWidth(window.screen.width);
    }

    const userDetails = JSON.parse(localStorage.getItem("user"));
    const data = {
      token: userDetails?.token,
    };
    dispatch(getAddresses(data));
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, [addressLength]);

  const backHandler = () => {
    document.body.style.pointerEvents = "none";
    window.showProfileDrawer = true;
    router.back();
  };
  return (
    <>
      {windowWidth > 768 ? (
        <Header />
      ) : (
        <div className={styles.add__address__mobile__header}>
          <span onClick={() => backHandler()}>
            <IoChevronBack />
          </span>

          <h3>My Addresses</h3>
        </div>
      )}

      <div className={styles.add__address__container__div}>
        <div className="desktopView">
          <DashboardMenu />
        </div>

        {loading ? (
          <>
            <div className={styles.add__address__loader__parent}>
              <img src={Loader.src} />
            </div>
          </>
        ) : (
          <>
            {addAddress ? (
              <div className={styles.add_address__parent__container}>
                <AddAddress
                  addressShow={addAddress}
                  handelDisplay={setAddress}
                  addressType={addressType}
                  setAddressType={setAddressType}
                />
              </div>
            ) : addressLength.length > 0 ? (
              <div className={styles.add_address__parent__container}>
                <MyAddress
                  addressType={addressType}
                  setAddressType={setAddressType}
                />
                <div className="d_flex d_JCC d_AIC">
                  {addressType === "newAddress" ? (
                    <button
                      className={styles.add__address__btn}
                      onClick={() => {
                        setDrawer({ drawer: true });
                        dispatch(setIsDisableLocality(false));
                      }}
                    >
                      + Add Address
                    </button>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            ) : (
              <div
                className={styles.add_address__address__form__parent__container}
              >
                <AddressForm2 />
              </div>
            )}
          </>
        )}
      </div>

      <Drawer
        anchor={windowWidth > 780 ? "right" : "bottom"}
        open={openDrawer.drawer}
        onClose={() => {
          setDrawer({ drawer: false, type: "addNew" }), setEditableAdreess("");
        }}
      >
        <div />
        {/* {activeToggle === "Address" ? ( */}
        <AddressForm
          windowWidth={windowWidth}
          title={"ADD ADDRESS"}
          setDrawer={setDrawer}
          openDrawer={openDrawer}
          editableAddress={editableAddress}
          desc={"Your sample will be collected as per details"}
          citySelected={citySel}
        />
      </Drawer>
      {/* <Footer /> */}
    </>
  );
}

export default Myaddress;
