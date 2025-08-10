import React, { useState, useEffect } from "react";
import styles from "./FaqNewPage.module.css";
import Image from "next/image";
import { useRouter } from "next/router";
import Header from "../Header";
import MobileTitleBarV2 from "../MobileTitleBarV2";
import Footer from "../Footer";
import { useDeviceType } from "../../customHooks";
import Head from "next/head";

let faqType = [];
let open = false;

const FaqNewPage = ({ data }) => {
  const deviceType = useDeviceType();
  const [userAgent, setUserAgent] = useState("");
  const faqnew = data[0]?.attributes?.faq;
  const router = useRouter();

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Android App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  useEffect(() => {
    setUserAgent(getUserAgent(window.navigator.userAgent));
  }, []);

  const faqToBack = async () => {
    router.back();
  };

  const getUniqueItems = () => {
    faqnew?.map((f, index) => {
      if (!faqType?.includes(f.type)) {
        faqType.push(f.type);
      }
    });
  };

  getUniqueItems();

  const cmsMetas = data[0]?.attributes;
  const faq_script = cmsMetas?.schema ? `${JSON?.stringify(cmsMetas?.schema)}` : null;

  return (
    <>
      <Head>
        <title>
          {cmsMetas?.meta_title || "Frequently Asked Questions- Redcliffe Labs"}
        </title>
        <meta
          name="description"
          content={
            cmsMetas?.meta_description ||
            "Have a query about our services,  Health Checkups,  sample collection, diagnostics centers, or anything else? then read our FAQs for the solution."
          }
        />
        {cmsMetas?.meta_keyword && (
          <meta name="keywords" content={cmsMetas?.meta_keyword} />
        )}
        {cmsMetas?.og_tag && (
          <>
            <meta property="og:title" content={cmsMetas?.og_tag?.title} />
            <meta
              property="og:site_name"
              content={cmsMetas?.og_tag?.site_name}
            />
            <meta property="og:url" content={cmsMetas?.og_tag?.url} />
            <meta
              property="og:description"
              content={cmsMetas?.og_tag?.description}
            />
            <meta property="og:type" content={cmsMetas?.og_tag?.type} />
            <meta property="og:image" content={cmsMetas?.og_tag?.image} />
          </>
        )}
        {cmsMetas?.twitter_card?.card && (
          <meta name="twitter:card" content={cmsMetas?.twitter_card?.card} />
        )}
        {cmsMetas?.twitter_card?.site_name && (
          <meta
            name="twitter:site"
            content={cmsMetas?.twitter_card?.site_name}
          />
        )}
        {cmsMetas?.twitter_card?.title && (
          <meta name="twitter:title" content={cmsMetas?.twitter_card?.title} />
        )}
        {cmsMetas?.twitter_card?.description && (
          <meta
            name="twitter:description"
            content={cmsMetas?.twitter_card?.description}
          />
        )}
        {cmsMetas?.twitter_card?.image && (
          <meta name="twitter:image" content={cmsMetas?.twitter_card?.image} />
        )}
        <link
          rel="canonical"
          href={`https://redcliffelabs.com${router.asPath}`}
        />

        {faq_script && faq_script !== "null" && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: faq_script,
            }}
          ></script>
        )}
      </Head>
      {deviceType === "mobile" ? null : <Header />}
      <section className="main-container">
        <div className={styles.faqs_title}>
        {userAgent === "Web" && (
          <MobileTitleBarV2 title={"FAQs"} onBack={() => faqToBack()} />
        )}
        </div>
        <div className={styles.mono__category}>
          {faqType?.map((type, index) => {
            let faqData = faqnew?.filter((faq) => faq.type === type);
            return (
              <SingleFAQ key={index} data={faqData} head={type} index={index} />
            );
          })}
        </div>
      </section>
      {userAgent === "Web" && <Footer />}
    </>
  );
};

export default FaqNewPage;

function SingleFAQ({ data, head, index }) {
  const [selectedQuestion, setSelectedQuestion] = useState();
  const [closedQuestion, setClosedQuestion] = useState([]);
  const [toggle, setToggle] = useState(null);

  const faqClick = (e) => {
    if (toggle) {
      setToggle(null);
      open = false;
    } else {
      setToggle(e);
      open = true;
    }
  };
  useEffect(() => {
    // if (index === 0) {
      setToggle(head);
      open = true;
    // }
    if (open === false) {
      setToggle(null);
    }
  }, []);

  return (
    <>
      <section
        className={styles.mono_faq_container}
      >
        <div className={styles.faq_container}>
          <div
            className={styles.faq_heading}
            style={{
              height: toggle === head && open === true ? "auto" : "30px",
            }}
          >
            <p onClick={(e) => faqClick(head)}>{head?.replaceAll("_", " ")} </p>

            {data?.map((val) => {
              return (
                <div key={val.id} className={styles.faq_container__box}>
                  <div
                    onClick={() => {
                      setSelectedQuestion(val.id);
                      if (closedQuestion.includes(val.id)) {
                        setClosedQuestion((prev) =>
                          prev.filter((id) => id !== val.id)
                        );
                      } else {
                        setClosedQuestion((prev) => [...prev, val.id]);
                      }
                    }}
                    className={styles.faq}
                  >
                    <div className={styles.faq_question}>{val?.question}</div>
                    <span>
                      <Image
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/30ed01c1-6afb-4f0f-b09d-01536138a6df.svg"
                        width={30}
                        height={30}
                        alt="Icon"
                        style={{
                          transform: closedQuestion.includes(val.id)
                            ? "rotateZ(0deg)"
                            : "rotateZ(-180deg)",
                          transition: "all 0.4s ease",
                        }}
                      />
                    </span>
                  </div>
                  {!closedQuestion.includes(val?.id) && (
                    <>
                      {val?.answer[0]?.intro && (
                        <div
                          className={styles.faq_answer}
                          dangerouslySetInnerHTML={{
                            __html: `${val?.answer[0]?.intro}`,
                          }}
                        />
                      )}
                      {val?.answer[0]?.steps && (
                        <div className={styles.faq_answer_steps}>
                          <ul>
                            {val?.answer[0]?.steps?.map((item, index) => (
                              <li
                                key={index}
                                dangerouslySetInnerHTML={{ __html: `${item}` }}
                              />
                            ))}
                          </ul>
                        </div>
                      )}
                      {val?.answer[1]?.intro && (
                        <>
                          <p className={styles.faqNewPage_or}>Or</p>
                          <div
                            className={styles.faq_answer}
                            dangerouslySetInnerHTML={{
                              __html: `${val?.answer[1]?.intro}`,
                            }}
                          />
                        </>
                      )}
                      {val?.answer[0]?.footer && (
                        <div
                          className={styles.faq_answer}
                          dangerouslySetInnerHTML={{
                            __html: `${val?.answer[0]?.footer}`,
                          }}
                        />
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
