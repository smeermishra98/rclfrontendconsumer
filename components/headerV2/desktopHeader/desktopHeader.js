import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import * as styles from "./desktopHeader.module.css";
import Image from "next/legacy/image";

import CityAndAddress from "../cityAndAddress/cityAndAddress";
import DesktopSearch from "./desktopSearch/desktopSearch";
import UploadPrescription from "../uploadPrescription/uploadPrescription";
import Cart from "../cart/cart";
import Profile from "../profile/profile";
import CallUs from "./callUs/callUs";

const DesktopHeader = () => {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState(NaN);

  const citySelect = useSelector((state) => state.city.citySelect);

  const bottomBarNavTabs = [
    // {
    //   name: "About",
    //   href: `/about-us`,
    //   ext: false,
    // },
    {
      name: "Tests",
      href: `/${citySelect.toLowerCase() || "delhi"}/tests/`,
      ext: false,
    },
    {
      name: "Health Packages",
      href: `/${citySelect.toLowerCase() || "delhi"}/package/`,
      ext: false,
    },
    // {
    //   name: "Radiology",
    //   href: `${process.env.BASE_URL}/imaging`,
    //   ext: true,
    // },
    {
      name: "Our Labs & Network",
      href: `/lab-centre-network`,
      ext: false,
    },
    {
      name: "My Health",
      href: `https://redcliffelabs.com/myhealth/`,
      ext: true,
    },
    {
      name: "Partnerships",
      href: `/strategic-alliance`,
      ext: false,
    },
    // {
    //   name: "Subscription Plan",
    //   href: `/subscription`,
    //   ext: false,
    // },
    // {
    //   name: "Gift Card",
    //   href: `/gift-card/`,
    //   ext: false,
    // },
    // {
    //   name: "Contact Us",
    //   href: `/contact-us`,
    //   ext: false,
    // },
    // {
    //   name: "Media",
    //   href: `/media`,
    //   ext: false,
    // },
    // {
    //   name: "FAQs",
    //   href: `/faq`,
    //   ext: false,
    // },
  ];

  useEffect(() => {
    let pathname = router.asPath;
    let len = bottomBarNavTabs.length;
    for (let i = 0; i < len; i++) {
      if (pathname.includes("/tests") && !pathname.includes("/tests/")) {
        setActiveTab(0);
        break;
      }
      if (pathname.includes("/package") && !pathname.includes("/package/")) {
        setActiveTab(1);
        break;
      }

      if (pathname === bottomBarNavTabs[i].href) {
        setActiveTab(i);
      }
    }
  }, []);

  return (
    <>
      <div className={styles.header_container}>
        {/* DESKTOP HEADER TOP BAR */}
        <div className={styles.header_top_container}>
          <div className={styles.header_top}>
            <div className={styles.logoDiv}>
              <Link href="/" legacyBehavior>
                <a>
                  <Image
                    // src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a0f82e2b-5cee-4694-a972-2514e9bd3694.svg"
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/762d53ff-c9ea-45e1-ab34-2b75f0bb0754.webp"
                    // src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6e1114ce-a409-4d7c-9d79-2243a57e5771.png"
                    width="112"
                    height="42"
                    // className={styles.img_pos}
                    layout="intrinsic"
                    // placeholder="blur"
                    alt="Redcliffe Labs"
                  />
                </a>
              </Link>
            </div>
            <div className={styles.verticalLine} />

            <CityAndAddress />
            <DesktopSearch />
            <UploadPrescription />
            <Cart />
            <Profile />
            <div className={styles.verticalLine} />
            <CallUs />
          </div>
        </div>
        {/* END DESKTOP HEADER TOP BAR */}

        {/* DESKTOP HEADER BOTTOM BAR */}
        <div className={styles.header_bottom_container}>
          <div className={styles.header_bottom}>
            <nav className={styles.navTabsContainer}>
              {bottomBarNavTabs.map((tab, index) => {
                // if (index === 1) {
                //   return (
                //     <div key={index}>
                //       <Radiology />
                //     </div>
                //   );
                // }
                if (tab.ext === false) {
                  return (
                    <Link href={tab.href} key={index} legacyBehavior>
                      <a>
                        <div
                          className={`${styles.navTab}
                        ${activeTab === index ? styles.navTabActive : ""}
                      `}
                          onClick={() => setActiveTab(index)}
                        >
                          <span
                            className={`${styles.navTabText}
                          ${activeTab === index ? styles.navTabTextActive : ""}
                        `}
                          >
                            {tab.name}
                          </span>
                        </div>
                      </a>
                    </Link>
                  );
                } else {
                  return (
                    <a href={tab.href} key={index}>
                      <div className={`${styles.navTab}`}>
                        <span className={`${styles.navTabText}`}>
                          {tab.name}
                        </span>
                      </div>
                    </a>
                  );
                }
              })}

              {/* FAQs */}
              {/* {router.pathname === "/" && (
                <ScrollTo
                  className={styles.navTab}
                  to="faq"
                  offset={-110}
                  smooth={true}
                  duration={500}
                >
                  <span className={styles.navTabText}>FAQs</span>
                </ScrollTo>
              )} */}
            </nav>
          </div>
        </div>
      </div>

      {/* <AddFeedback /> */}
    </>
  );
};

export default DesktopHeader;