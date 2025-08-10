import Image from "next/legacy/image";
import React from "react";
import styles from "./ourServicesNew.module.css";

const ourServies = [
  {
    id: 1,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/6bc56da3-e699-45ee-bd32-88dc89c2b3e2.png",
    desc: "Routine Testing",
  },
  {
    id: 2,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/5ec61bd2-b867-42d0-a7ed-12f65e9c382c.png",
    desc: "Pathology Services",
  },
  {
    id: 3,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/151c07d2-1d62-464e-a3f3-40684dee32cf.png",
    desc: "Genomic Testing",
  },
  {
    id: 4,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/02418266-88f9-4aff-9119-93cf4b1d1492.png",
    desc: "Radiology Services",
  },
];

const OurServicesNew = () => {
  return (
    <section className="hpContainer">
      <div className={styles.headingDiv}>
        <h2 className="hpHeading">Our Services</h2>
      </div>
      <div className={styles.contentDiv}>
        {ourServies?.map((item, index) => {
          return (
            <div className={styles.cardDiv} key={index}>
              <div className={styles.cardpart1}>
                <div className={styles.cardpart}>
                  <Image
                    width={45}
                    height={45}
                    src={item.image}
                    alt={item.desc}
                  />
                </div>
              </div>
              <div className={styles.cardpart2}>{item.desc}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default OurServicesNew;
