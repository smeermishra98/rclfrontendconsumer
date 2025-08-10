import React, { useState, useEffect } from "react";
import { SwipeableDrawer } from "@mui/material";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
} from "../../../shared/utils/drawer";
import { IoClose } from "react-icons/io5";
import styles from "./Upsell.module.css";
import Image from "next/image";
import axios from "axios";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import { useCart } from "../../../src/providers/cart";
import { CircularProgress } from "@mui/material";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { userStatus } from "../../Prescription/commonFunction";
import { useDeviceType } from "../../../customHooks";

let updatePackage = false;

function UpsellPackage({ upgradePackage, open, setOpen, setUpgradePackage }) {
  const {
    removePackageFromCart,
    cartInfo,
    cart,
    addPackageToCart,
    loading,
    setAddOnPackage,
  } = useCart();
  const router = useRouter();
  const deviceType = useDeviceType();

  const [packagedata, setPackagedata] = useState("");
  const [updateStatus, setUpdateStatus] = useState(false);
  const [startTime, setStartTime] = useState(new Date());
  const userProfileDetails = useSelector(
    (state) => state.loginPageSlice?.useProfile?.profile
  );
  const userCity = useSelector((state) => state.city?.citySelect);

  let features = upgradePackage?.upgrade?.why_recommended.split("\r\n");

  useEffect(() => {
    upgradePackage?.upgrade?.addon?.slug &&
      axios
        .get(
          `${PrefixApi}package/data/${upgradePackage?.upgrade?.addon?.slug}/?city=${userCity}`
        )
        .then((res) => {
          setPackagedata(res.data);
        })
        .catch((err) => {});

    setStartTime(new Date());
  }, [upgradePackage?.upgrade?.addon?.slug]);

  const addPackageHandler = () => {
    addPackageToCart(packagedata);
    setUpdateStatus(true);
    updatePackage = false;
  };

  useEffect(() => {
    if (updatePackage) {
      addPackageHandler();
    }
  }, [cart]);

  let checkIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/2bf0818b-5b41-4146-b630-9d559a449e7f.png";

  const upgradeHandler = async () => {
    if (!updateStatus) {
      // GA EVENT

      const user = (await userStatus(
        userProfileDetails?.phonenumber
          ? userProfileDetails?.phonenumber
          : userProfileDetails?.username
      ).already_exists)
        ? "new_user"
        : "old_user";

      gtag("event", "upsell_package_upgrade", {
        currency: "INR",
        value:
          packagedata?.package_city_prices?.offer_price ||
          packagedata?.offer_price,
        item_id: upgradePackage?.id,
        item_name: upgradePackage?.name,
        time_spent_on_overlay: (new Date() - startTime) / 1000,
        items: [
          {
            price:
              upgradePackage?.package_city_prices?.offer_price ||
              upgradePackage?.offer_price,
            total_cart_value: cartInfo?.totalPrice,
          },
        ],
      });

      // GA EVENT END

      let index = "";

      for (let i = 0; i < cart.length; i++) {
        if (cart[i].product.package.id === upgradePackage?.id) {
          index = i;
          break;
        }
      }

      removePackageFromCart(
        cart[index]?.product?.id,
        cart[index]?.product?.package?.id,
        cart[index]
      );

      updatePackage = true;
    } else {
      router.push("/checkout");
      setOpen(false);
      setUpgradePackage(null);
      setUpdateStatus(false);
    }
  };

  const drawerCloseHandler = async () => {
    setOpen(false);
    setUpgradePackage(null);
    setAddOnPackage([]);
    setUpdateStatus(false);

    const user = (await userStatus(
      userProfileDetails?.phonenumber
        ? userProfileDetails?.phonenumber
        : userProfileDetails?.username
    ).already_exists)
      ? "new_user"
      : "old_user";

    // GA EVENT

    gtag("event", "upsell_package_exit", {
      currency: "INR",
      value:
        packagedata?.package_city_prices?.offer_price ||
        packagedata?.offer_price,
      items: [
        {
          item_id: upgradePackage?.id,
          item_name: upgradePackage?.name,
          price:
            upgradePackage?.package_city_prices?.offer_price ||
            upgradePackage?.offer_price,
          upgrade_status: updateStatus ? "upgraded" : "not_upgraded",
          time_spent_on_overlay: (new Date() - startTime) / 1000,

          // user_type: userProfileDetails ? user : "not_logged_in",
          // total_cart_value: cartInfo?.totalPrice,
        },
      ],
    });

    // GA EVENT END
  };

  return (
    <div>
      <SwipeableDrawer
        anchor={getDrawerAnchor()}
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => {
          drawerCloseHandler();
        }}
        sx={{
          "& .MuiDrawer-paper": {
            borderRadius: getDrawerBorderRadius(),
            overflowY: deviceType === "mobile" ? "visible" : "scroll",
            width: deviceType === "mobile" ? "unset" : "30%",
            height: getDrawerHeight(),
          },
          "&.MuiDrawer-modal": {
            zIndex: "2100",
          },
        }}
        ModalProps={{ keepMounted: false, disablePortal: true }}
      >
        <div
          className={styles.upsell__container}
          style={{
            borderRadius: deviceType === "mobile" ? "15px 15px 0 0" : "0",
            overflowY: deviceType === "mobile" ? "scroll" : "unset",
          }}
        >
          <div className={styles.head}>
            <h2>Here&#39;s a better package</h2>

            <IoClose size={20} onClick={() => drawerCloseHandler()} />
          </div>

          <p>
            This package covers other important parameters that our doctors
            recommend
          </p>

          <div className={styles.package__card}>
            <div className={styles.top}>
              <h4>{upgradePackage?.upgrade?.addon?.name}</h4>

              <div>
                {(packagedata?.package_city_prices?.tat_time ||
                  packagedata?.tat_time) && (
                  <p>
                    Report in{" "}
                    <span>
                      {packagedata?.package_city_prices?.tat_time ||
                        packagedata?.tat_time}
                    </span>
                  </p>
                )}
                {packagedata?.parameter && (
                  <p>
                    Parameters <span> {packagedata?.parameter} </span>
                  </p>
                )}
              </div>
            </div>
            <div className={styles.middle}>
              <p>
                {upgradePackage?.upgrade?.addon?.details
                  ? upgradePackage?.upgrade?.addon?.details
                  : upgradePackage?.upgrade?.addon?.description}
              </p>
            </div>

            <div className={styles.bottom}>
              <div className={styles.left}>
                <div className={styles.price}>
                  <p>
                    ₹
                    {packagedata?.package_city_prices?.offer_price ||
                      packagedata?.offer_price}
                  </p>
                  <p>
                    <span>
                      ₹
                      {packagedata?.package_city_prices?.package_price ||
                        packagedata?.package_price}
                    </span>
                  </p>
                </div>
                {/* <div className={styles.divider}></div>
                <div className={styles.discount}>
                  <p>
                    <strong>Get 10% OFF</strong>
                  </p>
                  <p>with your Redcash</p>
                </div> */}
              </div>

              <div className={styles.right}>
                <button
                  disabled={loading}
                  style={{
                    backgroundColor: updateStatus ? "#31CCB0" : "#e00646",
                  }}
                  onClick={() => upgradeHandler()}
                >
                  <>
                    {loading ? (
                      <>
                        <CircularProgress
                          style={{ color: "#fff" }}
                          size="12px"
                          thickness={8}
                        />
                      </>
                    ) : (
                      <>{updateStatus ? "Go to cart" : "Upgrade"}</>
                    )}
                  </>
                </button>
              </div>
            </div>
          </div>

          <div className={styles.features}>
            <h4>Why is it better?</h4>

            {features?.map((item, index) => (
              <div key={index}>
                <div className={styles.check}>
                  <Image
                    src={checkIcon}
                    alt={index}
                    // height={8}
                    // width={10}
                    fill
                  />
                </div>

                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </SwipeableDrawer>
    </div>
  );
}

export default UpsellPackage;
