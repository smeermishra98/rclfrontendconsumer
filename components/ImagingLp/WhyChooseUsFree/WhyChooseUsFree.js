import Image from "next/image";
import React from "react";
import styles from "./WhyChooseUsFree.module.css";

function WhyChooseUsFree({ cmsdata }) {
  const datas = [
    {
      id: 1,
      tag: "Assured Safety",
      img: "https://staticcdn.redcliffelabs.com/media/gallary-images/None/ae34b20a-80ce-4813-b2e8-e1afb4731f53.webp",
    },
    {
      id: 2,
      tag: "Certified Labs",
      img: "https://staticcdn.redcliffelabs.com/media/gallary-images/None/6e9c830a-513d-4477-a405-61abc9e94187.webp",
    },
    {
      id: 3,
      tag: "Free Sample Pick-Up",
      tag2: "End To End Assistance",
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/b1b3402f-27c7-4b33-a522-89ab6901f8ae.svg",
      img2: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/943832e7-0456-43f1-a044-9112c1fc7721.png",
    },
    {
      id: 4,
      tag: "Accurate Reports",
      img: "https://staticcdn.redcliffelabs.com/media/gallary-images/None/02f40e8a-d0ff-41de-bdea-4f69968c0ae0.webp",
    },
  ];

  return (
    <div className={styles.why__choose__container}>
      <h2>Why Choose Us?</h2>

      <div className={styles.why__choose__card__container}>
        {datas?.map((card,index) => (
          <div key={card.id} className={styles.why__choose__mono__card}>
            <div className={styles.why__choose__mon__card__image}>
              <Image
                src={index!==2 ? card?.img : cmsdata?.home_collection == true ? card?.img : card?.img2}
                height={80}
                width={80}
                layout="intrinsic"
              />
            </div>
            <p>{index!==2 ? card?.tag : cmsdata?.home_collection == true ? card?.tag : card?.tag2}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WhyChooseUsFree;
