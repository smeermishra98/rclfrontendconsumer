import React, { useState, useEffect } from "react";
import styles from "./Addon.module.css";
import { BsPlusSquareFill } from "react-icons/bs";
import Image from "next/image";
import { CircularProgress } from "@mui/material";
import { useCart } from "../../../src/providers/cart";

function AddonPackageCard({ item, packageData, setIsAddonAdded }) {
  const { cart, addPackageToCart, setAddOnPackage } = useCart();

  const [loading, setLoading] = useState(false);
  const [isPackageAdded, setIsPackageAdded] = useState(false);

  //check if product has been added to cart
  useEffect(() => {
    let cartStrip = document.getElementById("view__cart__strip");

    for (let i = 0; i < cart.length; i++) {
      if (cart[i]?.product?.package?.id === item?.addon?.id) {
        setIsPackageAdded(true);
        setLoading(false);
        if (cartStrip) cartStrip.style.zIndex = 9999;
      }
    }
  }, [cart]);

  let features = item?.why_recommended.split("\r\n");

  let checkIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/2bf0818b-5b41-4146-b630-9d559a449e7f.png";

  const addPackageHandler = () => {
    if (!loading && !isPackageAdded) {
      addPackageToCart(packageData);
      setLoading(true);
      setIsAddonAdded(true);

      if (cart?.length > 0) {
        gtag("event", "addon_btn_click", {
          currency: "INR",
          value:
            packageData?.package_city_prices?.offer_price ||
            packageData?.offer_price,
          item_id: cart[0]?.product?.id,
          item_name: cart[0]?.product?.package?.name,
          price:
            cart[0]?.product?.package?.package_city_prices?.offer_price ||
            cart[0]?.product?.package?.offer_price,
        });
      }
    } else {
      return;
    }
  };

  return (
    <div
      className={styles.package__card}
      style={{
        background: isPackageAdded
          ? " linear-gradient(223.23deg, rgba(255, 255, 255, 0.5) -39.74%, rgba(249, 224, 219, 0.5) 94.44%)"
          : "#fff",
        transition: "all 0.3s",
      }}
    >
      <div className={styles.top}>
        <h4>{packageData?.name}</h4>
        <div>
          <p>
            ₹
            {packageData?.package_city_prices?.offer_price ||
              packageData?.offer_price}{" "}
          </p>
          <p>
            <span>
              ₹
              {packageData?.package_city_prices?.package_price ||
                packageData?.package_price}{" "}
            </span>
          </p>
        </div>
      </div>

      <div className={styles.features}>
        {features?.map((item, index) => (
          <div key={index}>
            <div className={styles.check}>
              <Image src={checkIcon} alt={index} height={8} width={10} />
            </div>

            <p>{item}</p>
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <div className={styles.left}>
          <p>
            Report in{" "}
            <span>
              {packageData?.package_city_prices?.tat_time ||
                packageData?.tat_time}
            </span>
          </p>
          <div className={styles.divider}></div>
          <p>
            {packageData?.parameter > 1 ? "Tests" : "Test"}
            <span> {packageData?.parameter} </span>
          </p>
        </div>
        <div className={styles.right}>
          <div className={styles.button} onClick={() => addPackageHandler()}>
            {loading ? (
              <CircularProgress
                style={{ color: "#31ccb0" }}
                size="12px"
                thickness={8}
              />
            ) : (
              <div>
                {isPackageAdded ? (
                  <p>Added</p>
                ) : (
                  <p>
                    Add
                    <span>
                      <BsPlusSquareFill color={"#0e3f6c"} size={14} />
                    </span>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddonPackageCard;
