import React, { useEffect, useCallback, useState } from "react";
import { SwipeableDrawer } from "@mui/material";
import axios from "axios";
import styles from "./UpgradeDrawer.module.css";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
} from "../../../shared/utils";
import { IoCheckbox, IoClose } from "react-icons/io5";
import { useCart } from "../../../src/providers/cart";
import Heart from "../../../assets/svg/UpgradeDrawer/heart.svg";
import Money from "../../../assets/svg/UpgradeDrawer/money.svg";
import Notes from "../../../assets/svg/UpgradeDrawer/notes.svg";
import Rupee from "../../../assets/svg/UpgradeDrawer/rupee.svg";
import Labs from "../../../assets/svg/UpgradeDrawer/labs.svg";
import Tick from "../../../assets/svg/UpgradeDrawer/tick.svg";
import { userStatus } from "../../Prescription/commonFunction";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import { useDeviceType } from "../../../customHooks";
import { capitalize } from "../../../common";
import { IoChevronDown } from "react-icons/io5";

const Chips = ({ name }) => {
  return (
    <div className={styles.chips_container}>
      <Labs /> <p>{name}</p>
    </div>
  );
};

let updatePackage = false;

const UpgradeCardDetails = ({
  upgradeDetailDrawer,
  setUpgradeDetailDrawer,
  upgradeDetails,
  setShowPackageDetailsDrawer,
}) => {
  const { removePackageFromCart, cartInfo, cart, addPackageToCart } = useCart();
  const [upgradedPackage, setUpgradedPackage] = useState([]);
  const [upgradePackageData, setUpgradePackageData] = useState([]);
  const [startTime, setStartTime] = useState(new Date());
  const [expand, setExpand] = useState(false);
  const [contentExpand, setcontentExpand] = useState(false);
  const userProfileDetails = useSelector(
    (state) => state.loginPageSlice?.useProfile?.profile
  );

  const deviceType = useDeviceType();
  const router = useRouter();
  const userCity = useSelector((state) => state.city?.citySelect);

  const removeDuplicates = (array) => {
    return array.filter((v, i, a) => {
      return (
        a.findIndex((t) => t.id === v.id) === i &&
        a.map((t) => t.id).lastIndexOf(v.id) === i
      );
    });
  };

  const upgradedParameters = useCallback(async () => {
    let params = [];

    if (upgradeDetails?.upgrade?.addon?.id && upgradeDetails?.id) {
      await axios
        .get(`${PrefixApi}package/pack-parameter/${upgradeDetails?.id}/`)
        .then((res) => {
          params = [...params, ...res?.data?.results];
        });
      await axios
        .get(
          `${PrefixApi}package/pack-parameter/${upgradeDetails?.upgrade?.addon?.id}/`
        )
        .then((res) => {
          params = [...params, ...res?.data?.results];
        });
    }

    const result = removeDuplicates(params);
    setUpgradedPackage([...result]);
  }, [upgradeDetails?.upgrade?.addon?.id, upgradeDetails?.id]);

  const upgraded = useCallback(async () => {
    if (upgradeDetails?.upgrade?.addon?.slug) {
      await axios
        .get(
          `${PrefixApi}package/data/${upgradeDetails?.upgrade?.addon?.slug}/?city=${userCity}`
        )
        .then((res) => setUpgradePackageData(res?.data));
    }
  }, [upgradeDetails?.upgrade?.addon?.slug]);

  const addPackageHandler = () => {
    addPackageToCart(upgradePackageData);
  };

  useEffect(() => {
    upgraded();
    upgradedParameters();
    setStartTime(new Date());
  }, [upgradeDetails?.upgrade?.addon?.id]);

  const addUpgradedItem = async () => {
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
        upgradePackageData[0]?.package_city_prices?.offer_price ||
        upgradePackageData[0]?.offer_price,
      item_id: upgradeDetails?.id,
      item_name: upgradeDetails?.name,
      time_spent_on_overlay: (new Date() - startTime) / 1000,
      items: [
        {
          price:
            upgradeDetails?.package_city_prices?.offer_price ||
            upgradeDetails?.offer_price,
          total_cart_value: cartInfo?.totalPrice,
        },
      ],
    });

    // GA EVENT END

    let index = "";

    for (let i = 0; i < cart.length; i++) {
      if (cart[i].product.package.id === upgradeDetails?.id) {
        index = i;
        break;
      }
    }

    if (cart.length > 0) {
      removePackageFromCart(
        cart[index]?.product?.id,
        cart[index]?.product?.package?.id,
        cart[index]
      );
    }

    addPackageHandler();

    window.localStorage.setItem("upgrade", upgradePackageData?.name);
    setUpgradeDetailDrawer(false);
    if (setShowPackageDetailsDrawer) {
      setShowPackageDetailsDrawer(false);
    }

    router.push("/checkout");
  };

  const discountedPrice = () => {
    if (
      upgradeDetails?.package_city_prices &&
      upgradePackageData?.package_city_prices
    ) {
      return (
        upgradePackageData?.package_city_prices?.offer_price -
        upgradeDetails?.package_city_prices?.offer_price
      );
    } else {
      return upgradePackageData?.offer_price - upgradeDetails?.offer_price;
    }
  };

  function isOverflown(element) {
    return element?.scrollHeight > element?.clientHeight;
  }

  useEffect(() => {
    setTimeout(() => {
      let overflow = isOverflown(document.getElementById('additionaltest'));
      setExpand(overflow);
    }, 100);
  }, []);

  return (
    <SwipeableDrawer
      open={upgradeDetailDrawer}
      onOpen={() => setUpgradeDetailDrawer(true)}
      onClose={() => setUpgradeDetailDrawer(false)}
      anchor={getDrawerAnchor()}
      sx={{
        "& .MuiDrawer-paper": {
          borderRadius: getDrawerBorderRadius(),
          overflowY: deviceType === "mobile" ? "visible" : "scroll",
          width: deviceType === "mobile" ? "unset" : "45rem",
          height: getDrawerHeight(),
        },
        "&.MuiDrawer-modal": {
          zIndex: "2100",
        },
      }}
      // classes={{ paper: styles.paper }}
      ModalProps={{ keepMounted: false, disablePortal: false }}
    >
      <div className={styles.upgrade_drawer_container}>
        <div className={styles.upgrade_drawer_header}>
          <h2>
            <span>
              Upgrade For Better Health <IoCheckbox size={18} color="#31CCB0" />
            </span>

            <IoClose
              size={25}
              style={{ cursor: "pointer" }}
              onClick={() => setUpgradeDetailDrawer(false)}
            />
          </h2>
          <hr />

          <p>Our doctors suggest few more vital tests to this package!</p>
        </div>

        <div className={styles.upgrade_drawer_heart}>
          <div className={styles.upgrade_drawer_content_header}>
            <div>
              <Heart />
            </div>
            <p>
              Includes{" "}
              {upgradeDetails?.upgrade?.additional_tests?.split("<p>")?.length -
                1}{" "}
              additional tests
            </p>
          </div>
          <div className={styles.included__tests__wrapper}>
            <div
              className={styles.upgrade_drawer_content_chips}
              id="additionaltest"
              dangerouslySetInnerHTML={{
                __html: upgradeDetails?.upgrade?.additional_tests,
              }}
              style={{
                maxHeight: contentExpand && "100%"
              }}
            ></div>

            {expand && (
              <button onClick={() =>{ setExpand(!expand) , setcontentExpand(true)}}>
                View All{" "}
                <span>
                  <IoChevronDown color="#0E3F6C" />
                </span>{" "}
              </button>
            )}
          </div>
        </div>
        <div className={styles.upgrade_drawer_money}>
          <div className={styles.upgrade_drawer_content_header}>
            <div>
              <Money />
            </div>
            <p>Saves your money</p>
          </div>
          <div className={styles.upgrade_drawer_content_data}>
            <Rupee />
            <p>
              <span>These tests are at a discount with this package : </span>
              {upgradePackageData?.package_or_test &&
                capitalize(upgradePackageData?.package_or_test)}{" "}
              worth ₹
              {upgradePackageData?.package_city_prices
                ? upgradePackageData?.package_city_prices?.package_price
                : upgradePackageData?.package_price}{" "}
              at a discounted price of ₹
              {upgradePackageData?.package_city_prices
                ? upgradePackageData?.package_city_prices?.offer_price
                : upgradePackageData?.offer_price}
            </p>
          </div>
        </div>
        <div className={styles.upgrade_drawer_notes}>
          <div className={styles.upgrade_drawer_content_header}>
            <div>
              <Notes />
            </div>
            <p>Why you should get these</p>
          </div>
          {upgradeDetails?.upgrade?.why_recommended?.split("\r\n")?.map((item, index) => {
            return <div key={index} className={styles.upgrade_drawer_content_data}>
              <Tick />
              <p>{item}</p>
            </div>
          })}

        </div>
        <div className={styles.upgrade_drawer_button}>
          <h5>
            Upgrade to <span>{upgradeDetails?.upgrade?.addon?.name} </span>
            by adding ₹{discountedPrice()}?
          </h5>
          <button onClick={() => addUpgradedItem()}>
            Yes, Upgrade my package
          </button>
          <p onClick={() => setUpgradeDetailDrawer(false)}>
            No, I don&#39;t want to upgrade
          </p>
        </div>
      </div>
    </SwipeableDrawer>
  );
};

export default UpgradeCardDetails;
