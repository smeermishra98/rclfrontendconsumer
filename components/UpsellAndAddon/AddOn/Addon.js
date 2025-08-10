import React, { useEffect, useState } from "react";
import { SwipeableDrawer } from "@mui/material";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
} from "../../../shared/utils/drawer";
import { IoClose } from "react-icons/io5";
import styles from "./Addon.module.css";
import { useCart } from "../../../src/providers/cart";
import AddonPackageCard from "./AddonPackageCard";
import axios from "axios";
import { PrefixApiBeta } from "../../../src/slice/PrefixApi";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { useDeviceType } from "../../../customHooks";

function Addon({ open, setOpen }) {
  let { addOnPackage, setAddOnPackage, setUpgradePackage } = useCart();
  const [packageData, setPackageData] = useState();
  const [isAddonAdded, setIsAddonAdded] = useState(false);
  const [startTime, setStartTime] = useState(new Date());
  const deviceType = useDeviceType();

  const city = useSelector((state) => state.city.citySelect);

  const router = useRouter();

  useEffect(() => {
    if (addOnPackage) {
      let codes = [];

      for (let i = 0; i < addOnPackage?.length; i++) {
        codes.push(addOnPackage[i]?.addon?.code);
      }

      setIsAddonAdded(false);
      setStartTime(new Date());

      axios
        .get(
          `${PrefixApiBeta}core/packages/data?codes=${codes.join(
            ","
          )}&city=${city}`
        )
        .then((res) => {
          setPackageData(res.data.results);
          // console.log(res.data.results);

          let arr = [];

          res.data.results?.map((item) => {
            arr.push({
              item_id: item?.id,
              item_name: item?.name,
              price:
                item?.package_city_prices?.offer_price || item?.offer_price,
            });
          });

          gtag({
            items: [...arr],
          });
        })
        .catch((err) => {});
    }
  }, [addOnPackage]);

  const drawerCloseHandler = () => {
    setAddOnPackage([]);
    setUpgradePackage(null);
    setOpen(false);

    let cartStrip = document.getElementById("view__cart__strip");
    if (cartStrip) cartStrip.style.zIndex = 1;

    gtag("event", "addon_cross_btn_click", {
      add_status: isAddonAdded,
      time_spent_on_overlay: (new Date() - startTime) / 1000,
    });
  };

  //Closing the overLay
  useEffect(() => {
    if (addOnPackage?.length > 0) {
      drawerCloseHandler();
    }
  }, [router.asPath]);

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
          className={styles.add__on__container}
          style={{
            borderRadius: deviceType === "mobile" ? "15px 15px 0 0" : "0",
            overflowY: deviceType === "mobile" ? "scroll" : "unset",
          }}
        >
          <div className={styles.head}>
            <h2>Get Added Benefits</h2>

            <IoClose size={20} onClick={() => drawerCloseHandler()} />
          </div>

          <p>
            Add these doctor recommended Tests to cover other important health
            parameters
          </p>

          <div className={styles.add__on__packages}>
            {addOnPackage?.map((item, index) => {
              let data = packageData?.filter(
                (pack) => pack.code === item?.addon?.code
              );
              return (
                <AddonPackageCard
                  key={index}
                  item={item}
                  packageData={data[0] ?? {}}
                  setIsAddonAdded={setIsAddonAdded}
                />
              );
            })}
          </div>
        </div>
      </SwipeableDrawer>
    </div>
  );
}

export default Addon;
