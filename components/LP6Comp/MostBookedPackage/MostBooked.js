import React from "react";
import * as styles from "./MostBooked.module.css";
import { FaCheck } from "react-icons/fa";

function MostBookedPackage({ packageData, setRecommendedPackage,promotionalPackageName}) {
  const clickHandler = () => {
    window.scroll({
      top: 0,
      // left: 100,
      behavior: "smooth",
    });
  };
 
  return (
    <div
      id="package__card__wrapper"
      className={styles.book__package__card__container}
    >
      <h1>{promotionalPackageName!=="" ? promotionalPackageName : "Our Most Booked Packages"}</h1>
      <div
          id="package__card__container"
          className={styles.book__package__card__wrapper}
        >
          {packageData?.map((item, index) => (
            <div
              id="package__card"
              // key={pack.id}
              className={styles.package__mono__card}
            >
              <h2>{item?.name}</h2>

              <div className={styles.package__content}>
                <div className={styles.package__card__data}>
                  <p>
                    <FaCheck color="#159F15" size={18} /> Total no. of Tests -
                    <span> {item?.parameter}</span>
                  </p>
                  <p>MRP: ₹{item?.package_city_prices ? item?.package_city_prices?.package_price : item?.package_price}</p>
                  <p>
                    Starts from
                    <span> ₹{item?.package_city_prices ? item?.package_city_prices?.offer_price : item?.offer_price}</span>
                  </p>
                </div>
                <button
                  className={styles.package__button}
                  onClick={() => {
                    clickHandler()
                    if(setRecommendedPackage) {
                      setRecommendedPackage({
                        name: item?.name,
                        price: item?.package_city_prices ? item?.package_city_prices?.offer_price : item?.offer_price
                      })
                    }
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
    </div>
  );
}

MostBookedPackage.defaultProps = {
  setRecommendedPackage: null
}

export default MostBookedPackage;
