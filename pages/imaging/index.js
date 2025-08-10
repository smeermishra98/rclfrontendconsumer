import React from "react";

import * as styles from "./index.module.css";
import { FaUserCircle } from "react-icons/fa"
import { BsPaperclip } from "react-icons/bs"
import { FaMapPin } from "react-icons/fa"
import FeaturedOn from "../../components/FeaturedOn";

// import Footer from '../imaging-header-footer/imagingfooter'




const Imaging = () => {
  return (
    <>
      <div className={styles.container1}>
        {/* <Header /> */}


        <div className={styles.display}>
          <div className={styles.banner}>
            <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/60279674-84c0-4c77-a644-a8cdaecb9c11.png" className={styles.desktopBanner} />
            <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/adcafc12-9370-4ebb-b378-9d954498e983.png" className={styles.mobileBanner} />
          </div>

          <div className={styles.ImagingWhyUsNewMain}>
            <div className={`${styles.ImagingWhyUsMain} ${styles.container}`}>
              <h1>Why Redcliffe Imaging</h1>
              <div className={`${styles.ImagingWhyUsDivMain} ${styles.container}`}>
                <div className={styles.TwoDivForImagingWhyUsDivMain}>
                  <div className={styles.ImagingWhyUsDiv}>
                    <div className={styles.ImagingWhyUsImage}>
                      <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e57db1c4-cd22-41fc-81b7-172617b5202f.svg" alt="mri" />
                    </div>
                    <div className={styles.ImagingWhyUsPara}>
                      <h2>Largest network</h2>
                      <p>of high-quality imaging centres</p>
                    </div>
                  </div>
                  <div className={styles.ImagingWhyUsDiv}>
                    <div className={styles.ImagingWhyUsImage}>
                      <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e6ddd943-0069-4082-ab1d-dc6669bd0dab.svg" alt="mri" />
                    </div>
                    <div className={styles.ImagingWhyUsPara}>
                      <h2>End To End Patient</h2>
                      <p>facilitation and assistance</p>
                    </div>
                  </div>
                </div>
                <div className={styles.TwoDivForImagingWhyUsDivMain}>
                  <div className={styles.ImagingWhyUsDiv}>
                    <div className={styles.ImagingWhyUsImage}>
                      <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6c1d4a02-fb1e-4bf1-86cf-db3c1712724a.svg" alt="mri" />
                    </div>
                    <div className={styles.ImagingWhyUsPara}>
                      <h2>Most Affordable</h2>
                      <p>and transparent tests pricing</p>
                    </div>
                  </div>
                  <div className={styles.ImagingWhyUsDiv}>
                    <div className={styles.ImagingWhyUsImage}>
                      <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/866cc9f0-cfd3-4296-8245-9f9acb0327ff.svg" alt="mri" />
                    </div>
                    <div className={styles.ImagingWhyUsPara}>
                      <h2>Accurate Reports</h2>
                      <p>from Accredited centres</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.ImagingServicesMainNew}>
            <div className={`${styles.DivForMainImagingServices} ${styles.container}`}>
              <div className={styles.underDivForMainImagingServices}>
                <div className={styles.DivForParaInServices}>
                  <h1>Our Imaging Services</h1>
                  <p>All Imaging Services Under One Roof</p>
                </div>
                <div className={styles.DivForTwoImagingServices}>
                  <div
                    onClick={() => {
                      history.push({
                        pathname: "/imaging/health-checkup-packages",
                        type: "MRI",
                      });
                    }}
                    className={styles.DivForGridImagingServices}
                  >
                    <div className={styles.DivForGridImages}>
                      <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/3896807e-468d-4dd2-9eba-8b99869f911d.svg" alt="mri" />
                      {/* <img src={mri} alt="mri" /> */}
                    </div>
                    <div className={styles.DivForGridParaImagingServices}>
                      <p>MRI Scan</p>
                    </div>
                  </div>
                  <div
                    onClick={() => {
                      history.push({
                        pathname: "/imaging/health-checkup-packages",
                        type: "PET",
                      });
                    }}
                    className={styles.DivForGridImagingServices}
                  >
                    <div className={styles.DivForGridImages}>
                      <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/01102e2f-8e53-4994-aca4-aa9da05e23c7.svg" alt="mri" />
                    </div>
                    <div className={styles.DivForGridParaImagingServices}>
                      <p>PET Scan</p>
                    </div>
                  </div>
                  <div
                    onClick={() => {
                      history.push({
                        pathname: "/imaging/health-checkup-packages",
                        type: "CT",
                      });
                    }}
                    className={styles.DivForGridImagingServices}
                  >
                    <div className={styles.DivForGridImages}>
                      <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/586a7a91-50cf-46c0-9981-ed67154c3255.svg" alt="mri" />
                    </div>
                    <div className={styles.DivForGridParaImagingServices}>
                      <p>CT Scan</p>
                    </div>
                  </div>

                  {/* <div className="DivForTwoImagingServices"> */}
                  <div
                    onClick={() => {
                      history.push({
                        pathname: "/imaging/health-checkup-packages",
                        type: "USG",
                      });
                    }}
                    className={styles.DivForGridImagingServices}>
                    <div className={styles.DivForGridImages}>
                      <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/05ad8a9a-b94a-44e5-9bb8-444cf9240f79.svg" alt="mri" />
                    </div>
                    <div className={styles.DivForGridParaImagingServices}>
                      <p>Ultrasound</p>
                    </div>
                  </div>
                  <div
                    onClick={() => {
                      history.push({
                        pathname: "/imaging/health-checkup-packages",
                        type: "MAM",
                      });
                    }}
                    className={styles.DivForGridImagingServices}
                  >
                    <div className={styles.DivForGridImages}>
                      <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8117df1a-c6f9-41c3-ac96-37500fce7885.svg" alt="mri" />
                    </div>
                    <div className={styles.DivForGridParaImagingServices}>
                      <p>Mammography</p>
                    </div>
                  </div>
                  <div
                    onClick={() => {
                      history.push({
                        pathname: "/imaging/health-checkup-packages",
                        type: "ECHO",
                      });
                    }}
                    className={styles.DivForGridImagingServices}
                  >
                    <div className={styles.DivForGridImages}>
                      <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0ea7ba6d-1fe7-4390-b6d7-622fa37342ec.svg" alt="mri" />
                    </div>
                    <div className={styles.DivForGridParaImagingServices}>
                      <p>ECHO</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* </div> */}
            </div>
          </div>


          <div className={styles.ImagingThinkMainNew}>
            <div className={`${styles.ImagingThinkMain} ${styles.container}`}>
              <div className={styles.ImagingThinkPara}>
                <h1>Think Radiology, Think Redcliffe Labs</h1>
                <p>Redcliffe Imaging offer specialised diagnostic imaging including radiology and diagnostic services. Through our wide network of diagnostic centres across the country, we offer an expansive range of tests and modalities that cover a comprehensive range of specialties and disciplines.</p>
              </div>


              <div className={styles.ImagingThinkRoadmap1}>
                {/* <img src={withRedcliffe} alt="withRedcliffe"/> */}
                <p>WITH REDCLIFFE LABS</p>
                <div className={styles.ImagingThinkRoadmap1Div}>
                  <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d1235c6c-1bac-4d99-86d6-7432f6cc30e7.svg" alt="withRedcliffe" />
                </div>
              </div>
              <div className="ImagingThinkRoadmap2">
                <p className={styles.without}>WITHOUT REDCLIFFE LABS</p>
                <div className={styles.ImagingThinkRoadmap1Div}>
                  <img src= "https://staticcdn.redcliffelabs.com/media/gallary-file/None/dbe0ca70-6675-48b6-94e2-d989830736b8.svg" alt="withoutRedcliffe" />
                </div>
              </div>

            </div>
          </div>

          <div className={styles.ImagingHowItWorksMain}>
            <div className={`${styles.divForImagingHowItWorks} ${styles.container}`}>
              <h1 style={{ marginTop: "2rem" }}>How it works</h1>
              <p>
                Booking imaging appointments is hassle-free with Redcliffe Imaging We
                make sure our patients get the convenient and the best experience in
                booking imaging appointments and getting imaging procedures done at
                affordable prices.
              </p>


            </div>
          </div>

          <div className={styles.contact1}>

            <div className={styles.contact2}>
              <div className={styles.contact3}>
                <h1 styles={{ marginTop: "4rem" }}>Contact Us</h1>
                <p>Our radiology centres are well-equipped with cutting-edge technologies and all imaging tests take place under the supervision of seasoned radiologists. The labs are built in accordance with the globally recognized standards.</p>
                <p>We boast about our medical personnel of professionals who strive to maintains the highest standards of clinical excellence offered in a compassionate, considerate environment.</p>
                <hr />
                <div className={styles.tagline1}>
                  <span className={styles.phone}>Phone Number:</span>
                  <a className={styles.phone2} href="tel:+91898 898 0101"><b>898 898 0101</b></a><br />
                </div>
                <div className={styles.tagline2}>
                  <span className={styles.Email}>Email:</span>
                  <a className={styles.Email2} href="mailto:imaging@redcliffelabs.com">imaging@redcliffelabs.com</a><br />
                </div>
                <div className={styles.tagline3}>
                  <span className={styles.address}>Address:</span>
                  <p className={styles.address2}> H55 , Electronic City, Noida, Uttar Pradesh 201301</p><br />
                </div>
              </div>
            </div>
            {/* <div className={styles.contact4}> */}
              {/* <div className={styles.contactbox}>
                <h1>Book Your Test</h1>
                <p>with the largest radiology network in India</p> */}

              <div className={styles.lpGutsMoreInfoForm}>
                <form>
                  <h1>Book Your Test</h1>
                  <p>with the largest radiology network in India</p>

                  <div className={styles.lpGutsFormInp}>
                    <span>
                      <FaUserCircle />
                    </span>
                    <input
                      type="text"
                      placeholder="Enter Name"
                    />
                  </div>

                  <div className={styles.lpGutsFormInp}>
                    <span style={{ fontSize: "20px" }}>+91</span>
                    <input
                      onBlur={() => {
                        validatePhoneNumber();
                      }}

                      type="text"
                      placeholder="Enter Phone Number"
                    />
                  </div>

                  <div className={styles.lpGutsFormInp}>
                    <span>
                      {" "}
                      < FaMapPin />{" "}
                    </span>
                    <input
                      placeholder="Enter City*"
                      type="text"
                      style={{ marginRight: "3rem" }}
                    />
                  </div>

                  <div className={styles.lpGutsFormInp}>
                    <input
                      placeholder="Enter test name or upload prescription"
                      type="text"
                      style={{ marginRight: "6rem" }}
                    />
                     <span>
                      {" "}
                      < BsPaperclip />{" "}
                    </span>
                  </div>

                  <button type="submit">SUBMIT</button>
                </form>

              </div>
            {/* </div> */}

          </div>


        </div>
        <FeaturedOn />

      </div>
    </>
  );
};


export default Imaging;