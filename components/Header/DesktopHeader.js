import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import * as headerStyles from "./DesktopHeader.module.css";
import {
  SearchBar,
  CitySelect,
  Cart,
  Profile,
  UploadPrescription,
  CallUs,
  AddFeedback,
} from "./DesktopHeaderComponents";
import Image from "next/legacy/image";

const DesktopHeader = ({ doc }) => {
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
    //   href: `${process.env.BASE_URL}/contact-us`,
    //   ext: true,
    // },
    // {
    //   name: "Media",
    //   // href: "https://redcliffelabs.com/contact-us",
    //   href: `${process.env.BASE_URL}/media`,
    //   ext: false,
    // },
    // {
    //   name: "FAQs",
    //   // href: "https://redcliffelabs.com/contact-us",
    //   href: `${process.env.BASE_URL}/faq`,
    //   ext: false,
    // },
  ];

  useEffect(() => {
    let pathname = router.asPath;
    let len = bottomBarNavTabs.length;
    for (let i = 0; i < len; i++) {
      if ((pathname.includes("/package") && !pathname.includes("/package/")) ||
        (pathname.includes("/tests") && !pathname.includes("/tests/"))) {
        setActiveTab(0)
        break;
      }
      if (pathname === bottomBarNavTabs[i].href) {
        setActiveTab(i);
      }
    }
  }, []);

  return (
    <>
      <div className={headerStyles.header_container}>
        {/* DESKTOP HEADER TOP BAR */}
        <div className={headerStyles.header_top_container}>
          <div className={headerStyles.header_top}>
            <div className={headerStyles.logoDiv}>
              <Link href="/">
                <a>

                  {/* <a href="/"> */}
                  <Image
                    // src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a0f82e2b-5cee-4694-a972-2514e9bd3694.svg"
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/762d53ff-c9ea-45e1-ab34-2b75f0bb0754.webp"
                    width="112"
                    height="43"
                  // className={headerStyles.img_pos}
                  // layout="intrinsic"
                  // placeholder="blur"
                  />
                  {/* </a> */}

                </a>
              </Link>
            </div>
            <div className={headerStyles.mid_section}>
              <div className={headerStyles.cityAndSearch}>
                <CitySelect />
                <div style={{ borderRight: "2px solid #2E2E2E", height: "1.5rem" }} />
                <SearchBar />
              </div>
              <Cart />
              <Profile />
            </div>
            <div className={headerStyles.uploadPresPos}>
              <UploadPrescription />
            </div>
            <div className={headerStyles.verticalLine} />
            <CallUs />
          </div>
        </div>
        {/* END DESKTOP HEADER TOP BAR */}

        {/* DESKTOP HEADER BOTTOM BAR */}
        <div className={headerStyles.header_bottom_container}>
          <div className={headerStyles.header_bottom}>
            <div className={headerStyles.navTabsContainer}>
              {bottomBarNavTabs.map((tab, index) => {
                {/* if (index === 1) {
                  return (
                    <div key={index}>
                      <Radiology />
                    </div>
                  );
                } */}
                if (tab.ext === false) {
                  return (
                    <Link href={tab.href} key={index}>
                      <a>
                        <div
                          className={`${headerStyles.navTab}
                        ${activeTab === index ? headerStyles.navTabActive : ""}
                      `}
                          onClick={() => setActiveTab(index)}
                        >
                          <span
                            className={`${headerStyles.navTabText}
                          ${activeTab === index
                                ? headerStyles.navTabTextActive
                                : ""
                              }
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
                      <div className={`${headerStyles.navTab}`}>
                        <span className={`${headerStyles.navTabText}`}>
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
                  className={headerStyles.navTab}
                  to="faq"
                  offset={-110}
                  smooth={true}
                  duration={500}
                >
                  <span className={headerStyles.navTabText}>FAQs</span>
                </ScrollTo>
              )} */}
            </div>
          </div>
        </div>
      </div>

      <AddFeedback />
    </>
  );
};

export default DesktopHeader;
