import React from "react";
import styles from "./whatMakesUsSpecial.module.css";
import Image from "next/legacy/image";

const WhatMakesUs = [
  {
    id: 1,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/976f15a9-3718-4e11-8362-0238df69893c.svg",
    desc1: "30 lacs+",
    desc2: "Total Satisfied Customers",
  },
  {
    id: 2,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/db00818c-6452-4961-be3c-5674a0fa4af2.svg",
    desc1: "2.5 lacs+",
    desc2: "Daily Tests",
  },
  {
    id: 3,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/726aadfb-f348-418b-94ed-298014fa83e5.svg",
    desc1: "80+",
    desc2: "In-house Labs",
  },
  {
    id: 4,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c112d286-fb0f-4b57-ae50-f138fe03cf69.svg",
    desc1: "2000+",
    desc2: "Our Collection Centers",
  },
];

const WhatMakesUsSpecial = () => {
  return (
    <div className="hpContainer">
      <div className={styles.WhatMakesUs_containerdiv}>
        <h2 className={`hpHeading`}>What Makes Us Special</h2>

        <div className={styles.contentDiv}>
          {WhatMakesUs?.map((item, index) => {
            return (
              <div className={styles.whatmakes_container} key={index}>
                <div className={styles.whatmakes_box}>
                  <div className={styles.whatmakes_image}>
                    <Image
                      width={35}
                      height={35}
                      src={item.image}
                      layout="responsive"
                      alt={item.desc2}
                    />
                  </div>
                </div>
                <div className={styles.whatmakes_core}>{item.desc1}</div>
                <div className={styles.whatmakes_content}>{item.desc2}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WhatMakesUsSpecial;
