import React, { useEffect, useState, useCallback } from "react";
import styles from "./UpgradeCard.module.scss";
import { IoCheckbox } from "react-icons/io5";
import { IoCloseOutline } from "react-icons/io5";
import { useSelector } from "react-redux";
import { useCart } from "../../../src/providers/cart";
import axios from "axios";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import { useRouter } from "next/router";
import { userStatus } from "../../Prescription/commonFunction";
const UpgradeCard = ({
  show,
  close,
  openUpgradeDetailDrawer,
  upgradeDetails,
  closeBtn,
  setShowPackageDetailsDrawer,
}) => {
  const { removePackageFromCart, cartInfo, cart, addPackageToCart } = useCart();
  const [upgradedPackage, setUpgradedPackage] = useState([]);
  const [upgradePackageData, setUpgradePackageData] = useState([]);
  const [startTime, setStartTime] = useState(new Date());
  const userProfileDetails = useSelector(
    (state) => state.loginPageSlice?.useProfile?.profile
  );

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

  // `${PrefixApiBeta}core/packages/data?slug=${upgradeDetails?.upgrade?.addon?.slug}&city=${city}&include_crm=true`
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

    setShowPackageDetailsDrawer(false);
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

  return (
    // show && (
    <div
      className={styles.upgrade__container}
      style={{
        display: "grid",
        gridTemplateRows: `${show ? "1fr" : "0fr"}`,
        transition: "all 500ms",
      }}
    >
      <div
        className={styles.upgrade__card__wrapper}
        style={{
          border: !show && "0px",
        }}
      >
        <div className={styles.top}>
          <div className={styles.left}>
            <p>UPGRADE FOR BETTER HEALTH</p>
            <IoCheckbox size={18} color="#31CCB0" />
          </div>
          {!closeBtn && (
            <IoCloseOutline
              size={22}
              color="#9D9FA1"
              onClick={() => close(false)}
            />
          )}
        </div>

        <p>
          Try <span>{upgradeDetails?.upgrade?.addon?.name}</span>
        </p>
        <ul>
          <li>
            Includes <strong>{upgradedPackage?.length} vital </strong>
            tests for your health
          </li>
          <li>
            Upgrade your package by adding just{" "}
            <strong>₹{discountedPrice()}</strong>
          </li>
        </ul>

        <div className={styles.bottom}>
          <button
            onClick={() => {
              openUpgradeDetailDrawer(true), close(false);
            }}
          >
            Check all benefits
          </button>
          <button onClick={() => addUpgradedItem()}>Yes, Upgrade</button>
        </div>
      </div>
    </div>
    // )
  );
};

export default UpgradeCard;
