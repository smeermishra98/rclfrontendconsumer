import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import style from "./AvailableCarousel.module.css";
import DownArrow from '../../../assets/svg/red-down-arr.svg';
import UpArrow from '../../../assets/svg/red_arrow_up.svg';
import { useDeviceType } from "../../../customHooks";
import AvailableCoupon from "./AvailableCoupon";
import { ToastContainer } from "react-toastify";

const CommonCarousel = dynamic(
  () => import("../../CommonCarousel/CommonCarousel"),
  { ssr: true }
);

export default function AvailableCarousel({ coupons }) {
  const deviceType = useDeviceType();
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    // Reset show more whenever device type changes
    setShowMore(false);
  }, [deviceType]);

  const handleShowMore = () => {
    setShowMore(!showMore);
  };

  const renderCoupons = () => {
    if (deviceType === "mobile" && !showMore && coupons?.length>1) {
      return coupons?.map((couponDetails, index) => {
        if (index===0) {
          return <AvailableCoupon couponDetails={couponDetails} key={index} />;
        }
        return null;
      });
    } else {
      return coupons?.map((couponDetails, index) => (
        <AvailableCoupon couponDetails={couponDetails} key={index} />
      ));
    }
  };




  return (
    <>
      <section className={style.redCardContainer}>
        <h1 className={style.title}>Available Coupons</h1>
        <div className={style.carouselContainer}>
          {deviceType === "mobile" ? (
            renderCoupons()
          ) : (
            <CommonCarousel
              noOfCards={deviceType === "mobile" ? null : coupons?.length >= 3 ? 2.5 : coupons?.length }
            >
              {coupons?.map((couponDetails, index) => (
                <AvailableCoupon couponDetails={couponDetails} key={index} />
              ))}
            </CommonCarousel>
          )}
        </div>
        {deviceType === "mobile" &&  (
          <button className={style.showMoreButton} onClick={handleShowMore}>
             {showMore ? "Show Less" : "Show More"}
             {showMore ? <UpArrow style={{margin: 'auto'}} /> : <DownArrow style={{margin: 'auto'}} />}
          </button>
        )}
        {deviceType === "mobile"  && !showMore  &&(
          <div className={style.carouselDotsContainer}>
            {Array.from(Array(coupons.length ?? 0), () => null)?.map(
              (val, index) => (
                <span key={index} id={"carousel-dot-" + index} />
              )
            )}
          </div>
        )}
      </section>
      <ToastContainer
      position="bottom-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      />
    </>
  );
}
