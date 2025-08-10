import Modal from "@mui/material/Modal";
import axios from "axios";
import Image from "next/legacy/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { AiFillCloseCircle } from "react-icons/ai";
import { BiChevronLeft } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import QuestionCard from "../../components/QuestionCard/QuestionCard";
import RequestCallback from "../../components/requestCallback/requestCallback";
import SearchPackageCard from "../../components/search/searchMobile/recomendedPackage";
import ViewCart from "../../components/viewCartBottomBar/viewCart";
import { useCart } from "../../src/providers/cart";
import { getCity } from "../../src/slice/citySlice";
import { PrefixApi } from "../../src/slice/PrefixApi";
import styles from "./testRecommendation.module.css";
import { useDeviceType } from "../../customHooks";

const Index = ({sourceUrl}) => {
  const deviceType = useDeviceType();
  const router = useRouter();
  const dispatch = useDispatch();
  const [modalLead, setModalLead] = useState("");
  useEffect(() => {
    const id = setInterval(() => {
      if (typeof window !== "undefined" && window.ga) {
        gtag("event", "recommendation", {
          eventAction: `Reco_load`,
          eventLabel: `${window.location.href}`,
          non_interaction: "TRUE",
        });
        clearInterval(id);
      }
    }, 1000);
  }, []);

  const userProfileDetials = useSelector(
    (state) => state.loginPageSlice?.useProfile?.profile
  );

  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const user = JSON.parse(localStorage.getItem("user"));
      if (user && user.token) {
        setModalLead(user.token);
        const data = {
          body: {
            name: "Guest",
            phone_no: userProfileDetials?.phonenumber
              ? userProfileDetials?.phonenumber
              : userProfileDetials?.username,
            city: localStorage.getItem("city"),
            message: "",
            source: (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
            url: `https://redcliffelabs.com${router.asPath}`,
            delay: true,
          },
        };

        axios
          .post(
            `${process.env.GENERATE_LEAD}generate-lead-by-user/`,

            data.body
          )
          .then((res) => console.log(res))
          .catch((err) => console.log(err));
      }
    }
  }, []);

  const getRecommendedQues = () => {
    return [  
      {
        id: 0,
        q: "What is your Gender?",
        a: null,
        index: 6,
        background:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/386b8784-0f7d-425b-bf62-fce5b0674ec6.jpg",
        image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/ee726245-c9d8-400c-a61d-f524d7e82e43.png",
        answer: "",
      },
      {
        id: 1,
        q: "Which age group do you belong to (in years) ?",
        a: null,
        index: 0,
        background:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c59780dd-4d42-44d6-8001-4c1542aa49c5.png",
        image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c59780dd-4d42-44d6-8001-4c1542aa49c5.png",
        answer: "",
      },
      {
        id: 2,
        q: "Do you feel tired, lethargic, or lost interest in work?",
        a: null,
        index: 1,
        background:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/908c6d1c-bf63-494b-9cc2-972d8ce120eb.png",
        image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/36555aa2-2146-49d3-b40b-fb60c5a16909.png",
        answer: "",
      },
      {
        id: 3,
        q: "Do you suffer from shortness of breath after doing light work/ exercise or climbing upstairs?",
        a: null,
        index: 2,
        background:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/94555e64-0944-49d4-95a8-3c848a580fdd.png",
        image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/40a89037-8b87-4f59-8a91-a09f4382aed3.png",
        answer: "",
      },
      {
        id: 4,
        q: "Do you suffer from diabetes or have a family history of diabetes?",
        a: null,
        index: 3,
        background:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/19342737-0146-421e-b245-5d966e6a6f12.png",
        image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/1030e5f8-415c-4f7a-8e34-670410a6ab15.png",
        answer: "",
      },
      {
        id: 5,
        q: "Do you have sedentary lifestyle or zero exercise?",
        a: null,
        index: 4,
        background:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/671b7dd9-5abb-4c40-8ebf-f5b51e6695da.png",
        image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/1119ad8d-43cf-4c96-bb7b-6f3a0f05b0ad.png",
        answer: "",
      },
      {
        id: 6,
        q: "Do you feel weakness or body pain and have less exposure to sun and indoor stay?",
        a: null,
        index: 5,
        background:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/24f05337-80ca-4c88-a653-d0497a4d8c75.png",
        image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a49f6539-5d22-44f1-94e3-bdf089a90bc1.png",
        answer: "",
      },
    ];
  };

  let [recommendateQuestions, setRecommendateQuestions] = useState(
    getRecommendedQues()
  );
  let [isPositive, setIsPositive] = useState(null);
  const [displayQue, setDisplayQue] = useState(0);
  const [open, setOpen] = useState(false);
  const [checkShowModal, setCheckShowModal] = useState(false);
  const [showSpecialPackCard, setShowSpecialPackCard] = useState(false);
  const [allAnswer, setAllAnswer] = useState(true);
  const [loader, setLoader] = useState(false);
  const [disable, setDisable] = useState(false);
  const [submit, setSubmit] = useState(false);
  const [history, setHistory] = useState(0);
  const [points, setPoints] = useState([]);
  const [started, setStarted] = useState(true);
  const [requestCallback, setRequestCallback] = useState(false);

  const { cart: cartArray } = useCart();
  const city = useSelector(getCity);

  const handleNext = () => {
    if (displayQue === 6) {
      return;
    } else {
      if (displayQue < 7) setDisplayQue((val) => val + 1);
      setDisable(false);
      setIsPositive(null);
    }

    let filArr = recommendateQuestions.filter((item) => item.a !== null);
    if (filArr.length) setCheckShowModal(true);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const recommendationGoBack = () => {
    if (cartArray.length > 0) {
      router.push("/");
    } else {
      handleOpen();
    }
  };
  const handleClose = () => {
    setOpen(false);
    setAllAnswer(true);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      let numberOfEntries = window.history.length;
      setHistory(numberOfEntries);
    }
  }, []);

  const handleBack = () => {
    if (displayQue === 0) {
      handleOpen();
    } else {
      setDisplayQue((val) => val - 1);
    }
  };

  const Loading = () => {
    setTimeout(() => {
      setLoader(false);
      setRecommendateQuestions(getRecommendedQues());
    }, 5000);
  };

  const [splPackage, setSplPackage] = useState([]);

  const handleSubmit = async () => {
    let packages = splPackage;
    let arr = recommendateQuestions.filter((item) => item.a === true);
    let check = recommendateQuestions.filter((item) => item.a === null);

    if (check.length === 0) {
      let key = "";
      arr.sort((a, b) => a.index - b.index);
      arr.forEach((item) => {
        key = key + `q${item.index + 1}-`;
      });
      let query = key.slice(0, -1);

      gtag("event", "recommendation", {
        eventAction: `submit`,
        eventLabel: `${query}`,
      });

      // console.log("key and query", { key, query, arr, check })

      let response = await fetch(
        `${PrefixApi}blog/rec-package-question/?key=${query}`
      );
      let data = await response.json();

      if (
        data.results.length > 0 &&
        "comments" in data.results[0] &&
        data.results[0].comments
      ) {
        setPoints(data.results[0].comments.split("|"));
      }

      gtag("event", "recommendation", {
        eventAction: `Product_recommendation`,
        eventLabel: `${
          data?.results[0]?.value_one ? data?.results[0]?.value_one : ""
        }${
          data?.results[0]?.value_two ? `| ${data?.results[0]?.value_two}` : ""
        } `,
      });
      if (data?.results[0]?.value_one) {
        const firstPackInfo = await fetch(
          `${PrefixApi}package/data_web/?slug=${data?.results[0]?.value_one}&city=${city}&is_custom=true`
        );
        let val1ResData = await firstPackInfo.json();

        packages.push(val1ResData?.results[0]);
      }
      if (data?.results[0]?.value_two) {
        const secondPackInfo = await fetch(
          `${PrefixApi}package/data_web/?slug=${data?.results[0]?.value_two}&city=${city}&is_custom=true`
        );

        let val2ResData = await secondPackInfo.json();
        packages.push(val2ResData?.results[0]);
      }

      setSubmit(false);

      setSplPackage(packages);
      setLoader(true);
      setShowSpecialPackCard(true);
      Loading();
    } else {
      setAllAnswer(false);
    }
  };

  const handleYesBtn = () => {
    if (history === 2 || history === 1) {
      router.push("/");
    } else {
      router.back();
    }
  };

  return (
    <div className={styles.recommendationWholeContainer}>
      <div className={styles.mobileContainer}>
        {showSpecialPackCard ? (
          <>
            {loader ? (
              <div
                style={{ width: "100%", height: "100%", position: "relative" }}
              >
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6a45a78e-6983-480c-86fe-6469f0e0c8f5.gif"
                  alt=""
                  layout="fill"
                />
              </div>
            ) : (
              <>
                <div className={styles.topNav}>
                  <BiChevronLeft
                    onClick={recommendationGoBack}
                    style={{ cursor: "pointer" }}
                  />
                  <span>Personalized Recommendation</span>
                </div>
                <div className={styles.recomendHeading}>
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b41eb0c2-b361-4946-916f-da3887d0495b.webp"
                    layout="fill"
                    alt=""
                  />
                </div>

                {points.length > 0 && (
                  <div className={styles.recommendationCardContainer}>
                    {points.length > 0 &&
                      points.map((item, index) => {
                        return (
                          <div key={index}>
                            <Image
                              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/1a6821be-15ee-4242-bdaa-409880bc8892.png"
                              layout="fixed"
                              alt=""
                              width={15}
                              height={16}
                            />
                            <p>{item}</p>
                          </div>
                        );
                      })}
                  </div>
                )}

                <div style={{ width: "90%", margin: "auto", marginBottom: 10 }}>
                  {splPackage.length > 0 &&
                    splPackage[0] !== undefined &&
                    splPackage[0].name && (
                      <SearchPackageCard
                        packDetails={splPackage[0]}
                        name="Your Special Package"
                        banner="Customized for you!"
                        isInCart={cartArray?.find(
                          (packIncart) =>
                            packIncart?.product?.package?.id ===
                            splPackage[0]?.id
                        )}
                      />
                    )}
                </div>
                <div style={{ width: "90%", margin: "auto", marginBottom: 10 }}>
                  {splPackage.length > 1 && (
                    <SearchPackageCard
                      packDetails={splPackage[1]}
                      name="Alternate Package"
                      banner="Contains lesser parameters"
                      isInCart={cartArray?.find(
                        (packIncart) =>
                          packIncart?.product?.package?.id === splPackage[1].id
                      )}
                    />
                  )}{" "}
                </div>

                <ViewCart isRecommended={true} />
              </>
            )}
          </>
        ) : (
          <>
            {started ? (
              <>
                <div
                  className={styles.howItWorks}
                  style={{ position: "relative" }}
                >
                  <BiChevronLeft
                    style={{
                      color: "white",
                      position: "absolute",
                      top: "30px",
                      left: "20px",
                      fontSize: 30,
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      if (history === 2 || history === 1) {
                        router.push("/");
                      } else {
                        router.back();
                      }
                    }}
                  />

                  <div>
                    <div>
                      <Image
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6ae4c47e-a725-4a55-a0f5-3774830a6273.svg"
                        alt="how it works"
                        layout="intrinsic"
                        width={270}
                        height={270}
                      />
                      <h3>How It Works</h3>
                      <p>
                        Answer 6 quick questions and we will make a personalized
                        package for you to give the best value for money.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        gtag("event", "recommendation", {
                          eventAction: `Get Started`,
                          eventLabel: `https://redcliffelabs.com${
                            router.asPath
                          }|${modalLead ? "logged-in" : "not-logged-in"}`,
                        }),
                          // setStarted(false);
                          modalLead === ""
                            ? setRequestCallback(true)
                            : setStarted(false);
                      }}
                      id="get_started"
                    >
                      Get Started
                    </button>
                  </div>
                  <RequestCallback
                    openDrawer={requestCallback}
                    setStarted={setStarted}
                    route={router.asPath}
                    closeDrawer={() => {
                      setRequestCallback(false), setStarted(false);
                    }}
                    sourceUrl={sourceUrl}
                  />
                </div>
              </>
            ) : (
              <QuestionCard
                displayQue={recommendateQuestions[displayQue]}
                isPositive={isPositive}
                setIsPositive={setIsPositive}
                handleNext={handleNext}
                handleBack={handleBack}
                handleSubmit={handleSubmit}
                display={displayQue}
                disable={disable}
                setDisable={setDisable}
                submit={submit}
                setSubmit={setSubmit}
                setRecommendateQuestions={setRecommendateQuestions}
                recommendateQuestions={recommendateQuestions}
              />
            )}
          </>
        )}
      </div>

      <Modal open={!allAnswer} onClose={handleClose}>
        <div className={styles.boxModal}>
          <div className={styles.modalOuterDiv}>
            <div className={styles.modalHead}>
              <h4 style={{ textAlign: "center" }}>You missed something 😞</h4>
              <p style={{ textAlign: "center" }}>
                You need to answer all questions before submitting.
              </p>
            </div>
          </div>
          <div className={styles.closeBtn}>
            <AiFillCloseCircle onClick={handleClose} />
          </div>
          <div className={styles.btnModal}>
            <button className={styles.noBtn} onClick={handleClose}>
              Close
            </button>
          </div>
        </div>
      </Modal>

      <Modal open={open} onClose={handleClose}>
        <div className={styles.boxModal}>
          <div className={styles.modalOuterDiv}>
            <div className={styles.modalHead}>
              <h4>You will lose all progress!</h4>
              <p>Are you sure you want to exit?</p>
            </div>
          </div>
          <div className={styles.closeBtn}>
            <AiFillCloseCircle onClick={handleClose} />
          </div>
          <div className={styles.btnModal}>
            <button className={styles.noBtn} onClick={handleClose}>
              No
            </button>
            <button className={styles.yesBtn} onClick={handleYesBtn}>
              Yes
            </button>
          </div>
        </div>
      </Modal>

      <Modal open={disable}>
        <div className={styles.boxModal}>
          <div className={styles.modalOuterDiv}>
            <div className={styles.modalHead}>
              <h4 style={{ textAlign: "center" }}>You missed something 😞</h4>
              <p style={{ textAlign: "center" }}>
                You need to answer this questions before proceeding.
              </p>
            </div>
          </div>
          <div className={styles.closeBtn} onClick={() => setDisable(false)}>
            <AiFillCloseCircle />
          </div>
          <div className={styles.btnModal}>
            <button className={styles.noBtn} onClick={() => setDisable(false)}>
              Close
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Index;

export async function getServerSideProps(context) {

  return {
    props: {
      sourceUrl: context.req.headers?.referer ? context.req.headers?.referer : "https://redcliffelabs.com/recommendation",
    },
  };
}
