import React from "react";
import * as styles from "./GoogleReviews.module.css";
import Image from "next/legacy/image";
import { useDeviceType } from "../../customHooks";
import dynamic from "next/dynamic";
import StarSvg from "../../assets/svg/star-svg.svg";
import CarouselLinkComp from "./CarouselLink";
import CarouselImageComp from "./CarouselImageComp";

const CommonCarousel = dynamic(
  () => import("../CommonCarousel/CommonCarousel"),
  { ssr: true }
);

const GoogleReviews = (props) => {
  const deviceType = useDeviceType();
  const bgColor = props.bgColor;

  return (
    <div className={styles.container} style={{ backgroundColor: bgColor }}>
      <div className={styles.container1}>
        <div className={props.alliance ? `${styles.head}` : "head"}>
          <div
            className={`heading d_flex d_JSB d_AIC ${styles.heading}`}
            style={props?.alliance ? { alignItems: "flex-start" } : null}
          >
            {props.alliance ? (
              <div style={{ display: "flex", fontSize: "2rem" }}>
                &quot;What Are The Founders Saying About Us&quot; &nbsp; &nbsp;
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center" }}>
                <Image
                  alt=""
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/4c598d17-aba3-4176-be09-4f969d445e83.png"
                  width={110}
                  height={72}
                />
                <p className={styles.google_reviews}>Reviews</p> &nbsp; &nbsp;
              </div>
            )}{" "}
            {props.alliance ? null : (
              <div>
                {" "}
                <span className={styles.ratinngs}>
                  <StarSvg />
                  &nbsp; 4.6 (20600+ Ratings)
                </span>
              </div>
            )}
          </div>
        </div>
        <div
          className={
            props?.alliance
              ? `${styles.cards} ${styles.cardsAlliance}`
              : styles.cards
          }
        >
          {deviceType !== "mobile" ? (
            <CommonCarousel top={-47} right={8}>
              {props?.props?.map((card, index) => {
                return (
                  <>
                    {props.alliance ? (
                      <CarouselLinkComp card={card} key={index} />
                    ) : (
                      <CarouselImageComp card={card} key={index} />
                    )}
                  </>
                );
              })}
            </CommonCarousel>
          ) : (
            <>
              {props?.props?.map((card, index) => {
                return (
                  <>
                    {props.alliance ? (
                      <CarouselLinkComp card={card} key={index} />
                    ) : (
                      <CarouselImageComp card={card} key={index} />
                    )}
                  </>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default GoogleReviews;
