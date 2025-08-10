import React from "react";
import styles from "./GuideForInsta.module.css";
import Link from "next/link";

const GuideFor = [
  {
    id: 1,
    heading: "Access the Filter",
    desc: (
      <>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li>
            <b>Open</b> your Instagram app.
          </li>
          <li>
            <b>Search</b> for "Redcliffe Labs" on Instagram or follow their page
            if you haven't already.
          </li>
          <li>
            <b>Click</b> on the filter link {""}
            <b style={{ color: "#E00646", textDecoration: "underline" }}>  
            <Link href="https://www.instagram.com/ar/289815693454086/"  style={{ color: "#E00646"}}>Click Here</Link> 
            </b>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    heading: "Choose and Book a Package",
    desc: (
      <>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li>
            Based on your interaction with the Health Advisor, you will likely
            receive recommendations for different health packages.
          </li>
          <li>
            <b>Review</b> the recommended packages and their details.
          </li>
          <li><b>Choose</b> the package that suits your needs.</li>
        </ul>
      </>
    ),
  },
  {
    id: 3,
    heading: "Apply the Discount Code",
    desc: (
      <>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li>
            <b>Proceed</b> to the online booking process for the selected
            package.
          </li>
          <li>
            During the booking process, there might be a field for entering a
            coupon code.
          </li>
          <li>
            Enter the coupon code <b style={{ color: "#E00646" }}>"ARINSTA"</b>{" "}
            in the designated field.
          </li>
          <li>
            The coupon code should provide you with a{" "}
            <b style={{ color: "#E00646" }}>10% additional discount </b>on the
            package's price.
          </li>
        </ul>
      </>
    ),
  },
];

const GuideForInsta = () => {
  return (
    <div className={styles.GuideForInsta_container}>
      <div className={styles.GuideForInsta_container_box}>
        <div className={styles.GuideForInsta_heading}>
          Guide for using our{" "}
          <span style={{ color: "#FF0073" }}>Instagram</span> AR filter
        </div>
        <div className={styles.GuideForInsta_box}>
          {GuideFor?.map((item, index) => {
            return (
              <div className={styles.GuideForInsta_aa} key={index}>
                <div className={styles.GuideFor_access_all_box}>
                  <div className={styles.counts__icon}>{item?.id}</div>
                  <div className={styles.GuideFor_access}>{item?.heading}</div>
                </div>

                <div className={styles.GuideFor_content}>{item?.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GuideForInsta;
