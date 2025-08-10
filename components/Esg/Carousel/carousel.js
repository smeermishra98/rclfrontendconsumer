import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { CarouselData, imageCard } from "./CarouselDatas.js";
import style from "./carousel.module.css";
import RedCard from "./RedCard.js";
import PledgeCard from "./Pledge.js";
import { useDeviceType } from "../../../customHooks";

// import CommonCarousel from "../../CommonCarousel/CommonCarousel";
const CommonCarousel = dynamic(
  () => import("../../CommonCarousel/CommonCarousel"),
  { ssr: true }
);

export default function Index() {
  const deviceType = useDeviceType();
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeSlideEsg, setActiveSlideEsg] = useState(0);
  const [packageCardObserver, setPackageCardObserver] = useState(null);
  const [packageCardObserverEsg, setPackageCardObserverEsg] = useState(null);
  const observerCallback = (entries) => {
    entries.forEach((entry) => {
      if (entry.intersectionRatio === 1) {
        let index = entry.target?.id?.slice(-1);
        setActiveSlide(Number(index));
      }
    });
  };

  const observerCallbackEsg = (entries) => {
    entries.forEach((entry) => {
      if (entry.intersectionRatio === 1) {
        let index = entry.target?.id?.slice(-1);
        setActiveSlideEsg(Number(index));
      }
    });
  };

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px 0px 0px 0px",
      threshold: 1,
    };
    let observer = new IntersectionObserver(observerCallback, options);
    setPackageCardObserver(observer);

    return () => {
      packageCardObserver && packageCardObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px 0px 0px 0px",
      threshold: 1,
    };
    let observer = new IntersectionObserver(observerCallbackEsg, options);
    setPackageCardObserverEsg(observer);

    return () => {
      packageCardObserverEsg && packageCardObserverEsg.disconnect();
    };
  }, []);
  return (
    <>
      <section className={style.button}>
        <h1 className={style.esgPledge}>Our ESG Pledge</h1>

        {deviceType === "mobile" ? (
          <div className={style.carouselContainer}>
            {CarouselData?.map((item, index) => (
              <PledgeCard
                data={item}
                key={index}
                packageCardObserver={packageCardObserver}
                id={index}
              />
            ))}
          </div>
        ) : (
          <div className={`${style.carouselContainer} ${style.pledgeCarousal}`}>
            <CommonCarousel
              noOfCards={deviceType === "mobile" ? null : 1}
              buttonColor={"green"}
              customArrowsDesign="esg"
              top={26}
              pledgePlay={true}
            >
              {CarouselData?.map((item, index) => (
                <PledgeCard data={item} key={index} />
              ))}
            </CommonCarousel>
          </div>
        )}

        {deviceType === "mobile" ? (
          <div className={style.carouselDotsContainer}>
            {Array.from(Array(CarouselData.length ?? 0), () => null)?.map(
              (val, index) => (
                <span
                  key={index}
                  id={"-carousel-dot-" + index}
                  className={style.carouselDots}
                  style={{
                    backgroundColor:
                      index === activeSlide ? "#194B79" : "#D9D9D9",
                  }}
                />
              )
            )}
          </div>
        ) : null}
      </section>

      <section className={style.redCardContainer}>
        <h1 className={style.esg}> ESG initiatives At Redcliffe</h1>

        {deviceType === "mobile" ? (
          <div className={style.carouselContainer}>
            {imageCard?.map((item, index) => (
              <RedCard
                imageCard={item}
                key={index}
                id={"card" + index}
                packageCardObserverEsg={packageCardObserverEsg}
                deviceType = {deviceType}
              />
            ))}
          </div>
        ) : (
          <div className={style.carouselContainer}>
            <CommonCarousel
              noOfCards={deviceType === "mobile" ? null : 3}
              buttonColor={"green"}
              customArrowsDesign="esg"
            >
              {imageCard?.map((item, index) => (
                <RedCard imageCard={item} key={index} />
              ))}
            </CommonCarousel>
          </div>
        )}

        {deviceType === "mobile" ? (
          <div className={style.carouselDotsContainer}>
            {Array.from(Array(imageCard.length ?? 0), () => null)?.map(
              (val, index) => (
                <span
                  key={index}
                  id={"-carousel-dot-" + index}
                  className={style.carouselDots}
                  style={{
                    backgroundColor:
                      index === activeSlideEsg ? "#194B79" : "#D9D9D9",
                  }}
                />
              )
            )}
          </div>
        ) : null}
      </section>
    </>
  );
}
