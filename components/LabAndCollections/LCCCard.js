import React from "react";
import styles from "./LCCCard.module.css";
import CallIcon from "../../assets/svg/CallIcon.svg";
import OpenLocation from "../../assets/svg/OpenLocation.svg";
import FollowsIcon from "../../assets/svg/follows.svg";
import Image from "next/image";

const LCCCard = ({ data }) => {
  const hasGeoCoords = () => {
    if (data?.admin || (data?.geo?.lat && data?.geo?.lon)) return true;
    return false;
  };

  const nameClickHandler = () => {
    // console.log(data);
    if (data?.center_code !== undefined) {
      if (data?.google_map?.startsWith("https://")) {
        window.open(data?.google_map);
      } else {
        window.open(
          `https://maps.google.com/maps?z=12&t=m&q=loc:${data?.geo?.lat}+${data?.geo?.lon}`
        );
      }
      return;
    } else {
      if (hasGeoCoords()) {
        window.open(
          data?.admin ||
            `https://maps.google.com/maps?z=12&t=m&q=loc:${data?.geo?.lat}+${data?.geo?.lon}`,
          "_blank"
        );
      }
    }
  };

  const triggerCallEvents = () => {
    const isCC = data?.center_code !== undefined;
    window.gtag("event", `call_now_${!isCC ? "lab" : "cc"}`, {
      page_title: "Lab and collection Center",
    });

    if (window?.Moengage)
      window.Moengage.track_event(`call_now_${!isCC ? "lab" : "cc"}`, {
        version: "v5",
        page_title: "Lab and collection Center",
        version: "v5",
      });
  };

  return (
    <div className={styles.card} id="city__page__cards">
      <div className={styles.card_div1}>
        <div
          onClick={nameClickHandler}
          style={{ cursor: hasGeoCoords() ? "pointer" : "default" }}
        >
          {data?.center_code !== undefined ? (
            <p className={styles.name}>Redcliffe Collection Centre</p>
          ) : (
            <p className={styles.name}>Redcliffe Labs {data?.name}</p>
          )}

          {data?.nabl_certification_number && data?.public_key ? (
            <p className={styles.nablNo}>{data?.nabl_certification_number}</p>
          ) : (
            <p className={styles.Follows_guideline}>
              <FollowsIcon className={styles.FollowsIcon} />
              Follows NABL & ISO guidelines
            </p>
          )}
        </div>
        {data?.nabl_certification_number && data?.public_key ? (
          <div className={styles.nablWithIso_div}>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/500783da-4430-41d3-a61e-d80aced556d6.png"
              alt="ISO img"
              width={38}
              height={38}
              priority="true"
            ></Image>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/19a82e46-79a8-44b8-b63c-57a8d83c13fa.png"
              alt="NABL img"
              width={50}
              height={38}
              priority="true"
            ></Image>
          </div>
        ) : null}
      </div>
      <div className={styles.card_div2}>
        <div className={styles.content_rows}>
          <span className={styles.head}>Address : </span>
          {data?.center_code !== undefined ? (
            <span className={styles.desc}>
              {data?.name}, {data?.address}
            </span>
          ) : (
            <span className={styles.desc}>{data?.lab_address}</span>
          )}
        </div>
        <div className={styles.content_rows}>
          <span className={styles.head}>City : </span>
          {data?.center_code !== undefined ? (
            <span className={styles.desc}>{data?.area?.city_name}</span>
          ) : (
            <span className={styles.desc}>{data?.city?.name}</span>
          )}
        </div>
      </div>
      <div className={styles.card_div3}>
        {!data?.center_code ? (
          <a href="tel:+918988988787" className={styles.anchor}>
            <div className={styles.linking}>
              <div className={styles.circle_div}>
                <CallIcon />
              </div>
              <p className={styles.common}>Call Us</p>
            </div>
          </a>
        ) : (
          <div></div>
        )}
        {hasGeoCoords() ? (
          <div
            // href={
            //   data?.admin ||
            //   `https://maps.google.com/maps?z=12&t=m&q=loc:${data?.geo?.lat}+${data?.geo?.lon}`
            // }
            // target="_blank"
            className={styles.anchor}
            rel="noreferrer"
            onClick={nameClickHandler}
          >
            <div className={styles.linking}>
              <div className={styles.circle_div}>
                <OpenLocation />
              </div>
              <p className={styles.common}>Open in Maps</p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default LCCCard;
