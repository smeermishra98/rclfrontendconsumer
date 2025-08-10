import React from "react";
import Card from "../components/Card";
import styles from "./commonDiseases.module.css";

const CommonDiseases = () => {
  const data = [
    {
      id: 1,
      name: "Coronary Artery Disease (CAD)",
      content:
        "The most common heart disorder caused by plaque buildup in the coronary arteries, leading to reduced blood flow to the heart.",
    },
    {
      id: 2,
      name: "Heart Failure",
      content:
        "A condition where the heart can't pump blood effectively, often due to weakened heart muscles.",
    },
    {
      id: 3,
      name: "Arrhythmia",
      content:
        "Irregular heartbeats, which can be too fast, slow, or irregular.",
    },
    {
      id: 4,
      name: "Valvular Heart Disease",
      content:
        "Involves issues with the heart valves, such as stenosis (narrowing) or regurgitation (leaking).",
    },
    {
      id: 5,
      name: "Congenital Heart Disease",
      content:
        "Heart defects present at birth, affecting the heart's structure and function.",
    },
    {
      id: 6,
      name: "Cardiomyopathy",
      content:
        "Diseases of the heart muscle, leading to enlarged or thickened heart walls.",
    },
    {
      id: 7,
      name: "Pericardial Disease",
      content:
        "Inflammation or swelling of the pericardium, the sac around the heart.",
    },
    {
      id: 8,
      name: "Myocarditis",
      content:
        "Inflammation of the heart muscle, often due to viral infections.",
    },
    {
      id: 9,
      name: "Hypertensive Heart Disease",
      content:
        "Heart conditions caused by long-term high blood pressure can lead to heart failure or other issues.",
    },
    {
      id: 10,
      name: "Rheumatic Heart Disease",
      content:
        "Heart damage from rheumatic fever can often cause valve problems.",
    },
  ];
  return (
    <div className={styles.common_diseases_container}>
      <h2>Common Types of Heart Diseases</h2>
      <div className={styles.common_diseases_card_container}>
        {data.map((item, index) => (
          <Card item={item} key={index} />
        ))}
      </div>
    </div>
  );
};

export default CommonDiseases;
