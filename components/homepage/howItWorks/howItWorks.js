import Image from "next/legacy/image";
import React, { useEffect, useState } from "react";
import { BiChevronRight } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { generateLead } from "../../../src/slice/HomePageSlice";
import styles from "./howItWorks.module.css";
// import { Modal } from "react-responsive-modal";
import { Modal } from "@mui/material";
import Box from "@mui/material/Box";
import { ImCross } from "react-icons/im";
import { getCityList } from "../../../src/slice/citySlice";
import { useDeviceType } from "../../../customHooks";
import { useRouter } from 'next/router';

const howItWorks = [
  {
    id: 1,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fa7388b1-2686-41a7-88c7-98647b08ff22.png",
    h1: "Book a test",
    desc: "Find a Health Test you are looking for through more than 3600 offerings",
  },
  {
    id: 2,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/04627a34-2824-4ae4-9735-2639d639351c.png",
    h1: "Sample Collection",
    desc: "Our Phlebo will collect the sample from your doorstep ensuring the highest safety.",
  },
  {
    id: 3,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/6615f8b9-48f6-4fbe-ad4c-e0909338ce21.png",
    h1: "Get Reports",
    desc: "Test reports can be downloaded easily from Email, SMS, and WhatsApp.",
  },
  {
    id: 4,
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/b3c58eb7-69cc-4d53-a899-1839e29d0838.png",
    h1: "Free Consultation",
    desc: "To understand your reports better, get free report consultation with Health Test.",
  },
];

const HowItWorks = () => {
  const dispatch = useDispatch();
  const deviceType = useDeviceType();
  const [screenWidth, setScreenWidth] = useState();
  useEffect(() => {
    if (window !== undefined) {
      setScreenWidth(window.screen.width);
    }
  }, [screenWidth]);
  let citiesObj = useSelector((state) => state.city.navCities);
  const userDetails = useSelector((state) => state.loginPageSlice);

  useEffect(() => {
    if (userDetails?.useProfile?.profile?.fullname) {
      setName(userDetails?.useProfile?.profile?.fullname);
      setNumber(userDetails?.useProfile?.profile?.phonenumber);
    } else {
      setName("");
      setNumber("");
    }
  }, [userDetails]);
  let cities = citiesObj?.cities ?? [];

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [nameError, setNameError] = useState("");
  const [callbackDrawer, setCallbackDrawer] = useState(false);
  const opencallbackDrawer = () => setCallbackDrawer(true);

  const closecallbackDrawer = () => {
    setCallbackDrawer(false);
    // setMsgTrue("");
  };

  const [userCity, setUserCity] = useState("");
  const [displayCityList, setDisplayList] = useState(true);
  const [msgTrue, setMsgTrue] = useState("");
  const [requesedbtn, setRequestedbtn] = useState(false);

  const setInputcity = (val) => {
    setUserCity(val);
    setDisplayList(false);
  };

  useEffect(() => {
    dispatch(getCityList());
  }, []);

  const generateLeadForm = (e) => {
    e.preventDefault();
    const data = {
      body: {
        name: name,
        phone_no: number,
        city: userCity,
        message: "",
        source: (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
        url: `https://redcliffelabs.com${router.asPath}`,
      },
    };

    dispatch(generateLead(data));
    setName("");
    setNumber("");
    setUserCity("");
    opencallbackDrawer();

    if (callbackDrawer === false) {
      setMsgTrue("");
    } else if (name && number) {
      setMsgTrue("Your request has been submitted sccessfully");
      setRequestedbtn(true);
    } else {
      setMsgTrue("");
    }
  };

  const handeName = (e) => {
    setName(e.target.value);
    setNameError("");

    const regex = /^[a-zA-Z\s]+$/g;
    if (e.target.value == "") {
      setNameError("");
    } else if (!e.target.value.match(regex)) {
      setNameError("Enter a valid name");
    } else {
      setNameError("");
    }
  };

  const handelPhoneNumber = (e) => {
    setNumber(e.target.value);
    setPhoneError("");

    let phoneno = /^\d{10}$/;
    if (e.target.value == "") {
      setPhoneError("");
    } else if (!e.target.value.match(phoneno) || parseInt(number[0]) < 6) {
      setPhoneError("Enter a valid number");
    } else {
      setPhoneError("");
    }
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: screenWidth > 480 ? 400 : 300,
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 4,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <section className="hpContainer">
      <div className={styles.headingDiv}>
        <h2 className="hpHeading">How It Works</h2>
      </div>

      <div className={styles.contentDiv}>
        {howItWorks?.map((item, index) => {
          return (
            <div
              className={styles.cardDiv}
              key={index}
              style={
                index % 2 === 0
                  ? { flexDirection: "row" }
                  : { flexDirection: "row-reverse" }
              }
            >
              <div className={styles.cardpart1}>
                {screenWidth > 480 ? (
                  <Image
                    width={160}
                    height={160}
                    src={item.image}
                    alt={item.h1}
                  />
                ) : (
                  <Image
                    width={180}
                    height={180}
                    src={item.image}
                    alt={item.h1}
                  />
                )}
              </div>
              <div className={styles.cardpart2}>
                <h3>
                  {item.id}
                  {". "}
                  {item.h1}
                </h3>
                <br />
                <p>{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className={styles.btndiv}>
        <div
          className={styles.btn1}
          style={!requesedbtn ? { display: "block" } : { display: "none" }}
        >
          <button onClick={opencallbackDrawer}>
            Request Callback
            <div className={styles.arrowdiv1}>
              <BiChevronRight />
            </div>
          </button>
        </div>
        <div
          className={styles.btn3}
          style={requesedbtn ? { display: "block" } : { display: "none" }}
        >
          <button>
            <Image
              width={20}
              height={20}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/898103a2-9124-4dc9-b374-ab6c7102cad5.png"
            />
            Callback Requested
          </button>
        </div>
        <div className={styles.btn2}>
          <a href="/search">
            <button>
              Book A Test
              <div className={styles.arrowdiv2}>
                <BiChevronRight />
              </div>
            </button>
          </a>
        </div>
      </div>

      <Modal
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
        open={callbackDrawer}
        onClose={closecallbackDrawer}
        // onOpen={opencallbackDrawer}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className={styles.drowerDiv}>
            <form onSubmit={(e) => generateLeadForm(e)}>
              <div className={styles.crossIcon} onClick={closecallbackDrawer}>
                <ImCross />
              </div>
              <h3>Request callback</h3>
              <div>
                <input
                  required
                  placeholder="Enter Name"
                  value={name}
                  onChange={handeName}
                  type="text"
                />
              </div>
              <span className={styles.formError}>{nameError}</span>
              <div>
                <input
                  placeholder="Enter Phone number"
                  required
                  type="number"
                  value={number}
                  onChange={handelPhoneNumber}
                />
              </div>
              <span className={styles.formError}>{phoneError}</span>
              <div>
                <input
                  required
                  placeholder="Enter City*"
                  type="text"
                  value={userCity}
                  onChange={(e) => setUserCity(e.target.value)}
                />
              </div>

              <div
                className={
                  userCity !== ""
                    ? `${styles.cityList} `
                    : `${styles.displayNone}`
                }
                id="cityList"
              >
                {userCity !== "" && cities
                  ? cities
                      .filter((name) => {
                        if (userCity == "") {
                          return name;
                        } else if (
                          name.toLowerCase().includes(userCity.toLowerCase())
                        ) {
                          return name;
                        }
                      })
                      .map((values, index) => {
                        if (index < 2) {
                          return (
                            <>
                              <div
                                onClick={() => setInputcity(values)}
                                key={index}
                                className={
                                  displayCityList
                                    ? `${styles.cityListVal}`
                                    : `${styles.displayNone}`
                                }
                              >
                                <span>{values}</span>
                              </div>
                            </>
                          );
                        }
                      })
                  : null}
              </div>

              <button
                type="submit"
                disabled={nameError || phoneError ? "disabled" : null}
                style={{ opacity: nameError || phoneError ? 0.6 : 1 }}
              >
                Request Callback
              </button>
              <br />
              <div className={styles.successMsgDiv}>
                <span style={{ color: "green", fontSize: "1.5rem" }}>
                  {msgTrue}
                  {requesedbtn}
                </span>
              </div>
            </form>
          </div>
        </Box>
      </Modal>
    </section>
  );
};

export default HowItWorks;
