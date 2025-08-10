import React, { useState, useEffect } from "react";
import styles from "./about-us-new.module.css";
import Image from "next/legacy/image";
import AboutUsCard from "../../components/AboutUsCard";
import Footer from "../../components/Footer";
import Header from "../../components/Header";

const CardContent = [
  {
    id: 1,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/66c00b5d-1182-4c03-8b0f-1c6c23e14187.png",
    h2: "How We Started",
    p: "We started our journey in 2018 driven by a strong sense of purpose & a very important question in our minds.",
  },
  {
    id: 2,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a4d40e04-7f81-4274-9b61-9c919a8927c1.png",
    h2: "Defining the problem",
    p: "We witnessed stark realities both in urban and rural areas – right from the issue of affordability to the problem of accessibility.",
  },
  {
    id: 2,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/b59a5183-50b4-4d8e-8300-0a61a19762a9.png",
    h2: "Success",
    p: "This innate desire to improve overall well-being of people by giving them accurate diagnostics, led to the birth of ‘Redcliffe Labs’. ",
  },
];

const GlucoseCard = [
  {
    id: 1,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/e5024c32-fe1a-482b-9789-34a258d4094b.svg",
    h2: (
      <>
        Our digital-first <br /> approach
      </>
    ),
  },
  {
    id: 2,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/ac12c687-2e9b-49df-935d-5bcf8e5df04a.svg",
    h2: (
      <>
        On-demand 1 hour home <br /> collection
      </>
    ),
  },
  {
    id: 3,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/809dca89-af10-4206-b53e-4bd2857f31bb.svg",
    h2: (
      <p>
        Same-day reporting has disrupted the way diagnostics is delivered today.
      </p>
    ),
  },
];

const LogoCard = [
  {
    id: 1,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/9a4a7044-f056-49c5-83cb-bcc8bef74292.svg",
    h2: "Our Vision",
    p: "To provide world-class diagnostic services to people across the Indian sub-continent in an affordable manner",
  },
  {
    id: 2,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/5e47a0c7-bf8a-4d83-b12a-6eed1241d2af.svg",
    h2: "Our Mission ",
    p: "To serve 500 million Indians by 2027",
  },
];

const OurCoreValus = [
  {
    id: 1,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fe1ba9f3-2695-47fe-9791-c5194b036d51.svg",
    h2: "Customer First",
  },
  {
    id: 2,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/52b9f4c8-b7c1-47ea-96a1-843680ea8d77.svg",
    h2: "Speed",
  },
  {
    id: 3,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/9e74561b-92f4-4d54-8fbe-85968922b482.svg",
    h2: "Integrity",
  },
  {
    id: 4,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/02825a1b-f49f-43eb-aa93-94e136014cf2.svg",
    h2: "Efficiency",
  },
  {
    id: 5,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/ac15a900-d13f-4452-8721-30680ec77d09.svg",
    h2: "Respect",
  },
];

const AboutUsNew = () => {
  const [screenWidth, setScreenWidth] = useState();
  useEffect(() => {
    if (window !== undefined) {
      setScreenWidth(window.screen.width);
    }
  }, [screenWidth]);

  return (
    <>
      <Header />
      {screenWidth < 480 ? (
        <>
          <div className={styles.mobileBanner}>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8bb13bff-bd6e-4541-b5bf-0a911411a30d.png"
              width={370}
              height={150}
              layout="responsive"
            />
          </div>
          <div className={styles.cardCarowsel}>
            {CardContent.map((item) => (
              <AboutUsCard key={item.id} item={item} />
            ))}
          </div>
          <section className={styles.yerasBanner}>
            <div className={styles.Qdiv}>
              <h2>
                How can we make quality healthcare accessible to each and every
                person across our diverse country?
              </h2>
              <p>
                Entwined with the philosophy of making diagnostics, the first
                step, towards preventive health & disease management.
              </p>
            </div>
            <div className={styles.yearsbannerDiv}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6fced4f6-5bdb-43fe-a5ca-a388ff156906.png"
                width={370}
                height={150}
                layout="responsive"
              />
            </div>
          </section>
          <section className={styles.GlucoseToGeneticsDiv}>
            <div className={styles.Qdiv}>
              <h2>Glucose to Genetics</h2>
              <p>
                At Redcliffe Labs, we’ve built a comprehensive portfolio
                approach both with routine and specialized test menus with
                advanced testing labs all over India.
              </p>
            </div>
            <div className={styles.GlucoseCardsDiv}>
              {GlucoseCard?.map((item) => {
                return (
                  <div className={styles.GlucoseCard}>
                    <div className={styles.GlucoseCardPart1}>
                      <Image
                        src={item.image}
                        width={10}
                        height={10}
                        layout="responsive"
                      />
                    </div>
                    <div className={styles.GlucoseCardPart2}>
                      <span>{item.h2}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className={styles.Qdiv}>
              <p>
                Through our umbrella approach of catering to all diagnostic
                needs right from glucose to genetics, radiology, and
                reproductive healthcare, we have contributed to the health needs
                of millions of patients.
              </p>
            </div>
          </section>

          <section className={styles.OurLogoDiv}>
            <div className={styles.Qdiv}>
              <h2>Our Logo</h2>
              <p>
                Our Logo represents the Human DNA, essentially the structure of
                an individual’s genome.
              </p>
            </div>
            <div className={styles.logoDiv}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5150dacf-f83b-4918-a570-22bc81d35443.png"
                width={100}
                height={100}
              />
            </div>
            <div className={styles.Qdiv}>
              <p>
                What we do, to protect your DNA, to protect people from any
                disease, is offer world-class diagnostic solutions. Because to
                every disease or illness, the first step is proper & complete
                diagnosis.
              </p>
            </div>
            <div className={styles.LogoCardsDiv}>
              {LogoCard?.map((item) => {
                return (
                  <div className={styles.LogoCard}>
                    <div className={styles.LogoCardPart1}>
                      <Image
                        src={item.image}
                        width={10}
                        height={10}
                        layout="responsive"
                      />
                    </div>
                    <div className={styles.LogoCardPart2}>
                      <span>{item.h2}</span>
                      <p>{item.p}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className={styles.OurCoreValuesDiv}>
            <div className={styles.Qdiv}>
              <h2>Our Core Values</h2>
            </div>
            <div className={styles.CoreValues}>
              {OurCoreValus?.map((item) => {
                return (
                  <div className={styles.CoreValuesCard}>
                    <div className={styles.CoreValuesCardPart1}>
                      <Image
                        src={item.image}
                        width={10}
                        height={10}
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
        </>
      ) : (
        <>
          <div className={styles.mobileBanner}>
            <h1>The Redcliffe Story</h1>
          </div>
          <div className="container">
            <div className={styles.cardCarowsel}>
              {CardContent.map((item) => (
                <AboutUsCard key={item.id} item={item} />
              ))}
            </div>
            <section className={styles.yerasBanner}>
              <div className={styles.Qdiv}>
                <h2>
                  How can we make quality healthcare accessible to each and
                  every person <br />
                  across our diverse country?
                </h2>
                <p>
                  Entwined with the philosophy of making diagnostics, the first
                  step, towards preventive health & disease <br /> management.
                </p>
              </div>
              <div className={styles.yearsbannerDiv}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a7b73f07-87d0-4226-8fe5-f21a90bc1d0a.png"
                  width={100}
                  height={16.3}
                  layout="responsive"
                />
              </div>
            </section>
            <section className={styles.GlucoseToGeneticsDiv}>
              <div className={styles.Qdiv}>
                <h2>Glucose to Genetics</h2>
                <p>
                  At Redcliffe Labs, we’ve built a comprehensive portfolio
                  approach both with routine and specialized test menus with
                  advanced testing labs all over India.
                </p>
              </div>
              <div className={styles.GlucoseCardsDiv}>
                {GlucoseCard?.map((item) => {
                  return (
                    <div className={styles.GlucoseCard}>
                      <div className={styles.GlucoseCardPart1}>
                        <Image
                          src={item.image}
                          width={100}
                          height={80}
                          layout="responsive"
                        />
                      </div>
                      <div className={styles.GlucoseCardPart2}>
                        <span>{item.h2}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className={styles.Qdiv}>
                <p>
                  Through our umbrella approach of catering to all diagnostic
                  needs right from glucose to genetics, radiology, and
                  reproductive healthcare, we have contributed to the health
                  needs of millions of patients.
                </p>
              </div>
            </section>
            <section className={styles.OurLogoDiv}>
              <div className={styles.OurLogoDiv1}>
                <div className={styles.Qdiv}>
                  <h2>Our Logo</h2>
                  <p>
                    Our Logo represents the Human DNA, essentially the structure
                    of an <br /> individual’s genome. <br />
                    <br />
                    What we do, to protect your DNA, to protect people from any
                    disease, is offer world-class diagnostic solutions. Because
                    to every disease or illness, the first step is proper &
                    complete diagnosis.
                  </p>
                </div>
                <div className={styles.logoDiv}>
                  <div className={styles.logoPicDiv}>
                    <Image
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5150dacf-f83b-4918-a570-22bc81d35443.png"
                      width={10}
                      height={10}
                      layout="responsive"
                    />
                  </div>
                </div>
              </div>
              <div className={styles.LogoCardsDiv}>
                {LogoCard?.map((item) => {
                  return (
                    <div className={styles.LogoCard}>
                      <div className={styles.LogoCardPart1}>
                        <Image
                          src={item.image}
                          width={20}
                          height={15}
                          layout="responsive"
                        />
                      </div>
                      <div className={styles.LogoCardPart2}>
                        <span>{item.h2}</span>
                        <p>{item.p}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
            <section className={styles.OurCoreValuesDiv}>
              <div className={styles.Qdiv}>
                <h2>Our Core Values</h2>
              </div>
              <div className={styles.CoreValues}>
                {OurCoreValus?.map((item) => {
                  return (
                    <div className={styles.CoreValuesCard}>
                      <div className={styles.CoreValuesCardPart1}>
                        <Image
                          src={item.image}
                          width={25}
                          height={18}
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
        </>
      )}
      <Footer />
    </>
  );
};

export default AboutUsNew;
