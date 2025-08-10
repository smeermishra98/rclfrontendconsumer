import React, { useEffect, useState } from "react";
import styles from "./activity.module.css";
import { useRouter } from "next/router";
import Image from "next/legacy/image";
import BottomNavBarMobile from "../../components/bottomNavBarMobile/bottomNavBarMobile";
import MobileTitleBar from "../../components/mobileTitleBar/mobileTitleBar";

const Activity = () => {
  const router = useRouter();
  const [logggedIn, setLogggedIn] = useState("");
  const [screenwidth, setScreenwidth] = useState("");
  useEffect(() => {
    setScreenwidth(screen.width);
  }, []);

  useEffect(() => {
    if (typeof window !== undefined) {
      let user = JSON.parse(localStorage.getItem("user"));

      if (user?.token) {
        setLogggedIn(true);
      } else {
        setLogggedIn(false);
      }
    }
  }, []);

  const banners = [
    {
      id: 1,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/2ce98638-92e1-4431-b00e-bc860010883e.png",
      link: "/dashboard/patient-history",
      head: "Smart Charts",
      text: "Check your report history with simplified charts",
      bgcolor: "#FFE9E9",
      btnName: "Check Now",
      ga: "Smart_chart",
    },
    // {
    //   id: 2,
    //   img: "https://staticredcliffelabs.s3.amazonaws.com/media/gallary-file/None/145ca2e0-5078-44c9-919f-7c94a968e788.png",
    //   link: "/health-risk-assessment",
    //   head: "Health Risk Assesment",
    //   text: " Get Your Health Risk Assessment",
    //   bgcolor: "#F1FFE9",
    //   btnName: "Go Now",
    //   ga: "HRA",
    // },
    {
      id: 3,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fafd4698-08eb-4a55-9ffb-de058f8beae1.png",
      link: "/uploadprescription",
      head: " Upload Prescription",
      text: "Choose from 3600+ Health tests",
      bgcolor: "#E9F4FF",
      btnName: "Upload Now",
      ga: "Upload_prescription",
    },
    {
      id: 4,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/7a5f6eca-8454-4487-8ee9-46aed0679681.png",
      link: "/referral-programme",
      head: "Refer and Earn",
      text: "Unlock 5 new coupons with every booking",
      bgcolor: "#F0E9FF",
      btnName: "Unlock Benefits",
      ga: "Refer",
    },
    {
      id: 5,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/63d16495-260b-4137-9cf9-c6283d227044.png",
      link: "/recommendation",
      head: "Confused what package is best for you?",
      text: "Let us help you out.",
      bgcolor: "#FFFDE9",
      btnName: "Start Now",
      ga: "Reco",
    },
    {
      id: 6,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c6430e08-6af6-4233-9a97-f98fd12bcbb9.png",
      link: "/bmi-calculator",
      head: "BMI Calculator",
      text: "Get your BMI score and take charge of your life",
      bgcolor: "linear-gradient(180deg, #EBFAF8 0%, #DAFEEF 99.69%)",
      btnName: "Start Now",
      ga: "Reco",
    },
  ];

  const backFunc = () => {
    router.back();
    if (screenwidth < 480 && (router.query.from === "profileDrawer")) {
      window.showProfileDrawer = true;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.activityBannerDiv}>
        {/* <div className={styles.topNav}>
          <BiChevronLeft onClick={() => router.push("/")} />
          <span>Activity</span>
        </div> */}
        <MobileTitleBar title={"Activity"} onBack={() => backFunc()} />

        <div className={styles.activity__card__wrapper}>
          {banners.map((item) => {
            return (
              <div
                className={styles.mono__activity__card}
                onClick={() => {
                  router.push(item.link);

                  gtag("event", "activity", {
                    eventAction: `${item.ga}`,
                    eventLabel: `${logggedIn ? "Logged_in" : "Non_logged_in"}`,
                    eventValue: `Position of banner, ${item?.id}`,
                    non_interaction: "FALSE",
                  });
                }}
                key={item.id}
                style={{
                  background: `${item?.bgcolor}`,
                }}
              >
                <div className={styles.card__left__panel}>
                  <h1>{item?.head}</h1>
                  <p>{item?.text}</p>

                  <div
                    // onClick={() => router.push(item.link)}
                    href={`${item.link}`}
                    className={styles.button_wrapper}
                  >
                    <>
                    <span>{item?.btnName}</span>
                    <span className={styles.link__button}>
                      <Image
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6d3fa419-1459-4eb6-bc8e-1497770fbc5e.png"
                        height={15}
                        width={10}
                        layout="intrinsic"
                      />
                    </span>
                    </>
                  </div>
                </div>
                <div className={styles.card__right__panel}>
                  <Image
                    src={item.img}
                    width={95}
                    height={95}
                    layout="intrinsic"
                    objectFit="contain"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <BottomNavBarMobile />
    </div>
  );
};

export default Activity;
