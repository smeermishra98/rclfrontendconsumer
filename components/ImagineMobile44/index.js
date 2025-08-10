import React from "react";
// import "./ImagineMobile44.css";
import * as styles from "./ImagineMobile44.module.css";
import { useRouter } from "next/router";

const ImagineMobile44 = () => {
  const router = useRouter();
  return (
    <div>
      <div className={styles.ImagineMobile44Main}>{/* <Header/> */}</div>
      <div className={styles.Imagine44Mobie_customerMain}>
          <div className={styles.Imagine44Mobile_customerMain_44}>
            <h1>Can&apos;t find what you are looking for ?</h1>
            {/* <p>Call our <span> customer support </span> now</p> */}
          </div>
          <div className={styles.Imagine44Mobile_customerMain_44_right88}>
            <div
              className={styles.Imagine44Mobile_CustomerMain_44_right_buttom}
            >
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/7a797eed-46f1-47a6-b782-4394c3b0e08d.svg"
                alt="telephone"
              />

              <a href="tel:+91 898 898 8787">
                <span>Call Us Now</span>
              </a>
            </div>
          </div>
        </div>
      <div className={styles.ImagineMobile4444}>
        
        <div className={styles.Imagiine44_Booktest_Main}>
          <div className={styles.Imagine44_BookingTest_Main_a}>
            <div className={styles.Imagine44_Booktest_Main_b}>
              <h1
                onClick={() => {
                  router.push(`/delhi/package`);
                }}
              >
                Book Test
              </h1>
              <p>3600+ available</p>
            </div>
            <div className={styles.Imagine44_Booktest_Main_b_img}>
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/371c7042-b5f8-45dd-81db-c54af03a62ea.png"
                alt="BooketestImage"
                onClick={() => {
                    router.push(`/delhi/package`);
                  }}
              />
            </div>
          </div>
          <div className={styles.Imagine44_BookingTest_Main_a}>
            <div className={styles.Imagine44_Booktest_Main_b}>
              <h1
                onClick={() => {
                  router.push({
                    pathname: `/dashboard/orders/`,
                    query: { status: "completed" },
                  });
                  // Router.push({
                  //     pathname: '/dashboard/orders/',
                  //     query: { name: 'Completed' }
                  // }, '/dashboard/orders/');
                }}
              >
                My Reports
              </h1>
              <p>Downloads</p>
            </div>
            <div className={styles.Imagine44_Booktest_Main_b_img}>
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a22404a0-5d5b-42e4-9f75-b64b5ce2e386.png"
                alt="BooketestImage"
                onClick={() => {
                    router.push({
                      pathname: `/dashboard/orders/`,
                      query: { status: "completed" },
                    });
                    // Router.push({
                    //     pathname: '/dashboard/orders/',
                    //     query: { name: 'Completed' }
                    // }, '/dashboard/orders/');
                  }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImagineMobile44;
