import React, { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import MobileTitleBarV2 from "../../components/MobileTitleBarV2";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { useRouter } from "next/router";
import { useDeviceType } from "../../customHooks";
import styles from "./about-us.module.css";
import { aboutUSData } from "../../components/AboutUs/AboutUsData";

const AboutUs = () => {
  const router = useRouter();
  const [userAgent, setUserAgent] = useState("");
  const deviceType = useDeviceType();

  useEffect(() => {
    setUserAgent(getUserAgent(window.navigator.userAgent));
  }, []);

  const aboutUsBack = async () => {
    router.back();
  };

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Android App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  const getWidth = () => {
    if (deviceType === "mobile") return 60;
    return 70;
  };

  const getHeight = () => {
    if (deviceType === "mobile") return 60;
    return 70;
  };

  return (
    <>
      <Head>
        <title>
          About us - Leading Diagnostic Lab in India - Redcliffe Labs
        </title>
        <meta
          name="description"
          content="Redcliffe Labs is the fastest-growing diagnostic lab offering a comprehensive range of blood tests and preventive health checkups in PAN India. Get tested with us from the comfort of your home."
        />
      </Head>
      {deviceType === "mobile" ? null : <Header />}
      <section className="main-container">
        {userAgent === "Web" && (
          <>
            {deviceType !== "mobile" ? null : (
              <MobileTitleBarV2
                title={"About Us"}
                onBack={() => aboutUsBack()}
              />
            )}
          </>
        )}
      </section>
      <div>
        <section className={styles.aboutUsContainer}>
          <div className={styles.aboutUsBanner}>
            <h1>The Redcliffe Story</h1>
            <p>Making Diagnostics Accessible to people</p>
          </div>
        </section>
        <section
          className={`${styles.aboutUsContent} ${styles.aboutUsContainer}`}
        >
          {aboutUSData.content.map((item, index) => {
            return (
              <div
                className={styles.aboutUsContent1}
                key={index}
                style={
                  deviceType !== "mobile"
                    ? index % 2 === 0
                      ? { flexDirection: "row" }
                      : { flexDirection: "row-reverse" }
                    : { flexDirection: "column", rowGap: "20px" }
                }
              >
                <div className={styles.part1}>
                  <Image
                    src={item.image}
                    alt={item.altText}
                    height={item.height}
                    width={item.width}
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className={styles.part2}>
                  <h3>{item.h3}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </section>
        {/* -------------------Glucose to Genetics-------------------- */}
        <section
          className={`${styles.GlucoseToGenetics} ${styles.aboutUsContainer}`}
        >
          <div className={styles.GlucoseToGeneticsData}>
            <h3>Glucose to Genetics</h3>
            <p>
              At Redcliffe Labs, we’ve built a comprehensive portfolio approach
              both with routine and specialized test menus with advanced testing
              labs all over India. We cater to all diagnostic needs, thereby
              contributing to the health needs of millions of patients.
            </p>
          </div>
          <div className={styles.Image3Div}>
            {aboutUSData.glucoseToGenetics.map((item, index) => {
              return (
                <div className={styles.Div} key={index}>
                  <div className={styles.ImageDiv}>
                    <Image
                      src={item.image}
                      alt={item.altText}
                      width={getWidth()}
                      height={getHeight()}
                    />
                  </div>
                  <span>
                    {item.h3}
                    <br />
                    {item.h2}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* -------------------founder & MD-------------------- */}
        {/* <section className={`${styles.FounderDiv} ${styles.aboutUsContainer}`}>
          <div className={styles.FounderDivpart1}>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/25a1401a-0484-4258-8c92-50dceccddda6.png"
              alt="Dheeraj-Jain"
              width={520}
              height={600}
              style={{ height: "100%", width: "100%" }}
              // layout="responsive"
            />
          </div>
          <div className={styles.FounderDivpart2}>
            <div className={styles.dataDiv}>
              <h2>DHEERAJ JAIN</h2>
              <span>Founder</span>
            </div>
            <div className={styles.paraDiv}>
              <p>
                As a visionary leader, Dheeraj is deeply committed to driving
                businesses with a deep sense of purpose. Armed with the idea of
                building the most advanced Diagnostics platform affordable to
                all, he laid the foundation of Redcliffe Labs and within a span
                of 4 years, it has become one of India’s leading diagnostic
                service provider.
              </p>
              <p>
                As a graduate in science, Dheeraj started his career in
                management technology consulting in London in 2001 and moved to
                Finland with Nokia in 2002, where he spent 9 years across major
                functions and was groomed as the next CXO. From 2011 onwards,
                Dheeraj worked in Leveraged Buyout market in London and New
                York.
              </p>
              <p>
                Thereafter, he started building his own early-stage investment
                portfolio of 80+ and now many successful start-ups, including
                PeeSafe, Candes, The Man Company, Infeedo, to name a few.
              </p>
            </div>
          </div>
        </section> */}

         {/* -------------------Our Vision & Mission-------------------- */}
         <section
          className={`${styles.OurVisionMissionDiv} ${styles.aboutUsContainer}`}
        >
          <div className={styles.OurVisionMissionDivDivpart1}>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/66c9ff17-c29b-4b21-8ecd-5fd54310368a.png"
              alt="ourVisionAndMission"
              width={520}
              height={340}
              style={{ height: "100%", width: "100%" }}
            />
          </div>
          <div className={styles.OurVisionMissionDivDivpart2}>
            <div className={styles.dataDiv}>
              <h2>Our Vision</h2>
              <span>
                High Quality and Affordable Diagnostics Platform for Bharat - Empowering Health, Impacting Lives.
              </span>
            </div>
            <div className={styles.dataDiv}>
              <h2>Our Mission</h2>
              <span>
                To serve <b>500 million</b> Indians by 2030
              </span>
            </div>
          </div>
        </section>

        {/* -------------------OUR IMPACT DIFFERENTIATORS-------------------- */}
        <section className={`${styles.OurImpacts} ${styles.aboutUsContainer}`}>
          <div className={styles.OurImpactsData}>
            <h3>OUR IMPACT DIFFERENTIATORS</h3>
          </div>
          <div className={styles.Image3Div}>
            {aboutUSData.ourImpacts.map((item, index) => {
              return (
                <div className={styles.Div} key={index}>
                  <div className={styles.ImageDiv}>
                    <Image
                      src={item.image}
                      alt={item.altText}
                      width={getWidth()}
                      height={getHeight()}
                    />
                  </div>
                  <span>{item.h3}</span>
                  <p>{item.p}</p>
                </div>
              );
            })}
          </div>
        </section>

       

        {/* -------------------Redcliffe Labs Quality Assure-------------------- */}
        <section className={styles.LabsQualityAssureDiv}>
          <div className={`${styles.mainDiv} ${styles.aboutUsContainer}`}>
            <div className={styles.headingdiv}>
              <h2>Redcliffe Labs Quality Assure</h2>
              <p>
                Our internal quality benchmarks ensure that accuracy is
                maintained at every step of testing of samples. Right from the
                bag in which sample is transported to the six-sigma processes,
                these quality standards are followed stringently to ensure test
                report accuracy and reliability of highest standard.
              </p>
            </div>
            <div className={styles.cardsMainDiv}>
              {aboutUSData.labsQualityAssureCards?.map((item) => {
                return (
                  <div className={styles.LabsQualityAssureCard}>
                    <div className={styles.LabsQualityAssureCardPart1}>
                      <div className={styles.imageDiv}>
                        <Image
                          src={item.image}
                          width={
                            deviceType !== "mobile" ? item.width : item.widthMob
                          }
                          height={
                            deviceType !== "mobile"
                              ? item.height
                              : item.heightMob
                          }
                          layout="responsive"
                        />
                      </div>
                    </div>
                    <h2>{item.h2}</h2>
                    <p>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* -----------------Our Core values--------------------------- */}
        <section
          className={`${styles.OurCoreValuesDiv} ${styles.aboutUsContainer}`}
        >
          <div className={styles.Qdiv}>
            <h2>Our Core Values</h2>
          </div>
          <div className={styles.CoreValues}>
            {aboutUSData.ourCoreValus?.map((item, i) => {
              return (
                <div className={styles.CoreValuesCard} key={i}>
                  <div className={styles.CoreValuesCardPart1}>
                    <Image
                      src={item.image}
                      width={
                        deviceType !== "mobile" ? item.width : item.widthMob
                      }
                      height={
                        deviceType !== "mobile" ? item.height : item.heightMob
                      }
                      layout="responsive"
                    />
                  </div>
                  <div className={styles.CoreValuesCardPart2}>
                    <span>{item.h2}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
      {userAgent === "Web" && <Footer />}
    </>
  );
};

export default AboutUs;
