import React, { useState, useEffect } from "react";
import styles from "./SimilarPackage.module.scss";
import Refresh from "../../../assets/svg/Refresh.svg";
import { useRouter } from "next/router";
import { PrefixApiBeta } from "../../../src/slice/PrefixApi";
import axios from "axios";
import { useSelector } from "react-redux";

function SimilarPackage({ packageDetails }) {
  const [show, setshow] = useState(false);
  const [packageCodes, setPackageCodes] = useState([]);
  const [comparablePackageData, setComparablePackageData] = useState([]);

  const router = useRouter();
  const city = useSelector((state) => state.city.citySelect);

  useEffect(() => {
    let codesArr = [];

    if (packageDetails && packageDetails?.comparable_packages?.length > 1) {
      for (let i = 0; i < packageDetails?.comparable_packages?.length; i++) {
        const element = packageDetails?.comparable_packages[i];
        codesArr.push(element?.code);
      }
    }

    axios
      .get(
        `${PrefixApiBeta}core/packages/data?codes=${codesArr.join(
          ","
        )}&city=${city}`
      )
      .then((res) => {
        setComparablePackageData(res.data.results);
      });

    setPackageCodes([...codesArr]);
  }, [packageDetails]);

  const packageSelecthandler = (code) => {
    let arr = [...packageCodes];

    if (arr.includes(code)) {
      let index = arr.indexOf(code);
      arr.splice(index, 1);
    } else {
      arr.push(code);
    }

    setPackageCodes([...arr]);
  };

  const routeHandler = () => {
    gtag("event", "compare_start", {
      item_name: `${packageDetails?.name}`,
    });

    router.push(
      `/compare-package?codes=${[packageDetails?.code, ...packageCodes]?.join(
        ","
      )}`
    );
  };

  const getPrices = (packageCode) => {
    let obj = {};

    for (let i = 0; i < comparablePackageData.length; i++) {
      const element = comparablePackageData[i];
      if (element?.code === packageCode) {
        obj = {
          packagePrice:
            element?.package_city_prices?.package_price ??
            element?.package_price,
          offerPrice:
            element?.package_city_prices?.offer_price ?? element?.offer_price,
        };
      }
    }
    return obj;
  };

  return packageDetails?.comparable_packages?.length > 0 ? (
    <div className={styles.similar__packages__wrapper}>
      <div
        className={styles.similar__packages__head}
        style={{
          margin: show ? "20px 0" : "30px 0 0 0 ",
        }}
        onClick={() => {
          setshow(true);

          gtag("event", "compare_entrypoint", {
            item_name: `${packageDetails?.name}`,
          });
        }}
      >
        <span  style={router.pathname?.includes("/checkout") ? { marginTop: "18px" } : {}}>
          <Refresh />
        </span>
        <p  style={router.pathname?.includes("/checkout") ? { marginTop: "18px" } : {}}>
          {show
            ? "Added similar packages for comparison"
            : "Compare with similar packages"}
        </p>
      </div>

      {show && (
        <div className={styles.cards__wrapper}>
          <div className={styles.cards__overflow}>
            {packageDetails?.comparable_packages?.map((item, index) => (
              <div className={styles.mono__chip} key={index}>
                <input
                  type="checkbox"
                  name=""
                  id=""
                  checked={packageCodes?.includes(item?.code)}
                  onChange={() => packageSelecthandler(item?.code)}
                />

                <p> {item?.name} </p>

                <span>₹{getPrices(item?.code)?.offerPrice}</span>
              </div>
            ))}
          </div>

          <button
            disabled={packageCodes?.length < 1 ? true : false}
            onClick={() => routeHandler()}
          >
            Compare
            {/* {packageCodes?.length}{" "} */}
            {/* {packageCodes?.length <= 1 ? "package" : "packages"} */}
          </button>
        </div>
      )}
    </div>
  ) : null;
}

export default SimilarPackage;
