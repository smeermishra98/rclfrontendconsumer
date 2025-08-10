import React, { useEffect, useState } from "react";
import { Modal } from "react-responsive-modal";
// import LpForm from "../../packageDetailsPage/LpForm";
import Image from "next/legacy/image";
import { FaMapPin, FaUserCircle } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import {
    getFormattedNumber, verifyUserNumber,
    verifyUserNumberOnBlur
} from "../../components/Lpcomponent/FormValidationFunction";
import { generateLead } from "../../src/slice/HomePageSlice";
import styles from "./apointment.module.css";
import { useDeviceType } from "../../customHooks";

function Apointment({ img, parentPath, butname, details, cityRemove }) {
  const deviceType = useDeviceType();
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [nameError, setNameEror] = useState("");
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [userCity, setUserCity] = useState("");
  const [displayCityList, setDisplayList] = useState(false);
  const [optin, setOptIn] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const { citySelect } = useSelector((state) => state.city);
  const [cityError, setCityError] = useState("");

  let citiesObj = useSelector((state) => state.city);
  let cities = citiesObj?.navCities;
  const userDetails = useSelector((state) => state.loginPageSlice);
  useEffect(() => {
    if (userDetails?.useProfile?.profile?.fullname) {
      setName(userDetails?.useProfile?.profile?.fullname);
      setNumber(userDetails?.useProfile?.profile?.phonenumber);
      //setEmail(userDetails?.useProfile?.profile?.email)
    } else {
      setName("");
      setNumber("");
      //setEmail("")
    }
  }, [userDetails]);

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);

  const onOpenModal2 = () => setOpen2(true);
  const onCloseModal2 = () => setOpen2(false);

  const scrollTop = () => {
    window.scroll(0, 0);
  };
  const setInputcity = (val) => {
    setUserCity(val);
    setDisplayList(false);
  };

  const packagePrice = details?.name;
  const packageName = details?.offer_price;

  const generateLeadForm = (e) => {
    e.preventDefault();
    const data = {
      body: {
        name: name,
        phone_no: number,
        optin: optin,
        city: userCity,
        source: (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
        url: "https://redcliffelabs.com/contact-us",
        package_name: packagePrice,
        price: packageName,
      },
    };
    if (!nameError && !phoneError && !cityError) {
      dispatch(generateLead(data));
      setName("");
      setNumber("");
      setUserCity("");
      setOptIn(false);
      onCloseModal();
      onOpenModal2();
    }
  };

  const handlePhoneValidationOnBlur = () => {
    verifyUserNumberOnBlur(number, setPhoneError, "withoutPrefix");
  };

  const handelPhoneChange = (e) => {
    const newNumber = e.target.value.replaceAll("-", "");
    if (newNumber.length <= 10) {
      verifyUserNumber(newNumber, setNumber, setPhoneError, "withoutPrefix");
    } else {
      e.target.value = getFormattedNumber(number);
    }
  };

  const handelUserName = (e) => {
    setName(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setNameEror("");
    if (!e.target.value.match(characterRegex)) {
      setNameEror("invalid user name");
    }
    if (e.target.value == "") {
      setNameEror("");
    }
  };

  const handelCityChange = (e) => {
    setUserCity(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setCityError("");
    if (!e.target.value.match(characterRegex)) {
      setCityError("invalid city name");
    }
    if (e.target.value == "") {
      setCityError("");
    }
    setDisplayList(true);
  };

  return (
    <div className={styles.Apointment}>
      <div className={styles.Apointment__content}>
        <div className={styles.fiveStar}>
          <Image src={img} width={50} height={50} alt="star" />
        </div>
        <h3>
          Get the best Health Packages {!cityRemove ? "in " + citySelect : ""}{" "}
        </h3>
        <span
          //    onClick={scrollTop}
          onClick={parentPath === "lpPage" ? scrollTop : onOpenModal}
          id="makeAppointment"
        >
          {butname ? butname : "Book Test Now"}
        </span>
        <Modal
          open={open}
          onClose={onCloseModal}
          classNames={{
            overlay: "customOverlay",
            modal: `${styles.modal}`,
          }}
          center
        >
          {/* <LpForm
            position={"appointment"}
            butname={"SUBMIT"}
            title={"Make an Appointment"}
            autoFill={true}
          /> */}
          <div className={styles.lpGutsMoreInfoForm}>
            <form onSubmit={(e) => generateLeadForm(e)}>
              <h1>Make an Appointment</h1>
              <div className={styles.lpGutsFormInp}>
                <span>
                  <FaUserCircle />
                </span>
                <input
                  required
                  type="text"
                  placeholder="Enter Name"
                  value={name}
                  onChange={handelUserName}
                />
              </div>
              <span className={styles.formError}>{nameError}</span>

              <div className={styles.lpGutsFormInp}>
                <span className={styles.nineOne}>+91</span>
                <input
                  required
                  type="text"
                  placeholder="Enter Phone Number"
                  onChange={handelPhoneChange}
                  onBlur={handlePhoneValidationOnBlur}
                  value={number !== "" ? getFormattedNumber(number) : ""}
                />
              </div>
              <span className={styles.formError}>{phoneError}</span>

              <div className={styles.lpGutsFormInp}>
                <span>
                  {" "}
                  <FaMapPin />{" "}
                </span>
                <input
                  required
                  placeholder="Enter City*"
                  type="text"
                  value={userCity?.replaceAll("_", " ")}
                  onChange={handelCityChange}
                />
              </div>
              <span className={`${styles.formError} ${styles.cityError}`}>
                {cityError}
              </span>
              <div
                className={
                  userCity && userCity!== ""
                    ? `${styles.cityList} `
                    : `${styles.displayNone}`
                }
                id="cityList"
              >
                {userCity !== "" && !cityError &&cities?.cities
                  ? cities.cities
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
              
              <div className={styles.optbtn}>
                <p>
                  <input
                    value={optin}
                    onChange={() => {
                      setOptIn(!optin);
                    }}
                    checked={optin}
                    type="checkbox"
                  />
                  <RiWhatsappFill /> Opt-in for WhatsApp updates
                </p>
              </div>

              <button type="submit">SUBMIT</button>
            </form>
          </div>
        </Modal>

        <Modal
          open={open2}
          onClose={onCloseModal2}
          center
          classNames={{
            overlay: "customOverlay",
            modal: `${styles.modalpop2}`,
          }}
        >
          <div className={styles.message}>
            <p className={styles.leadMessage}>
              We have received your information. We shall call you in few
              minutes to confirm the details. For any queries please call us at{" "}
              <a href="tel:+91-898 898 8787" style={{ color: "#0000ff" }}>
                898 898 8787
              </a>{" "}
              - Team Redcliffe Labs
            </p>
          </div>
        </Modal>
      </div>
    </div>
  );
}

export default Apointment;
