import React, { useEffect } from "react";
import { useState } from "react";
import { store } from "../../src/store";
import * as styles from "./index.module.css";
import { Modal } from "react-responsive-modal";
import { useRouter } from "next/router";
import { unwrapResult } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { generateLead } from "../../src/slice/HomePageSlice";
import { getCityList } from "../../src/slice/citySlice";
import { getLpdata } from "../../src/slice/Lp9Slice";
import { fetchLpPackageDetail } from "../../src/slice/LpPageSlice";

import PopUpNotificationModal from "../../components/PopUpNotificationModal/PopUpNotificationModal";

import {
    verifyUserNumber,
    verifyUserNumberOnBlur,
    getFormattedNumber,
} from "../../components/Lpcomponent/FormValidationFunction";

function Lp9({ packageDetail }) {
    const location = useRouter();
    // const packageDetail = lpdata?.results?.at[0]

    // const number = "898 898 8585";
    const [open, setOpen] = useState(false);
    const [open2, setOpen2] = useState(false);
    const onOpenModal = () => setOpen(true);
    const onCloseModal = () => setOpen(false);
    const onOpenModal2 = () => setOpen2(true);
    const onCloseModal2 = () => setOpen2(false);

    const [userName, setUserName] = useState("");
    const [nameError, setNameError] = useState("");
    const [number, setNumber] = useState("");
    const [userPhone, setUserPhone] = useState("");
    const [phoneError, setPhoneError] = useState("");
    const [userCity, setUserCity] = useState("");
    const [displayCityList, setDisplayList] = useState(true);
    const [optin, setOptIn] = useState(false);
    const [disable, setDisable] = useState("true");
    const [open3, setOpen3] = useState(false);
    const onOpenModal3 = () => setOpen3(true);
    const onCloseModal3 = () => setOpen3(false);
    const [popUpTimeout, setPopUpTimeout] = useState(60000);
    const dispatch = useDispatch();
    let citiesObj = useSelector((state) => state.city);
    let cities = citiesObj?.navCities?.cities;


    useEffect(() => {
        const data =
            dispatch(getCityList());
        dispatch(fetchLpPackageDetail())
    }, []);

    useEffect(() => {
        if (
            userName == "" ||
            userCity == "" ||
            userPhone == "" ||
            nameError != "" ||
            phoneError != ""
        ) {
            setDisable(true);
        } else {
            setDisable(false);
        }

    }, [userName, userCity, userPhone, nameError, phoneError]);

    const scrollTop = () => {
        window.scroll(0, 0);
    };
    const setInputcity = (val) => {
        setUserCity(val);
        setDisplayList(false);
    };

    const generateLeadForm = (e) => {
        e.preventDefault();
        const data = {
            body: {
                name: userName,
                phone_no: userPhone,
                optin: optin,
                city: userCity,
                source: "google_lp",
                url: `https://redcliffelabs.com${location?.asPath}/top`,

            },
        };

        dispatch(generateLead(data));
        setUserName("");
        // setNumber("");
        setUserPhone("")
        setUserCity("");
        setOptIn(false);
        onCloseModal();
        onOpenModal2();
        // onOpenModal3();
    };


    //handelPhonechange
    const handelPhoneChange = (e) => {

        const newNumber = e.target.value.replaceAll("-", "");
        if (newNumber.length <= 10) {
            verifyUserNumber(
                newNumber,
                setUserPhone,
                setPhoneError,
                "withoutPrefix"
            );
        } else {
            e.target.value = getFormattedNumber(userPhone);
        }
    };

    // VALIDATE USERNUMBER ON BLUR
    const handlePhoneValidationOnBlur = () => {
        verifyUserNumberOnBlur(userPhone, setPhoneError, "withoutPrefix");
    };

    const validatePhoneNumber = () => {
        let phoneno = /^\d{10}$/;
        if (userPhone == "") {
            setPhoneError("");
        } else if (
            !userPhone.match(phoneno) ||
            parseInt(userPhone[0]) < 6 ||
            userPhone.length < 10
        ) {
            setPhoneError("Enter a valid number");
        } else {
            setPhoneError("");
        }
    };


    const handelUserName = (e) => {
        setUserName(e.target.value);
        const characterRegex = /^([A-Za-z]+[ ]?)+$/;
        setNameError("");
        if (!e.target.value.match(characterRegex)) {
            setNameError("invalid user name");
        }
        if (e.target.value == "") {
            setNameError("");
        }
    }


    return (
        <>


            <div className={styles.newLpMainCont}>
                <div className={styles.newLpImg}>
                    <img
                        className={styles.lpNewBg}
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/1a1d2020-eaae-48e9-abd4-7a44d702b71c.svg"
                        alt=""

                    />
                    <img
                        className={styles.lpNewBgMob}
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/dc740389-5e3e-49b8-a22f-da0b31ef17c4.png"
                        alt=""
                    />
                    <img
                        className={styles.lpNewLogo}
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d6b4dab8-300a-45be-a2e0-22901dfd7ad1.png"
                        alt=""
                    // width={140}
                    // height={150}
                    />
                    <a className={styles.lpNewTelNum} href="tel:+91898 898 8585">
                        <div className={styles.LpnewCallUsAt}>Call us at</div>
                        <div className={styles.lpNewCallUsNumber}>898 898 8585</div>
                    </a>

                </div>
                <div className={styles.lpNewContainer}>
                    <div className={styles.lpNewContainerRight}>
                        <div className={styles.lpNewTestHead}>{packageDetail?.name}</div>

                        {packageDetail &&
                            packageDetail.package_price &&
                            packageDetail.offer_price ? (
                            <div className={styles.lpNewTestPrice}>
                                <div className={styles.lpNewTestPackagePrice}>
                                    <span style={{ fontWeight: "600" }}>₹{packageDetail?.offer_price}</span>

                                </div>
                                <div className={styles.lpNewTestOfferPrice}>
                                    <span style={{ fontWeight: "500" }}>₹{packageDetail?.package_price}</span>

                                </div>
                            </div>
                        ) : (
                            <div className={styles.lpNewTestPrice}>
                            </div>
                        )}

                        <div className={styles.lpNewTestPrams}>
                            <p className={styles.lpNewTestPramHead}>
                                {location.pathname.includes("/smart-full-body-checkup")
                                    ? 71
                                    : packageDetail && packageDetail.parameter
                                        ? packageDetail.parameter
                                        : null}{" "}
                                {packageDetail?.parameter == 1 ? "Test" : "Tests"} Included
                            </p>


                            <p className={styles.lpNewTestPramDesc}>
                                {/* {location.pathname.includes("/smart-full-body-checkup")
                                    ? "Limited Time Offer (87 Parameters ) Hba1c, Complete Hemogram,Iron Studies, Kidney Function Test, Liver Function Test, Blood Glucose Fasting, Thyroid Profile-Total (T3, T4 & TSH Ultra-sensitive), Lipid Profile, Urine Routine & Microscopy Extended"
                                    : packageDetail && packageDetail.description
                                        ? packageDetail.description
                                        : null} */}


                                {packageDetail && packageDetail.description
                                    ? packageDetail.description
                                    : null}

                            </p>

                        </div>


                        <form id="LpForm" className={styles.newLpTestForm} onSubmit={generateLeadForm} onClick={()=>setPopUpTimeout("600000")} >
                            <div className={styles.newLpTestFormInputCont}>
                                <div className={styles.newLpTestFormInput}>
                                    <img
                                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e04adca6-379b-49e3-a3b0-9d5e8dcc0a95.png"
                                        alt=""

                                    />
                                    <input
                                        id="zn19vtwW13"
                                        required
                                        type="text"
                                        placeholder="Enter Your Mobile Number*"
                                        onChange={handelPhoneChange}
                                        onBlur={() => handlePhoneValidationOnBlur()}
                                        value={userPhone !== "" ? getFormattedNumber(userPhone) : ""}
                                        style={{ border: 'none' }}
                                    />

                                </div>
                                <span className={styles.FormError}>{phoneError}</span>
                                <div className={styles.newLpTestFormInput}>
                                    <img
                                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6b56adcc-ebd1-42c2-af6d-c2bec7408358.png"
                                        alt=""
                                    />
                                    <input
                                        id="zywWhS7eKC"
                                        required
                                        type="text"
                                        placeholder="Enter Your Name*"
                                        onChange={handelUserName}
                                        value={userName}

                                    />

                                </div>
                                <span className={styles.FormError}>{nameError}</span>
                                <div className={styles.newLpTestFormInput}>
                                    <img
                                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a965bc29-c6ea-4bef-9903-d24e31b41cb7.png"
                                        alt=""
                                    />
                                    <select
                                        id="PKydt5tXuh"
                                        value={userCity}
                                        type="text"
                                        required
                                        onChange={(e) => setUserCity(e.target.value)}
                                    >
                                        <option value="" disabled selected>
                                            Enter Your City*
                                        </option>
                                        {
                                            cities && cities.length > 0 && cities.map((city) => {
                                                return <>
                                                    <option value={city} >
                                                        {city}
                                                    </option>
                                                </>
                                            })
                                        }
                                    </select>
                                    {/* <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b7173267-253e-4730-a917-7719b362e0f3.svg" alt="" /> */}
                                </div>


                                <button
                                    id="LpTop"
                                    type="submit"
                                    disabled={disable}
                                    className={disable ? styles.disabled_btn : styles.submt_btn}
                                // onClick={onOpenModal}
                                >
                                    Get A Call Now
                                </button>
                            </div>

                        </form>


                    </div>

                    <div className={styles.lpNewContainerLeft}>
                        <img
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b8cdb8ed-ec0a-4a08-8456-09f7da58be71.webp"
                            alt=""
                        // width={505}
                        // height={500}
                        />
                        <div className={styles.instantCashbackDiv}>
                            <div className={styles.instantCashbackTxt}>
                                <img
                                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/f975a755-cafc-417d-afd0-3a2e654d4272.svg"
                                    alt=""
                                // width={30}
                                // height={40}

                                />
                                Instant Cashback*
                            </div>
                            <div className={styles.instantCashback300}>₹300/-</div>
                        </div>
                    </div>
                </div>


                {/* >>>>>>Display in Mobile View Only */}
                <div className={styles.lpNewContainerMob}>
                    <div className={styles.lpNewMobLeft}>
                        <div className={styles.newLpPackageHeadMob}>
                            <div className={styles.lpNewTestHeadMob}>{packageDetail?.name}</div>

                            <div className={styles.lpNewTestPriceMob}>
                                <div className={styles.lpNewTestPackagePriceMob}>
                                    <span style={{ fontWeight: "500" }}>₹{packageDetail?.offer_price}</span>

                                </div>
                                <div className={styles.lpNewTestOfferPriceMob}>
                                    <span style={{ fontWeight: "500" }}>₹{packageDetail?.package_price}</span>

                                </div>
                            </div>

                        </div>
                    </div>
                    <div className={styles.lpNewMobRight}>
                        <img
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2b7422ed-46ab-463e-9039-04d8065a8df4.webp"
                            alt=""
                        />
                    </div>
                </div>
                <div className={styles.lpnewCashbackMob}>
                    <div className={styles.lpNewCahbackTxtMob}>
                        <img
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/f975a755-cafc-417d-afd0-3a2e654d4272.svg"
                            alt=""
                        />
                        Instant Cashback*
                    </div>
                    <div style={{ fontWeight: "900" }} className={styles.lpNew300Mob}>
                        ₹300/-
                    </div>
                </div>

                <div className={styles.lpNewTestPramsMob}>
                    <p className={styles.lpNewTestPramHead}>
                        {location.pathname.includes("/smart-full-body-checkup")
                            ? 71
                            : packageDetail && packageDetail.parameter
                                ? packageDetail.parameter
                                : null}{" "}
                        {packageDetail?.parameter == 1 ? "Test" : "Tests"} Included
                    </p>
                    <p className={styles.lpNewTestPramDesc}>
                        {/* {location.pathname.includes("/smart-full-body-checkup")
                            ? "Limited Time Offer (87 Parameters ) Hba1c, Complete Hemogram,Iron Studies, Kidney Function Test, Liver Function Test, Blood Glucose Fasting, Thyroid Profile-Total (T3, T4 & TSH Ultra-sensitive), Lipid Profile, Urine Routine & Microscopy Extended"
                            : packageDetail && packageDetail.description
                                ? packageDetail.description
                                : null} */}

                        {packageDetail && packageDetail.description
                            ? packageDetail.description
                            : null}

                    </p>
                </div>
                <div className={styles.newLpGreenCardCont}>
                    <div className={styles.newLpGreenCard}>
                        <img
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/9c40a9f1-8067-4bdb-9baf-ba04b4a8d267.png"
                            alt=""
                        />
                        <div className={styles.newLpGreenCardTxt}>
                            <div className={styles.greenCardMainTxt}>
                                Free Home Sample Collection
                            </div>
                            <div className={styles.greenCardSubTxt}>from your office or home</div>
                        </div>
                    </div>
                    <div className={styles.newLpGreenCard}>
                        <img
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a2cb0424-797a-4faa-b363-5eb7e918820d.png"
                            alt=""
                        />
                        <div className={styles.newLpGreenCardTxt}>
                            <div className={styles.greenCardMainTxt}>Free Report Consultation</div>
                            <div className={styles.greenCardSubTxt}>get expert feedback</div>
                        </div>
                    </div>
                    <div className={styles.newLpGreenCard}>
                        <img
                            className={styles.lpNewActualReport}
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/edf13f89-08fb-4ee4-88f9-304c846547e2.png"
                            alt=""
                        />
                        <div className={styles.newLpGreenCardTxt}>
                            <div className={styles.greenCardMainTxt}>Get 100% Accurate Reports*</div>
                            <div className={styles.greenCardSubTxt}>from our high-tech labs</div>
                        </div>
                    </div>
                    <div className={styles.newLpGreenCard}>
                        <img
                            className={styles.newLpBloodTest}
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/7506ea81-1b97-4e9c-9948-78cd17442c8d.png"
                            alt=""
                        />
                        <div className={styles.newLpGreenCardTxt}>
                            <div
                                style={{ paddingRight: "20px" }}
                                className={styles.greenCardMainTxt}
                            >
                                3600+ Routine Tests
                            </div>
                            <div className={styles.greenCardSubTxt}>available in our labs</div>
                        </div>
                    </div>
                </div>

                <div className={styles.lpNewMobFooter}>
                    <div onClick={onOpenModal} className={styles.lpNewMobFooterInput} id="LpBottomForm">
                        <img
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e04adca6-379b-49e3-a3b0-9d5e8dcc0a95.png"
                            alt=""
                        />
                        <input
                            id="zn19vtwW13"
                            type="text"
                            disabled
                            placeholder="Enter Your Mobile Number*"
                        />
                    </div>
                    <button onClick={onOpenModal} id="Lpbottom">Get A Call Now</button>
                </div>
                <Modal
                    open={open}
                    onClose={onCloseModal}
                    classNames={{
                        overlay: "LpNewModalOverlay",
                        modal: `${styles.LpNewModal}`,
                    }}
                    focusTrapped={false}
                >
                    <form
                        id="LpBottomForm"
                        onSubmit={generateLeadForm}
                        onClick={()=>setPopUpTimeout("600000")}
                        className="lpModalFormCont">
                        <div className={`${styles.newLpTestFormInput} ${styles.newLpTestFormInputModal}`}>
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e04adca6-379b-49e3-a3b0-9d5e8dcc0a95.png"
                                alt=""
                            />
                            <input
                                id="zn19vtwW13"
                                required
                                type="text"
                                placeholder="Enter Your Mobile Number*"
                                onChange={handelPhoneChange}
                                onBlur={() => handlePhoneValidationOnBlur()}
                                value={userPhone !== "" ? getFormattedNumber(userPhone) : ""}
                                style={{ border: 'none' }}
                            />

                        </div>
                        <span className={styles.FormError}>{phoneError}</span>

                        <div className={`${styles.newLpTestFormInput} ${styles.newLpTestFormInputModal}`}>
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6b56adcc-ebd1-42c2-af6d-c2bec7408358.png"
                                alt=""
                            />
                            <input
                                id="zywWhS7eKC"
                                required
                                type="text"
                                placeholder="Enter Your Name*"
                                onChange={handelUserName}
                                value={userName}
                            />

                        </div>
                        <span className={styles.FormError}>{nameError}</span>

                        <div className={`${styles.newLpTestFormInput} ${styles.newLpTestFormInputModal}`}>
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a965bc29-c6ea-4bef-9903-d24e31b41cb7.png"
                                alt=""
                            />
                            <select
                                id="PKydt5tXuh"
                                value={userCity}
                                type="text"
                                required
                                onChange={(e) => setUserCity(e.target.value)}
                            >
                                <option value="" disabled selected>
                                    Enter Your City*
                                </option>
                                {
                                    cities && cities.length > 0 && cities.map((city) => {
                                        return <>
                                            <option value={city} >
                                                {city}
                                            </option>
                                        </>
                                    })
                                }
                            </select>
                            {/* <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b7173267-253e-4730-a917-7719b362e0f3.svg" alt="" /> */}
                        </div>
                        <button
                            id="Lpbottom"
                            type="submit"
                            disabled={disable}
                            className={disable ? styles.disabled_btn : styles.submt_btn}
                        >
                            Get A Call Now
                        </button>
                    </form>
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
                            <a href="tel:+91-898 898 8585" style={{ color: "#0000ff" }}>
                                898 898 8585
                            </a>{" "}
                            - Team Redcliffe Labs
                        </p>
                    </div>
                </Modal>

                {/*<<<<<<<<<Display in Mobile View Only */}
                <div className={styles.newLpPopTests}>
                    <div className={styles.newLpPopTestHead}>Popular Tests In India</div>
                    <div className={styles.lpNewpopTestData}>
                        Smart Full Body Checkup | Healthy Heart Package | Liver Function
                        Test (LFT) | Vitamin D Test | Fatigue Syndrome Test | PCOS Basic
                        Screening | Vitamin B12 Test | CRP Test (C Reactive Protein Test) |
                        STD Testing | Triple Marker Test | Blood Sugar Test | Arthritis
                        Profile Test | Kidney Function Test (KFT) | Thyroid Profile Test | Total
                        CBC Test | Prolactin Test (PRL) | Fitness
                        Check Package | Follicle Stimulating Hormone (FSH) Test | Cholesterol
                        Test | Diabetes Screening | Creatinine Test | ESR Test
                    </div>
                </div>
                <div className={styles.lpNewReadAboutUs}>
                    <div className={styles.newLpPopTestHead}>Read About Us on</div>
                    <div className={styles.redAboutUsLinks}>
                        <a
                            // href="https://timesofindia.indiatimes.com/business/india-business/gland-pharma-q2-net-up-38/articleshow/87213616.cms"
                            target="_blank"
                        >
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/06eaac60-f965-44bd-a4e3-3d0e1d1ce28e.png"
                                alt=""
                            // width={200}
                            // height={60}
                            />
                        </a>
                        <a
                            // href="https://economictimes.indiatimes.com/industry/healthcare/biotech/healthcare/redcliffe-labs-plans-to-hire-over-1000-persons-in-next-six-months/articleshow/88127206.cms"
                            target="_blank"
                        >
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/843f6b02-8abe-41ef-a12c-07f478101423.png"
                                alt=""
                            // width={185}
                            // height={25}
                            />
                        </a>
                        <a
                            // href="https://www.vccircle.com/  chiratae-backed-healthtech-startup-redcliffe-lifetech-eyes-up-to-60-mn-in-fresh-funding"
                            target="_blank"
                        >
                            <img
                                className={styles.lpNewBwImg2}
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/3ab0ea20-89a6-4874-b6e3-f19de30478e2.png"
                                alt="NABL"
                            // width={100}
                            // height={23}
                            />
                        </a>
                        <a
                            // href="https://www.financialexpress.com/lifestyle/health/   diagnostics-sector-has-witnessed-changes-due-to-covid-19-towards-home-based-diagnostics-dheeraj-jain/2305782/"
                            target="_blank"
                        >
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/270c491b-3663-4872-aae1-2cc385f86111.png"
                                alt="NABL"
                            // width={180}
                            // height={22}
                            />
                        </a>
                        <a
                            // href="https://www.businesswire.com/news/home/20211230005124/en/India-Oncology-NGS-Market-Size-Share-Trends-Analysis-2021-2028-A-70.60-Million-Market-by-2028---ResearchAndMarkets.com"
                            target="_blank"
                        >
                            <img
                                className={styles.lpNewBwImg}
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5b5cceed-8572-4468-ae9f-77370b2ad9e6.webp"
                                alt=""
                            // width={200}
                            // height={180}
                            />
                        </a>
                    </div>
                </div>
                <div className={styles.newLpPopTests}>
                    <div className={styles.newLpPopTestHead}>Terms and Conditions</div>
                    <div className={`${styles.lpNewpopTestData} ${styles.lpNewpopTNCData}`}>
                        <ul>
                            <li>
                                You consent Redcliffe Labs to get in touch with you by
                                submitting the form at your suitable schedule.
                            </li>
                            <li>
                                Our medical team and consultant will be there to offer guidance
                                to make you understand the entire testing procedure cycle. They
                                will ensure simplifying the complete process to avert any
                                probability of disease.
                            </li>
                            <li>
                                Our health experts will also check your organs and history for
                                the purpose of pre-diagnosing and for recommending the essential
                                tests. If you have a prescription with you, then you can also
                                share that with our medical team.
                            </li>
                            <li>
                                After the confirmation of your scheduled appointment, our expert
                                phlebotomist will come and visit your address at the given time
                                to collect the blood sample. He/she will also ensure taking
                                other samples if required according to your prescription.
                            </li>
                            <li>
                                After the sample is collected then it will be transferred to the
                                certified lab to maintain the integrity and quality of the test.
                            </li>
                            <li>
                                After the results are out, our health experts or medical team
                                will cross-check the details and will only send you after the
                                evaluation. The reports will be sent to you on your mobile or
                                email address. Further, you can get in touch with the doctors
                                for counseling and they evaluate if everything is fine.
                            </li>
                            <li>
                                We also provide 24*7 customer support that all your queries and
                                problems are solved.
                            </li>
                        </ul>
                    </div>
                </div>
                <div className={styles.lpNewEndingTxt}>
                    Dear customer, we are very happy to know your registration with
                    Redcliffe Labs. You consent to the notifications such as health
                    checkup reminders, marketing discounts, etc. we may send you over the
                    phone by entering your number on the website. You also allow for
                    receiving calls from us.
                </div>

                {/* Notification popup */}

                {/* <PopUpNotificationModal  time={popUpTimeOut}/> */}
                <PopUpNotificationModal time={popUpTimeout}/>
                
            </div>

        </>
    );
};

export async function getServerSideProps(context) {

    const data = {
        slug: context?.params?.Lp9Slug,
    };

    const lpdataResp = await store.dispatch(getLpdata(data));
    const lpdata = unwrapResult(lpdataResp)
    return {
        props: {
            packageDetail: lpdata?.results[0]
        },
    };
}

export default Lp9;