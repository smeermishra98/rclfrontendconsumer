import React from "react";
import * as styles from "./Package.module.css";
import { FaCheck } from "react-icons/fa";
import Link from "next/link";

function Package({ packages, promotionalPackageName }) {
  
  return (
    <div className={styles.package__card__wrapper}>
      <h1>{promotionalPackageName!=="" ? promotionalPackageName : "Our Most Booked Packages"}</h1>

      <div className={styles.package__card_parent}>
        {packages?.map((pack) => (
          <div
            id="package__card"
            key={pack?.id}
            className={styles.package__mono__card}
          >
            <h2>{pack?.name}</h2>

            <div className={styles.package__content}>
              <div className={styles.package__card__data}>
                <p>
                  <FaCheck color="#159F15" size={18} /> Total no. of {pack.parameter === 1 ? " Test" : " Tests"} -
                  <span> {pack.parameter}</span>
                </p>
                <p>MRP: ₹{pack?.package_city_prices ? pack?.package_city_prices?.package_price : pack?.package_price}</p>
                <p>
                  Starts from
                  <span> ₹{pack?.package_city_prices ? pack?.package_city_prices?.offer_price : pack?.offer_price}</span>
                </p>
              </div>
              <Link href={`/partner-lp/${pack.slug}`} className={styles.package__button}>
                <div>Book Now</div>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Package;
