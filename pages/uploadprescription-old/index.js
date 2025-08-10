import { Modal, Paper } from "@mui/material";
import axios from "axios";
import Image from "next/legacy/image";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { BiChevronLeft } from 'react-icons/bi';
import { FaPlusSquare, FaRegTimesCircle } from "react-icons/fa";
import { GrFormClose } from "react-icons/gr";
import { useDispatch, useSelector } from "react-redux";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { SucessModelNew } from "../../components/model/sucessModel";
import { LOCALITY_TIMEOUT_ID } from "../../shared/variables";
import {
    getMapMyIndiaAccessToken, uploadPrescription
} from "../../src/slice/BookingSlice";
import { getMapTokenCustomer } from "../../src/slice/uploadPrescriptionSlice";
import * as styles from "./Uploadprescription.module.css";


const UploadPrescription = () => {
  const dispatch = useDispatch();
  const byUser = useRef("");
  const [open, setOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [userCity, setUserCity] = useState("");
  const [displayCityList, setDisplay] = useState(false);
  const [cityList, setCityList] = useState([]);
  const [patientMapAddress, setPatientMapAddress] = useState("");
  const [fullName, setFullName] = useState("");
  const [patientName, setPatientName] = useState("");
  const [testDetails, setTestDetails] = useState("");
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");

  const [customer_phonenumber, setCustomer_phonenumber] = useState("");
  // const [mobileValidation, setMobileValidation] = useState({
  //   customer_phonenumber: true,
  // });
  const [fileSelected, setFileSelected] = useState(null);
  const [filename, setFilename] = useState("");
  const [previewName, setPreview] = useState("");
  const [fileError, setFileError] = useState("");

  const router = useRouter()

  useEffect(() => {
    dispatch(getMapTokenCustomer())
  }, [])

  const mapAccessToken = useSelector((state) => state.uploadPrescriptionSlice.mapTokenCustomer);

  //auto fill
  const userDetails = useSelector((state) => state.loginPageSlice);
  useEffect(() => {
    if (userDetails?.useProfile?.profile?.fullname) {
      setFullName(userDetails?.useProfile?.profile?.fullname);
      setMobile(userDetails?.useProfile?.profile?.phonenumber);
      setPatientName(userDetails?.useProfile?.profile?.fullname);
      setGender(userDetails?.useProfile?.profile?.gender);
      setAge(userDetails?.useProfile?.profile?.age);
    } else {
      setFullName("");
      setMobile("");
      setPatientName("");
      setGender("");
      setAge("");
    }
  }, [userDetails]);


  useEffect(() => {
    let uploadAddress = document.getElementById("upload-pres-address");
    // let part=uploadAddress.createTextRange();
    // part.move("character",0)
    // part.select();
    // uploadAddress.setSelectionRange(0,0);
    uploadAddress.blur();
  }, [patientMapAddress]);

  const handleClose = () => setOpen(false);
  const verifyMobile = (type) => {
    if (type === "mobile") {
      if (
        parseInt(customer_phonenumber && customer_phonenumber[0]) < 6 ||
        (customer_phonenumber && customer_phonenumber.length < 10)
      ) {
        setMobileValidation((prev) => ({
          ...prev,
          customer_phonenumber: false,
        }));
      }
    }
  };

  // const verifyAge = (type) => {
  //   if (type === "age") {
  //     if (parseInt(age) < 10 || parseInt(age) > 104) {
  //       setAgeValidation((prev) => ({
  //         ...prev,
  //         age: false,
  //       }));
  //     }
  //   }
  // };

  const handelfile = (e) => {


    if (e.target?.files[0]) {
      setFileSelected(e.target?.files[0]);

      var myTruncatedString =
        e.target?.files[0]?.name?.substring(0, 10) +
        "." +
        e.target?.files[0]?.type ?? "";


      if (e.target?.files[0]?.name && e.target?.files[0]?.type) {
        setPreview(myTruncatedString);
      }

      const filePath = e.target.value;
      var allowedExtensions = /(\.png|\.pdf|\.jpg|\.jpeg)$/i;

      if (e.target?.files[0]?.size > 5000000) {
        setFileError("File size should be less then 5 MB");
      } else if (allowedExtensions.exec(filePath)) {
        // setPreview(e.target.files[0].name);
        var myTruncatedString =
          e.target?.files[0]?.name.substring(0, 10) +
          "." +
          e.target?.files[0]?.type;

        if (e.target?.files[0]?.name && e.target?.files[0]?.type) {
          setPreview(myTruncatedString);
        }
        setFileError("");
        var file = e.target?.files[0];
        getBase64(file).then((data) => {
          setFilename(data);
        });
      } else {
        setFilename("");

        setFileSelected(null);
        setFileError("Invalid file type");
      }
    }
  };
  function getBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }

  const handelUpload = (e) => {
    e.preventDefault();

    let formData = new FormData();
    formData.append("name", fullName);
    formData.append("age", age);
    formData.append("address", patientMapAddress);
    formData.append("mobile", mobile);
    formData.append("gender", gender);
    formData.append("parent_name", patientName);
    formData.append("url", "/homeDx");
    formData.append("testname", testDetails);
    {
      fileSelected && formData.append("image", fileSelected);
    }

    const user = JSON.parse(localStorage.getItem("user"));
    const data = {
      body: formData,
    };

    if (user && user?.token) {
      data.token = user.token
    }

    dispatch(uploadPrescription(data));
    setUserCity("");
    setDisplay("");
    setCityList("");
    setPatientMapAddress("");
    setFullName("");
    setPatientName("");
    setMobile("");
    setTestDetails("");
    setPreview("");
    setGender("");
    setAge("");
    setOpen(true);
  };

  useEffect(() => {
    const userFromLocal = JSON.parse(localStorage.getItem("user"));
    var token = userFromLocal?.token;
    if (token) {
      dispatch(getMapMyIndiaAccessToken(token));
    }
  }, []);

  const handleSubmitLocation = () => {
    const locaUser = byUser.current?.value;
    const userCompleteLocation = `${locaUser}  ${userCity}`;
    setPatientMapAddress(userCompleteLocation);
    setModalOpen(false);
  };
  const setInputcity = (val) => {
    setUserCity(val);
    setDisplay(false);
  };

  const locationAutoCompleteSearch = (e) => {
    if (
      mapAccessToken && mapAccessToken.status === "success" && mapAccessToken.accesstoken &&
      e.target.value?.length > 2 &&
      e.nativeEvent.data != null
    ) {

      if (LOCALITY_TIMEOUT_ID.timeoutID !== "") {
        clearTimeout(LOCALITY_TIMEOUT_ID.timeoutID)
      }

      LOCALITY_TIMEOUT_ID.timeoutID = setTimeout(() => {
        setCityList([]);
        const urlForMap = `https://atlas.mapmyindia.com/api/places/search/json?query=${e.target.value}&access_token=${mapAccessToken?.accesstoken}&tokenizeAddress=true`;
        axios
          .get(urlForMap)
          .then((res) => {
            res.data.suggestedLocations.map((item) => {
              setCityList((lst) => [...lst, item.placeAddress]);
            });
          })
          .catch((err) => {

          });

        setDisplay(true);

      }, 1000)
    } else {
      setDisplay(false)
    }
    setUserCity(e.target.value);
  };

  const [mobile, setMobile] = useState("");
  const [mobileErr, setMobileErr] = useState("");

  const mobileValidationHandle = (e) => {
    setMobile(e.target.value);
    setMobileErr("");
    let phoneno = /^\d{10}$/;
    if (e.target.value == "") {
      setMobileErr("Enter a valid mobile number");
    } else if (!e.target.value.match(phoneno) || parseInt(mobile[0]) < 6) {
      setMobileErr("Enter a valid mobile number");
    } else {
      setMobileErr("");
    }
  };

  const [isMobile, setIsMobile] = useState(true);
  useEffect(() => {
    if (window && window.screen.width > 480) {
      setIsMobile(false)
    }
  }, [])

  return (
    <>
      {isMobile ? <>
        <div className={styles.topNav} >
          <BiChevronLeft onClick={() => router.back()} />
          <span>Upload prescription</span>
        </div>
      </> : <Header />}
      <form onSubmit={handelUpload}>
        <div className={styles.container}>
          <div className={styles.formCont}>
            <div className={styles.head}>
              <Image
                width={150}
                height={55}
                alt=""
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
              ></Image>
              <div>Healthy India Ki Trusted Lab</div>
            </div>
            <div className={styles.desc}>
              Testing from home in 60 minutes across, for 3600+ tests Following
              NABL, ISO, ICMR standards | Rated 4.5/5 by 16157+ customers
            </div>
            <div className={styles.desc}>
              <span>Popular tests: </span>Full Body Checkup, Prescription tests,
              Covid RT PCR, CBC, Hba1c, Lipid, Thyroid, Blood glucose, Vitamin
              D, Vitamin B12, Urine, CRP, Covid antibody, LFT, KFT
            </div>
            <div className={`${styles.desc} ${styles.descWA}`}>
              <a href="https://api.whatsapp.com/send?phone=918988980606">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 24 24"
                  className="wtsapIcon"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g>
                    <path fill="none" d="M0 0h24v24H0z"></path>
                    <path
                      fillRule="nonzero"
                      d="M2.004 22l1.352-4.968A9.954 9.954 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10a9.954 9.954 0 0 1-5.03-1.355L2.004 22zM8.391 7.308a.961.961 0 0 0-.371.1 1.293 1.293 0 0 0-.294.228c-.12.113-.188.211-.261.306A2.729 2.729 0 0 0 6.9 9.62c.002.49.13.967.33 1.413.409.902 1.082 1.857 1.971 2.742.214.213.423.427.648.626a9.448 9.448 0 0 0 3.84 2.046l.569.087c.185.01.37-.004.556-.013a1.99 1.99 0 0 0 .833-.231c.166-.088.244-.132.383-.22 0 0 .043-.028.125-.09.135-.1.218-.171.33-.288.083-.086.155-.187.21-.302.078-.163.156-.474.188-.733.024-.198.017-.306.014-.373-.004-.107-.093-.218-.19-.265l-.582-.261s-.87-.379-1.401-.621a.498.498 0 0 0-.177-.041.482.482 0 0 0-.378.127v-.002c-.005 0-.072.057-.795.933a.35.35 0 0 1-.368.13 1.416 1.416 0 0 1-.191-.066c-.124-.052-.167-.072-.252-.109l-.005-.002a6.01 6.01 0 0 1-1.57-1c-.126-.11-.243-.23-.363-.346a6.296 6.296 0 0 1-1.02-1.268l-.059-.095a.923.923 0 0 1-.102-.205c-.038-.147.061-.265.061-.265s.243-.266.356-.41a4.38 4.38 0 0 0 .263-.373c.118-.19.155-.385.093-.536-.28-.684-.57-1.365-.868-2.041-.059-.134-.234-.23-.393-.249-.054-.006-.108-.012-.162-.016a3.385 3.385 0 0 0-.403.004z"
                    ></path>
                  </g>
                </svg>{" "}
              </a>{" "}
              &nbsp;
              <a href="https://api.whatsapp.com/send?phone=918988980606">
                You can also upload your prescription through WhatsApp.
              </a>
            </div>

            <div className={styles.form}>
              <div className={styles.formHead}>
                What is your contact information?
              </div>
              <div>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Enter Your Name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  pattern="^([A-Za-z]+[ ]?)+$"
                  onInvalid={(e) => e.target.setCustomValidity('Enter a Valid Name')}
                  onInput={(e) => {
                    if (e.target.value.match(/^([A-Za-z]+[ ]?)+$/)) {
                      e.target.setCustomValidity('')
                    } else {
                      e.target.setCustomValidity('Enter a Valid Name')
                    }
                  }}
                />
                <input
                  className={styles.input}
                  placeholder="Enter Your Number"
                  // name="customer_phonenumber"
                  // required
                  // type="number"
                  // onWheel={(e) => e.target.blur()}
                  // onInput={(e) => {
                  //   e.target.value = Math.max(0, parseInt(e.target.value))
                  //     .toString()
                  //     .slice(0, 10);
                  // }}
                  // value={customer_phonenumber || ""}
                  // variant="outlined"
                  // onChange={(e) => setCustomer_phonenumber(e.target.value)}
                  // onBlur={() => verifyMobile("mobile")}
                  // onFocus={() => {
                  //   setMobileValidation((prev) => ({
                  //     ...prev,
                  //     customer_phonenumber: true,
                  //   }));
                  // }}

                  required
                  maxLength={10}
                  type="number"
                  value={mobile}
                  onChange={mobileValidationHandle}
                />
                <span
                  style={{
                    color: "red",
                    fontSize: "13px",
                  }}
                >
                  {mobileErr}
                </span>
              </div>
            </div>
            <div className={styles.form}>
              <div className={styles.formHead}>
                Add patient {"&"} test details
              </div>
              <div>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Enter Your Name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  pattern="^([A-Za-z]+[ ]?)+$"
                  onInvalid={(e) => e.target.setCustomValidity('Enter a Valid Name')}
                  onInput={(e) => {
                    if (e.target.value.match(/^([A-Za-z]+[ ]?)+$/)) {
                      e.target.setCustomValidity('')
                    } else {
                      e.target.setCustomValidity('Enter a Valid Name')
                    }
                  }}
                />
                <div className={styles.ageGender}>
                  <input
                    className={styles.input}
                    placeholder="Age"
                    type="number"
                    // onInput={(e) => {
                    //   e.target.value = Math.max(0, parseInt(e.target.value))
                    //     .toString()
                    //     .slice(0, 3);
                    // }}
                    value={age}
                    required
                    min="5"
                    max="110"
                    onChange={(e) => setAge(e.target.value)}
                    onInvalid={(e) => e.target.setCustomValidity('Age must be between 5 and 110')}
                    onInput={(e) => e.target.setCustomValidity('')}
                  // onBlur={() => verifyAge("age")}
                  />
                  <select
                    className={styles.input}
                    name="gender"
                    id=""
                    placeholder="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    required
                    onInvalid={(e) => e.target.setCustomValidity('Select a Gender')}
                    onInput={(e) => e.target.setCustomValidity('')}
                  >
                    <option value="" disabled selected hidden>
                      Gender
                    </option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    {/* <option value="other">Other</option> */}
                  </select>
                </div>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Enter Test Details like: RTPCR, Vitamin D, CBC, B12.."
                  value={testDetails}
                  onChange={(e) => setTestDetails(e.target.value)}
                />
                <div className={styles.uploadRx}>
                  <span className={styles.upload}>
                    {previewName ? previewName : "Upload Prescription"}
                  </span>
                  <input
                    id="uploadpres"
                    className="typeNumber"
                    type="file"
                    multiple
                    hidden
                    onChange={handelfile}
                    placeholder="upload prescription"
                    accept="image/*,.pdf"
                  ></input>
                  <label
                    htmlFor="uploadpres"
                    className={styles.uploadButton_htmlUP}
                  >
                    <div style={{ cursor: "pointer" }}>
                      Browse Files &nbsp; <FaPlusSquare />
                    </div>
                  </label>
                </div>
                <span style={{ color: "red", fontSize: "16px" }}>
                  {fileError}
                </span>
              </div>
            </div>
            {/* <div className={styles.form}>
          <div className={styles.formHead}>
            Address for collection?
          </div>
          <div style={{ color: "#ff763e" }} className={styles.uploadRx}>
            +Add Address
            <Image src="https://rclfrontend-ecs-services-795443428.ap-south-1.elb.amazonaws.com/static/media/pin.6ab4d1af.svg"
              alt="" width={20} height={20}
            ></Image>
          </div>
        </div> */}
            <div className={styles.formSection_upload}>
              <span> Address for collection?</span>
              <div
                className={styles.inputFields__input}
                style={{
                  width: "98%",
                  border: " 1px solid #E3E3E3",
                  background: "white",
                }}
              >
                <input
                  style={{
                    width: "100%",
                    height: "47px",
                    border: "none",
                    margin: "0",
                    cursor: "pointer",
                  }}
                  required
                  className={styles.addDress}
                  type="text"
                  // onChange={(e) => e.target.value}
                  value={patientMapAddress}
                  placeholder="+ Add Address"
                  onClick={() => setModalOpen(true)}
                  id="upload-pres-address"
                  onInvalid={(e) => e.target.setCustomValidity('Please Add An Address')}
                  onBlur={(e) => {
                    console.log("Address Change")
                    if(e.target.value){
                      e.target.setCustomValidity('')
                    } else {
                      e.target.setCustomValidity('Please Add An Address')
                    }
                  }}
                  on
                ></input>
                {/* <Image
                  src="https://rclfrontend-ecs-services-795443428.ap-south-1.elb.amazonaws.com/static/media/pin.6ab4d1af.svg"
                  alt=""
                  width={20}
                  height={20}
                ></Image> */}
                <div className={styles.uploadpRes}>
                  {/**showCloseIcon={false} */}
                  <Modal
                    open={modalOpen}
                    onClose={() => {
                      setTimeout(() => {
                        let uploadAddress = document.getElementById(
                          "upload-pres-address"
                        );
                        // let part=uploadAddress.createTextRange();
                        // part.move("character",0)
                        // part.select();
                        // uploadAddress.setSelectionRange(0,0);
                        uploadAddress.blur();
                      }, 1000);

                      setModalOpen(false);
                    }}
                    showCloseIcon={false}
                    center
                    classNames={{
                      overlay: "addressModalOverlay",
                      modal: `${styles.addressModal}`,
                    }}
                  >
                    <div className={styles.mapDress}>
                      <div
                        className={`${styles.float__icon} ${styles.addressModalCrossBtn}`}
                      >
                        <GrFormClose
                          onClick={() => setModalOpen(false)}
                          style={{ cursor: "pointer" }}
                        />
                      </div>

                      <div
                        className={styles.map}
                        style={{ height: "250px", width: "100%" }}
                      >
                        {/* <AsyncMap
                          googleMapURL="https://maps.googleapis.com/maps/api/js?key=AIzaSyBPjDlsHYhWtjt3FxgRPnTMXN-qJZ9hz0s&libraries=places"
                          loadingElement={<div style={{ height: `100px` }} />}
                          containerElement={<div style={{ height: "500px" }} />}
                          mapElement={<div style={{ height: `400px` }} />}
                        /> */}
                        <div className={styles.uppperDiv}>
                          <label>Your Location</label>
                          {/* <Autocomplete               
                                onPlaceSelected={onPlaceSelected}
                                defaultValue={address}
                                types={["(regions)"]}
                                options={{
                                  types: ["(regions)"],
                                  componentRestrictions: { country: "in" },
                                }}
                                debounce={1000}
                              /> */}
                          <div>
                            <input
                              type="text"
                              placeholder="Enter City"
                              onChange={locationAutoCompleteSearch}
                              value={userCity}
                              autoFocus={true}
                              selection={{ start: 0, end: 0 }}
                              required
                            />
                            {/* Some stuff */}
                            <div
                              className={
                                displayCityList
                                  ? `${styles.cityList}`
                                  : `${styles.displayNone}`
                              }
                              id="cityList"
                            >
                              {userCity && cityList != []
                                ? cityList.map((values, index) => {
                                  return (
                                    <>
                                      <div
                                        onClick={() => setInputcity(values)}
                                        key={index}
                                        className={
                                          displayCityList
                                            ? "cityLIstLP cityListLPAddress"
                                            : "displayNone"
                                        }
                                      >
                                        <span>{values}</span>
                                      </div>
                                    </>
                                  );
                                })
                                : null}
                            </div>
                          </div>
                          <div className="location__map">
                            <label>House No / Floor No.</label>
                            <div>
                              <input
                                required
                                type="text"
                                ref={byUser}
                                placeholder="Ex: 32, Raj Nagar, Ghaziabad"
                              ></input>
                              <span className="error"></span>
                            </div>
                          </div>
                          <button
                            className={styles.submitBtnAddress}
                            onClick={handleSubmitLocation}
                          >
                            Update
                          </button>
                        </div>
                      </div>
                    </div>
                  </Modal>
                </div>
              </div>
            </div>
            <button
              disabled={!mobileErr == ""}
              type="submit"
              style={
                mobileErr
                  ? { opacity: 0.5, cursor: "not-allowed" }
                  : { cursor: "pointer" }
              }
            >
              Book Test
            </button>
          </div>
        </div>
      </form>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
      >
        {/* <Fade in={open}> */}
        <div>
          <Paper className="prescriptionModel">
            <div
              className="d_flex d_JFE font_2ren mx-1 my-1"
              onClick={handleClose}
            >
              <FaRegTimesCircle />
            </div>
            <SucessModelNew />
          </Paper>
        </div>

        {/* </Fade> */}
      </Modal>
      {isMobile ? null : <Footer />}
    </>
  );
};

export default UploadPrescription;
