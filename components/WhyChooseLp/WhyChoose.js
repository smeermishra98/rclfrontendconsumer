import Image from "next/legacy/image";
import React from "react";
import * as styles from "./WhyChoose.module.css";

function WhyChoose({ data }) {
  const datas = [
    {
      id: 1,
      tag: "Assured Safety",
      tag1: "Assured Safety",
      img: "https://staticcdn.redcliffelabs.com/media/gallary-images/None/ae34b20a-80ce-4813-b2e8-e1afb4731f53.webp",
    },
    {
      id: 2,
      tag: <>{data?.page_type === "lp8" || data?.page_type === "lp6" ? "NABL Recognized Labs" : "Certified Labs"}</>,
      tag1: <>{data?.page_type === "lp8" || data?.page_type === "lp6" ? "NABL Recognized Labs" : "Certified Labs"}</>,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-images/None/6e9c830a-513d-4477-a405-61abc9e94187.webp",
    },
    {
      id: 3,
      tag: "Sample Pick-Up",
      tag1: "FREE Sample Pick-Up",
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/b1b3402f-27c7-4b33-a522-89ab6901f8ae.svg",
    },
    {
      id: 4,
      tag: "Accurate Reports",
      tag1: "Accurate Reports",
      img: "https://staticcdn.redcliffelabs.com/media/gallary-images/None/02f40e8a-d0ff-41de-bdea-4f69968c0ae0.webp",
    },
  ];

  return (
    <div className={styles.why__choose__container}>
      <h2>Why Choose Us?</h2>

      <div className={styles.why__choose__card__container}>
        {datas?.map((card) => (
          <div key={card.id} className={styles.why__choose__mono__card}>
            <div className={styles.why__choose__mon__card__image}>
              <Image
                src={card?.img}
                height={80}
                width={80}
                layout="intrinsic"
              />
            </div>
            {data?.free_collection == true ? (
              <p>{card.tag1}</p>
            ) : (
              <p>{card.tag}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default WhyChoose;
