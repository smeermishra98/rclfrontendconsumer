import React from "react";
import * as styles from "./UspCard.module.css";

function UspCard({numberLabCityData}) {
  const cardData = [
    {
      id: 1,
      color: "#F8F3E8",
      head: `${numberLabCityData?.labs}`,
      subText: "Labs",
    },
    {
      id: 2,
      color: "#E8ECF8",
      head: `${numberLabCityData?.collection_center}`,
      subText: "Collection Centers",
    },
    {
      id: 3,
      color: "#E6F4F2",
      head: `${numberLabCityData?.tests_daily}`,
      subText: "Tests Daily",
    },
    {
      id: 4,
      color: "#F4ECE9",
      head: `${numberLabCityData?.tests_menu}`,
      subText: "Tests Menu",
    },
    {
      id: 5,
      color: "#D8EEF9",
      head: `${numberLabCityData?.cities} Cities`,
      subText: "Home Sample Collection Available",
    },
  ];

  //   style={{ backgroundColor: dailyTips[getTip()]?.color }}
  return (
    <div className={styles.usp__card__container}>
      {cardData?.map((card) => (
        <div
          key={card.id}
          className={styles.usp__mono__card}
          style={{ backgroundColor: card.color }}
        >
          <h2>{card.head}</h2>
          <p>{card.subText}</p>
        </div>
      ))}
    </div>
  );
}

export default UspCard;
