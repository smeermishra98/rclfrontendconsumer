import React from "react";
import Image from "next/image";
import * as styles from "./Featured.module.css";
import { useDeviceType } from "../../../customHooks";

const data = [
  {
    id: 1,
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a372a978-0b84-456a-a04e-8cb4a35693d2.webp",
    width: 170,
    height: 18,
    widthMob: 230,
    heightMob: 22,
  },
  {
    id: 2,
    img: "https://staticcdn.redcliffelabs.com/media/gallary-images/None/0046b942-f9eb-4307-8c96-18103f15093a.png",
    width: 165,
    height: 30,
    widthMob: 220,
    heightMob: 35,
  },
  {
    id: 3,
    img: "https://staticcdn.redcliffelabs.com/media/gallary-images/None/d6a27cd6-7529-44b7-b9de-1e77e7c7a1f8.png",
    width: 80,
    height: 25,
    widthMob: 100,
    heightMob: 25,
  },
  {
    id: 4,
    img: "https://staticcdn.redcliffelabs.com/media/gallary-images/None/b766cf2c-73da-4f3e-9d45-60059af90cbc.png",
    width: 180,
    height: 50,
    widthMob: 200,
    heightMob: 50,
  },
  {
    id: 5,
    img: "https://staticcdn.redcliffelabs.com/media/gallary-images/None/339906de-679c-4cf1-be42-17136fbba1fd.png",
    width: 150,
    height: 25,
    widthMob: 160,
    heightMob: 25,
  },
];

const FeaturedOn = () => {
  const deviceType = useDeviceType();

  return (
    <div className={styles.featuredon_container}>
      <h2>Featured on</h2>

      <div className={styles.featuredon_card__container}>
        {data?.map((card,index) => (
          <div className={styles.featured__card__image} key={index}>
            <Image
              src={card?.img}
              width={deviceType === "desktop" ? card.width : card.widthMob}
              height={deviceType === "desktop" ? card.height : card.heightMob}
              quality={100}
              alt="featuerd image"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedOn;
