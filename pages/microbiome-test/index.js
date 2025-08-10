import Image from 'next/legacy/image';
import React from "react";

import { FaEnvelope, FaLandmark, FaUserCircle } from "react-icons/fa";

import * as styles from "./index.module.css";

const Microbiome = () => {
    return (
        <>

            <div className={styles.lpGutsContainer}>
                <div className={styles.lpGutsHead}>Microbiome - DNA Test</div>
                <div className={styles.lpGutsAbout}>
                    <div className={styles.lpGutsAboutTxt}>
                        <h1>All About Microbiome-DNA Test</h1>
                        <p>
                            Redcliffe Labs’ Microbiome DNA Test offers an in-depth insight into
                            your overall health and well-being. This test examines the entire
                            DNA of all the microorganisms present in the gut and provides more
                            detailed information at a much higher resolution level. It also
                            Identifies viruses, archaea, and fungi, as well as their metabolic
                            activity and functionality.
                        </p>
                    </div>
                    <div className={styles.lpGutsAboutImg}>
                        <Image
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b6e20111-1306-48cc-aed1-1ef58cbed0be.png"
                            alt=""
                            width={400}
                            height={250}
                        />
                    </div>
                </div>
                <div className={styles.lpGutsSymptoms}>
                    <h1>SYMPTOMS THAT COULD BE AN INDICATION OF A GUT DISEASE:</h1>
                    <div className={styles.lpGutsCards}>
                        <div className={styles.lpGutsCard}>
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/bf8f001e-8076-4382-bd9e-7040547030c2.png"
                                alt=""
                                
                            />
                            <div className={styles.lpGutsCardTxt}>Frequent Bloating and Gas</div>
                        </div>
                        <div className={styles.lpGutsCard}>
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/7c013451-20bf-4481-a5be-e9f661963cf2.png"
                                alt=""
                            />
                            <div className={styles.lpGutsCardTxt}>Chronic Constipation</div>
                        </div>
                        <div className={styles.lpGutsCard}>
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c7d16dd9-375c-498e-8d8a-dce6eaa48237.png"
                                alt=""
                            />
                            <div className={`${styles.lpGutsCardTxt} ${styles.lpGutsCardTxtFatigue}`}>
                                Constant Fatigue
                            </div>
                        </div>
                        <div className={styles.lpGutsCard}>
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/35614751-48af-4d5f-9143-2d4418254a1c.png"
                                alt=""
                            />
                            <div className={`${styles.lpGutsCardTxt} ${styles.lpGutsCardTxtFatigue}`}>
                                Food Intolerance
                            </div>
                        </div>
                        <div className={styles.lpGutsCard}>
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/f35a0a7d-db9e-490c-900f-f6c671c5b8bb.png"
                                alt=""
                            />
                            <div className={`${styles.lpGutsCardTxt} ${styles.lpGutsCardTxtFatigue}`}>
                                Anxiety or Stress
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.lpGutsWhy}>
                    <h1>Why Should You Take the Microbiome DNA Test?</h1>
                    <p>
                        It is an Evidence-based interpretation of your gut microbiome data,
                        with the hope that it will guide you to better understand your health
                        and make necessary changes to your lifestyle to lead a healthier life.
                    </p>
                    <p>
                        To examine the presence of an unknown population in your gut that may
                        be responsible for problematic symptoms which can worsen with time if
                        not diagnosed early or timely.
                    </p>
                    <p>
                        The establishment of the gut microbiome is quantitatively and
                        functionally influenced by your diet and nutrition, and it is highly
                        dynamic. Hence,{" "}
                        <strong>
                            {" "}
                            we recommend you undergo re-testing of your gut every 3 months and
                            renew your recommendations.
                        </strong>
                    </p>
                </div>
                <div className={styles.lpGutsTesting}>
                    <div className={styles.lpGutsTestingTxt}>
                        <h1>Testing Procedure</h1>
                        <p>
                            This test uses stool samples to examine your gut health. The
                            Microbiome Test by Redcliffe Labs uses whole DNA sequencing to
                            identify “good” and “bad” microbes in the GI tract, and give you a
                            complete personalized lifestyle and dietary recommendations on the
                            basis of your quantitative and qualitative results from your report.
                        </p>
                    </div>
                    <Image
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/4453d16e-316e-4648-81a8-82c49e702b8c.png"
                        alt=""
                        width={500}
                        height={300}
                    />
                </div>
                <div className={styles.lpGutsDietLife}>
                    <div className={styles.lpGutsDiet}>
                        <h1>Dietary Recommendation</h1>
                        <div className={styles.lpGutsPhases}>
                            <div className={styles.lpGutsPhasesCard}>
                                <h1>PHASE1</h1>
                                <p>Restoring Your Gut Microbiome</p>
                                <div className={styles.lpGutsCal}>
                                    <Image
                                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/bc917b2b-7b6a-4fa7-9b74-1532c227f666.svg"
                                        alt=""
                                        width={100}
                                        height={100}
                                    />
                                    <div className={styles.lpGutCalTxt}>
                                        2 <br /> Weeks
                                    </div>
                                </div>
                            </div>
                            <div className={styles.lpGutsPhasesCard}>
                                <h1>PHASE2</h1>
                                <p>Rebuilding Your Microbiome</p>
                                <div className={styles.lpGutsCal}>
                                    <Image
                                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/bc917b2b-7b6a-4fa7-9b74-1532c227f666.svg"
                                        alt=""
                                        width={100}
                                        height={100}
                                    />
                                    <div className={styles.lpGutCalTxt}>
                                        8 <br /> Weeks
                                    </div>
                                </div>
                            </div>
                            <div className={styles.lpGutsPhasesCard}>
                                <h1>PHASE3</h1>
                                <p>Maintaining The Healthy Gut</p>
                                <div className={styles.lpGutsCal}>
                                    <Image
                                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/bc917b2b-7b6a-4fa7-9b74-1532c227f666.svg"
                                        alt=""
                                        width={100}
                                        height={100}
                                    />
                                    <div className={styles.lpGutCalTxt}>
                                        2 <br /> Weeks
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={styles.lpGutsLife}>
                        <h1>Lifestyle and Gut Microbiome</h1>
                        <p>
                            These Lifestyle and gut microbiome associations are algorithm-based
                            output. This does not ensure any optimal performance or improved
                            lifestyle. Each of these screened lifestyle aspects has been
                            described at the end of this report to provide you with a basic
                            understanding of associations between the gut microbiome and these
                            lifestyle aspects.
                        </p>
                    </div>
                </div>
                <div className={styles.lpGutsMoreInfo}>
                    <div className={styles.lpGutsMoreInfoTxt}>
                        <h1>Get More Infomation</h1>
                        <p>
                            We are a state-of -art diagnostic lab with complete pathology
                            solution offering a wide range of test menu spanning over 9 major
                            departments. At Redcliffe labs we offer:
                        </p>
                        <p>
                            <ul>
                                <li>Pathology Services</li>
                                <li>Hormone Testing</li>
                                <li>Genomic Testing</li>
                                <li>Routine Investigations</li>
                            </ul>
                        </p>
                    </div>
                    

                    <div className={styles.lpGutsMoreInfoForm}>
                        <form>
                            <div style={{ marginTop: "5rem" }} className={styles.lpGutsFormInp}>
                                <span>
                                    <FaUserCircle />
                                </span>
                                <input
                                    type="text"
                                    placeholder="Enter Name"
                                />
                            </div>

                            <div className={styles.lpGutsFormInp}>
                                <span style={{ fontSize: "22px" }}>+91</span>
                                <input
                                    onBlur={() => {
                                        validatePhoneNumber();
                                    }}
                                    // onChange={handelPhoneChange}
                                    // value={userNumber}
                                    type="text"
                                    placeholder="Enter Phone Number"
                                />
                            </div>
                            <div className={styles.lpGutsFormInp}>
                                <span>
                                    <FaEnvelope />
                                </span>
                                <input
                                    type="text"
                                    placeholder="Enter Email Id"
                                />
                            </div>

                            <div className={styles.lpGutsFormInpHalf}>
                                <div className={styles.lpGutsFormInp}>
                                    <span>
                                        <FaUserCircle />
                                    </span>
                                    {/* <select required onChange={handelGender} id=""> */}
                                    <option value="" disabled selected>
                                        Gender*
                                    </option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    {/* <option value="other">Other</option> */}
                                    {/* </select> */}
                                </div>
                                <div className={styles.lpGutsFormInp}>
                                    <input
                                        type="text"
                                        placeholder="Age"
                                    />
                                </div>
                            </div>
                            <div className={styles.lpGutsFormInp}>
                                <span>
                                    {" "}
                                    <FaLandmark />{" "}
                                </span>
                                <input
                                    placeholder="Enter City*"
                                    type="text"
                                    style={{ marginRight: "3rem" }}
                                />
                            </div>

                            <button type="submit">SUBMIT</button>
                        </form>
                    </div>
                </div>
                <div className={`${styles.lpGutsDisclaimer} ${styles.noDisplayWeb}`}>
                    <h1>Contact Us</h1>
                    <p>
                        To know more about Redcliffe Labs or our Diagnostic Centre, please get
                        in touch with our dedicated customer care team. Our team is available
                        7 days a week to assist you with your queries.
                    </p>
                    <p>
                        Apart from the Noida region, Redcliffe Lab is also a profound
                        diagnostic centre all across India because of the patient-led approach
                        and accurate screening tests with timely results.
                    </p>
                    <p style={{ color: "#A7A7A7", fontWeight: "500", marginTop: "25px" }}>
                        Phone Number:
                    </p>
                    <p style={{ color: "#707070", fontWeight: "500" }}>+91 898 898 8787</p>
                    <p style={{ color: "#A7A7A7", fontWeight: "500", marginTop: "25px" }}>
                        Email:
                    </p>
                    <p style={{ color: "#707070", fontWeight: "500" }}>
                        care@redcliffelabs.com
                    </p>
                    <p style={{ color: "#A7A7A7", fontWeight: "500", marginTop: "25px" }}>
                        Address:
                    </p>
                    <p style={{ color: "#707070", fontWeight: "500" }}>
                        H55 3rd Floor, Electronic City, Noida, Uttar Pradesh 201301
                    </p>
                </div>
                <div className={`${styles.lpGutsFormMob} ${styles.noDisplayWeb}`}>
                    <div className={styles.lpGutsFormMobTxt}>
                        <h1>Get in touch with us</h1>
                        <p>Feel free to connect with us for any queries.</p>
                    </div>

                    <form>
                        <label htmlFor="name">Name</label>
                        <br />
                        <input
                            name="name"
                            type="text"
                            placeholder="Enter Name*"
                        />
                        <label htmlFor="phoneNumber">Phone Number</label>
                        <br />
                        <input
                            name="phoneNumber"
                            type="text"
                            placeholder="Enter Phone Number*"
                        />

                        <label htmlFor="email">Email</label>
                        <br />
                        <input
                            name="email"
                            type="text"
                            placeholder="Enter Email Address*"
                        />

                        <label htmlFor="age">Age</label>
                        <br />
                        <input
                            name="age"
                            type="text"
                            placeholder="Enter Age*"
                        />
                        <label htmlFor="gender">Gender</label>
                        <br />
                        <select
                            name="gender"
                            type="text"
                            placeholder=""
                        >
                            <option value="" disabled selected>
                                Select Gender*
                            </option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            {/* <option value="other">Other</option> */}
                        </select>
                        <br />
                        <label htmlFor="city">City*</label>
                        <br />
                        <input
                            type="text"
                            placeholder="Enter City"

                        />


                        <button type="submit">SUBMIT</button>
                    </form>

                </div>

                <div className={styles.lpGutsDisclaimer}>
                    <h1 className={styles.noDisplayWeb}>DISCLAIMER</h1>
                    <p>
                        {" "}
                        <span className={styles.noDisplayMob}>
                            <strong>Disclaimer:</strong>
                        </span>{" "}
                        This Report&apos;s role is limited to providing insights into Your gut
                        microbiome, with a general set of dietary recommendations and risk
                        management. General risk management strategies provided in our Report
                        are for information purposes only and in this regard, it is essential
                        to understand that every person&apos;s resistance, immunity, sensitivity,
                        and response to medication is different, and therefore not all general
                        risk management strategies may be suitable to everyone.
                    </p>
                </div>

            </div >
        </>
    );

};


export default Microbiome;