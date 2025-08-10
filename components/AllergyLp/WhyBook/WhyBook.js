import React from "react";
import styles from "./whyBook.module.css";
import Image from "next/image";

const whyBook = [
  {
    id: 1,
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/7acb637d-96f7-4975-9ed8-3c21b1e6ec73.png",
    desc: "100% Accurate Reports",
  },
  {
    id: 2,
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/f5c2f55d-8c4b-4875-a4fb-02e23b304b22.png",
    desc: "Trusted By 50,000+ Doctors",
  },
  {
    id: 3,
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/9f92cf9b-0bb6-4212-8844-5472214372a1.png",
    desc: "Free Report Consultation",
  },
  {
    id: 4,
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/b55956b1-3460-4aa7-987c-217d3e5af0da.png",
    desc: "Timely Sample Collection",
  },
];

const WhyBook = () =>{
  return (
    <div className={styles.whybook_cntainer}>
      <h2 className={styles.whybook_heading}>Why book with Redcliffe Labs?</h2>
      <div className={styles.whybook_cntainer_box}>
        {whyBook?.map(({ img, desc }, index) => {
          return (
            <div className={styles.cardDiv} key={index}>
              <div className={styles.whyBook_image}>
                <Image
                  src={img}
                  alt="image"
                  width={64}
                  height={64}
                  quality={100}
                />
              </div>
              <div className={styles.whyBook_text}>{desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WhyBook;
