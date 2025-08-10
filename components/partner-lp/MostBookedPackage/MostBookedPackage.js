import React from "react";
import * as styles from "./MostBookedPackage.module.css";
import { FaCheck } from "react-icons/fa";

function MostBookedPackage({ partnerData, promotionalPackageName }) {
  const clickHandler = () => {
    window.scroll({
      top: 0,
      // left: 100,
      behavior: "smooth",
    });
  };

  const packages = [
    {
      id: 1,
      packageName: "Smart Plus Full Body Checkup",
      tests: "83",
      mrp: "2499",
      price: "999",
    },
    {
      id: 2,
      packageName: "Advance Full Body Checkup",
      tests: "88",
      mrp: "4299",
      price: "1349",
    },
    {
      id: 3,
      packageName: "Advance Full Body Checkup",
      tests: "92",
      mrp: "5999",
      price: "1999",
    },
    {
      id: 4,
      packageName: "Liver Function Test (LFT)",
      tests: "1",
      mrp: "800",
      price: "400",
    },
    {
      id: 5,
      packageName: "Healthy Heart Package",
      tests: "56",
      mrp: "2499",
      price: "1099",
    },
    {
      id: 6,
      packageName: "Kidney Function Test (KFT)",
      tests: "10",
      mrp: "1560",
      price: "399",
    },
  ];

  return (
    <div
      id="package__card__wrapper"
      className={styles.book__package__card__container}
    >
      <h1>{promotionalPackageName!=="" ? promotionalPackageName : "Our Most Booked Packages"}</h1>
      {partnerData?.length > 0 ? (
        <div
          id="package__card__container"
          className={styles.book__package__card__wrapper}
        >
          {partnerData?.map((index) => (
            <div
              id="package__card"
              key={index.id}
              className={styles.package__mono__card}
            >
              <h2>{index?.name}</h2>

              <div className={styles.package__content}>
                <div className={styles.package__card__data}>
                  <p>
                    <FaCheck color="#159F15" size={18} /> Total no. of Tests -
                    <span> {index.parameter}</span>
                  </p>
                  <p>MRP: ₹{index?.package_city_prices ? index?.package_city_prices?.package_price : index?.package_price}</p>
                  <p>
                    Starts from
                    <span> ₹{index?.package_city_prices ? index?.package_city_prices?.offer_price : index?.offer_price}</span>
                  </p>
                </div>
                <button
                  className={styles.package__button}
                  onClick={() => clickHandler()}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          id="package__card__container"
          className={styles.book__package__card__wrapper}
        >
          {packages?.map((pack) => (
            <div
              id="package__card"
              key={pack.id}
              className={styles.package__mono__card}
            >
              <h2>{pack?.packageName}</h2>

              <div className={styles.package__content}>
                <div className={styles.package__card__data}>
                  <p>
                    <FaCheck color="#159F15" size={18} /> Total no. of Tests -
                    <span> {pack.tests}</span>
                  </p>
                  <p>MRP: ₹{pack.mrp}</p>
                  <p>
                    Starts from
                    <span> ₹{pack.price}</span>
                  </p>
                </div>
                <button
                  className={styles.package__button}
                  onClick={() => clickHandler()}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MostBookedPackage;
