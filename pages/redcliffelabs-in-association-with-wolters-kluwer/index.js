import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import styles from "./docs.module.css";
import Notes, { BIgNotes } from "../../components/Doc/Notes";
import DoctorForm from "../../components/Doc/Form";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { Drawer } from "@mui/material";
import LoginV5 from "../../components/LoginV5/LoginV5";
import { useSelector, useDispatch } from "react-redux";
import { DoctorInfoModal } from "../../components/model/sucessModel";
import Footer from "../../components/Footer";
import { Paper, Modal } from "@mui/material";
import Script from "next/script";
import Head from "next/head";
import { useRouter } from "next/router";
import {
  selectVerifyDoc,
  setDocToggle,
  selectDoctor,
  setloginSliderstate,
  selectUserProfile,
  selectloginSlider,
} from "../../src/slice/LoginPageSlice";
import { PrefixApi } from "../../src/slice/PrefixApi";
import { getDrawerAnchor, getDrawerHeight } from "../../shared/utils";

const grpImg =
  "https://staticcdn.redcliffelabs.com/media/gallary-images/None/5b9806eb-0c19-41ec-a48b-5158a364e829.png";

const WoltersKluwer = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const loginSlider = useSelector(selectloginSlider);
  const userProfile = useSelector(selectUserProfile);

  const [doctorDetails, setDoctorDetails] = useState(null);
  const [loginInitiated, setLoginInitiated] = useState(false);
  const [openDoctorForm, setOpenDoctorForm] = useState(false);
  const [modalInfo, setModalInfo] = useState(null);
  const [openInfoModal, setOpenInfoModal] = useState(false);

  const createDoctor = async () => {
    const createDoctorRes = await fetch(
      `${PrefixApi}center/website_user/create/`,
      {
        method: "POST",
        body: JSON.stringify(doctorDetails),
        headers: {
          "Content-Type": "application/json",
        },
      }
    ).catch((err) => {
      console.log("err", err);
    });

    const createDoctor = await createDoctorRes.json();
    if (createDoctor?.status) {
      setModalInfo({
        para1: "Great! You are now registered with Redcliffe Labs",
        para2: "Please follow this link to complete your UpToDate Subscription",
        actionTxt: "Click Here To Subscribe",
      });
      setOpenInfoModal(true);

      setOpenDoctorForm(false);
      setDoctorDetails(null);
      setLoginInitiated(false); // redundant
    }
  };

  const isDoctor = async () => {
    const doctorRes = await fetch(
      `${PrefixApi}auth/already/${userProfile?.profile?.phonenumber}/?doctor_customer=true`
    ).catch((err) => {
      console.log("err", err);
    });

    const doctor = await doctorRes.json();
    // -----------If the User Logged In (Clicking Existing User Case)-------------------------
    if (doctor?.already_exists === false && !doctorDetails) {
      setModalInfo({
        para1: "You are not registered with Redcliffe Labs",
        para2: "Please Sign up  to complete your UpToDate Subscription",
        actionTxt: "",
      });
      setOpenInfoModal(true);
      setLoginInitiated(false); // redundant
    } else if (doctor?.already_exists === false) {
      await createDoctor();
    } else {
      setModalInfo({
        para1: "You are already registered with Redcliffe Labs",
        para2: " Please follow this link ",
        actionTxt: "Click Here",
      });
      setOpenInfoModal(true);

      setOpenDoctorForm(false);
      setDoctorDetails(null);
      setLoginInitiated(false); // redundant
    }
  };

  useEffect(() => {
    if (userProfile?.profile?.phonenumber && loginInitiated) {
      isDoctor();
    }
  }, [userProfile]);

  useEffect(() => {
    if (loginSlider && openInfoModal) {
      history.back();
    }
  }, [loginSlider]);

  return (
    <>
      <Head>
        <title>
          Redcliffe Labs | Register yourself on Redcliffe Partnered doctors{" "}
        </title>
        <meta
          name="description"
          content="We know doctors are always busy. Hence, you should follow a schedule with smart work. Redcliffe Labs provide smart work facilities with the highest profit."
        />
        <link
          rel="canonical"
          href={`https://redcliffelabs.com${router.asPath}`}
        />
      </Head>
      <Header doc={true} />
      <section className={styles.mainDoc}>
        <div className={styles.fixed_box}>
          <div className={styles.childbOx}>
            <div>
              <h4 onClick={() => setSuccess(true)}>Subscribe & Save</h4>
              <p className={`${styles.normal_text} ${styles.water_margin}`}>
                To Subscribe And Save, Simply Log In Using Your Redcliffe
                Username And Password.
              </p>
            </div>
            <div className={styles.subChild}>
              <button
                className={styles.existingUser}
                onClick={() => {
                  setLoginInitiated(true);
                  dispatch(setloginSliderstate(true));
                }}
              >
                Existing User
              </button>
              <p className={styles.water_or}>OR</p>
              <button
                onClick={() => {
                  setLoginInitiated(true);
                  setOpenDoctorForm(true);
                }}
                className={styles.newUser}
              >
                New User
              </button>
            </div>
          </div>
        </div>
        <div className={`${styles.textContent} ${styles.container}`}>
          <div className={`${styles.contentBox}  ${styles.text_white}`}>
            <p>
              Get upto{" "}
              <b>
                {" "}
                20% <sup>*</sup>
              </b>{" "}
              off{" "}
              <span className={styles.uptodate}>
                {" "}
                UpToDate<sup style={{ fontSize: "1.5rem" }}>&#174;</sup>
              </span>
            </p>
            <p>
              <span className={styles.subscribe}>subscription</span> Exclusively
              For{" "}
            </p>
            <h3 className={styles.watercluwer_heading}>
              Redcliffe Partnered Doctors
            </h3>
          </div>

          <div className={styles.textBottom}>
            <h1>
              In Association with{" "}
              <span style={{ opacity: "0" }}>wolters kluwer</span>{" "}
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/019dd88f-ef19-4a8d-9dba-a55185ff6d43.png"
                alt="wolters-kluwer"
              />
            </h1>
          </div>
        </div>
      </section>
      <section className={`${styles.water_padding3} ${styles.bg_light}`}>
        <div className={styles.sectionOne}>
          <div className={styles.text_content}>
            <div className="">
              <p className={`${styles.normal_text} ${styles.water_margin3}`}>
                {" "}
                <b className={`${styles.text_dark} ${styles.font_bold}`}>
                  Redcliffe, through its collaboration with Wolters Kluwer,{" "}
                </b>{" "}
                <br />
                is pleased to offer a discount on annual or longer individual
                UpToDate subscriptions as a special user benefit<sup>*</sup>.
              </p>
            </div>
            <div className={styles.notesParent}>
              <Notes />
            </div>
          </div>
          <div className={styles.imagr_div}>
            <h1
              className={`${styles.text_dark} ${styles.font_bold} ${styles.head}`}
            >
              Redcliffe User Savings On UpToDate®
            </h1>
            <img src={grpImg} width="100%" />
          </div>
        </div>
      </section>

      <div className={`${styles.container} ${styles.water_margin3}`}>
        <p className={`${styles.normal_text} ${styles.water_padding}`}>
          {" "}
          <b>UpToDate</b> is the evidence-based, physician-authored resource
          trusted for reliable clinical answers. UpToDate incorporates the
          latest medical findings, the best available evidence, and practical
          recommendations for patient care — so whatever your clinical question,
          you can be sure to find the answers you need.
        </p>
      </div>

      <section className={`${styles.water_padding_with} ${styles.bg_light}`}>
        <div className={styles.container}>
          <h1 className={`${styles.text_dark} ${styles.font_bold}`}>
            With An Individual Subscription To UpToDate, You Can:
          </h1>
        </div>

        <BIgNotes />
      </section>

      <div
        className={`${styles.water_margin3} ${styles.container} ${styles.water_padding}`}
      >
        <p className={styles.font_2ren}>
          {" "}
          <span className={styles.text_secondary_user}>
            Redcliffe users
          </span>{" "}
          will also receive a discount when you upgrade your mobile access to{" "}
          <span className={styles.text_secondary_user}>
            {" "}
            UpToDate MobileComplete.
          </span>{" "}
          This optional add-on product is discounted at the same rates outlined
          above.
        </p>
      </div>

      <div className={styles.bg_img}>
        <div className={styles.container}>
          <p className={`${styles.watercooler_text} ${styles.water_margin}`}>
            *Savings on annual and longer subscriptions only and based on
            subscription type. Redcliffe user prices are reflected in the
            UpToDate storefront when you are signed into the Redcliffe website
            with your user login. Applicable taxes may apply. Proof of status is
            required for all trainee orders.
          </p>

          <p className={`${styles.watercooler_text} ${styles.water_margin}`}>
            *An individual subscription to UpToDate is required to upgrade and
            add MobileComplete. For more information about accreditation, go to{" "}
            <a
              className={styles.text_secondary}
              href="https://www.uptodate.com/cme"
            >
              www.uptodate.com/cme,
            </a>{" "}
            and for educational objectives, go to{" "}
            <a
              className={styles.text_underline}
              href="https://www.uptodate.com/home/earning-cme-ce-cpd-credit-uptodate"
            >
              www.uptodate.com/home/earning-cme-ce-cpd-credit-uptodate
            </a>{" "}
            <span className={styles.text_secondary}>CME/CE/CPD</span> credit is
            not available with subscriptions purchased at trainee rates.
          </p>
        </div>
      </div>

      <Drawer
        open={openDoctorForm}
        onClose={() => setOpenDoctorForm(false)}
        anchor={getDrawerAnchor()}
        sx={{
          "& .MuiDrawer-paper": {
            height: getDrawerHeight("100vh", "100vh"),
            // borderRadius: getDrawerBorderRadius(),
            // overflowY: deviceType === "mobile" ? "visible" : "scroll",
          },
          // "&.MuiDrawer-modal": {
          //   zIndex: "1030",
          // },
        }}
        ModalProps={{ keepMounted: false, disablePortal: false }}
      >
        <DoctorForm
          setOpenDoctorForm={setOpenDoctorForm}
          setLoginInitiated={setLoginInitiated}
          setDoctorDetails={setDoctorDetails}
          doctorDetails={doctorDetails}
        />
      </Drawer>

      <Modal
        open={openInfoModal}
        onClose={() => {
          setOpenInfoModal(false);
          setModalInfo(null);
        }}
      >
        <Paper className={` ${styles.model} ${styles.water_modal}`}>
          <DoctorInfoModal
            setOpenInfoModal={setOpenInfoModal}
            setModalInfo={setModalInfo}
            modalInfo={modalInfo}
          />
        </Paper>
      </Modal>
      <div className="scriptReady">
        <a
          id="redirect"
          className="utd-society-link"
          href="#"
          data-society="society_rclf"
        ></a>
      </div>
      <Footer />
      <Script
        src="https://store.uptodate.com/resource/1606943009000/utdSocietyJs"
        type="text/javascript"
      />
    </>
  );
};

export default WoltersKluwer;
