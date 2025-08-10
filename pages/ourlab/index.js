import React from "react";
import Image from 'next/legacy/image'
import desktopbanner from "./desktopbanner.png"
import mobilebanner from "./mobilebanner.png"
import finallow from "./finallow.png"
import videoplay from "./videoplay.png"
import Link from "next/link";
import { FaFacebookF, FaInstagram } from "react-icons/fa"
import { ImWhatsapp } from "react-icons/im"
import Header from "../../components/Header";
import { IoMdCopy } from "react-icons/io"
import { ImLinkedin } from "react-icons/im"

import * as styles from "./index.module.css";

const ourlab = () => {
    return (
        <>
            <Header />

            <div className={styles.container}>
                <div className={styles.desktopbanner}>
                    <Image src={desktopbanner}></Image>
                </div>
                <div className={styles.mobilebanner}>
                    <Image
                        src={mobilebanner}


                    ></Image>
                </div>
                <div className={`${styles.header} container mx_auto` }>
                    <h1>Steps to Participate:</h1>
                </div>
                <div className={styles.list}>
                    <ul>
                        <li>If music is your love, give our brand tagline a tune</li>
                        <li>Record your tune and upload it in the specified format (MP3)</li>
                        <li>The last date of entries submission is <span style={{color:"black"}}>May 25, 2022</span> </li>
                        <li>If you have any questions, reach out to us at <span style={{color:"black"}}>brandtune@redcliffelabs.com</span>  or <br />DM us on our Instagram handle  <a
                            href="https://www.instagram.com/redcliffelabs/"> <span  style={{color:"black"}}>redcliffelabs</span></a></li>
                        <li>Share this contest with your friends and family and ask them to show their love <br /> for the music</li>
                    </ul>
                </div>

                <div className={styles.box1}>
                    <div className={styles.box2}>
                        <p>Watch EUPHONY <br />in action talking about Redcliffe Labs’ tagline <br /> tune. Calling out music lovers from across the <br /> country to create the final tune with EUPHONY.</p>
                    </div>

                    <div className={styles.box3} onClick={() => alert("Stay Tuned to watch Euphony in action!")}>
                        {/* <span><Image src={videoplay}></Image></span> */}
                        <Image src={finallow}></Image>
                        <div className={styles.playIcons}>
                        <Image src={videoplay}  />
                        </div>
                        
                    </div>
                </div>

                <div className={styles.textBanner}>
                    <div className={styles.imageprize}> <img src="https://redcliffelabsbackenddev.s3.amazonaws.com/media/gallary-images/None/d43d4a96-c0f8-473b-a89f-970c2a860520.png" /> </div>
                    <div>
                        <p>You can upload your music entries from 14th May&apos;2022 onwards .
                            Keep watching this space for more information!</p>
                    </div>
                </div>
                {/* <div className={styles.mobileForm}>
                    <div className={styles.prizebox}>

                        <div className={styles.imageprize}> <Image src={prize}></Image> </div>

                        <div className={styles.entarylabel}>
                            <div className={styles.contactSForm}>

                                <label className={styles.labels}> NAME</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter Name"
                                    className={styles.contactInput}

                                />



                                <label className={styles.labels}> Phone Number</label>
                                <input
                                    type="number"
                                    name="name"
                                    placeholder="Enter Phone Number"
                                    className={styles.contactInput}

                                />

                                <label className={styles.labels}> City</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter City "
                                    className={styles.contactInput}

                                />

                                <label className={styles.labels}> Upload you audio file</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Select file for upload"
                                    className={styles.contactInput}

                                />
                                <p>File size should not be more than 50* mb, file format MP3*</p>
                            </div>
                            <div className={styles.btn}>
                                <button className={styles.readbtn}>Submit Entry</button>
                            </div>


                        </div>

                    </div>
                </div> */}


            </div>
            <div className={styles.share}>
                <div className={styles.sharecontest}>
                    <h2>Share contest with your friends & family</h2>

                    <div className={styles.hyperLinks}>
                        <div className={styles.icons}>

                            <FaFacebookF />

                        </div>
                        <div className={styles.icons}>

                            <FaInstagram />

                        </div>
                        <div className={styles.icons}>

                            <ImWhatsapp />

                        </div>
                        <div className={styles.icons}>

                            <ImLinkedin />

                        </div>

                    </div>
                </div>
                <div className={styles.copylink}>
                    {/* <Image src={AiOutlineCopy} width={30} height={30} /> */}
                    {/* <AiOutlineCopy /> */}
                    <div className={styles.copylink2}> <span><IoMdCopy /></span>
                        COPY LINK</div>
                </div>
            </div>
            <div className={styles.terms}>
                <div className={styles.termscondition1}>
                    <h3> Terms & Conditions</h3>
                </div>

                <div className={styles.termsConditions2}>
                    <ul>
                        <li>By entering the prize draw you are agreeing to these prize draw terms and conditions.</li>
                        <li>The prize draw is being run by Redcliffe labs.</li>

                        <li>The prize draw is open to entrants over 18 years of age and who are residents of India. Redcliffe and each of respective affiliates, subsidiaries, licensees, successors and assigns, officers, directors, contractors, partners, shareholders, representatives, members, agents, employees, and advertising and promotion agencies, web developers, and marketing agents are not eligible to participate in the Contest. Redcliffe reserves the right to require Artists to prove that they are eligible. </li>
                        <li>In entering the prize draw, you confirm that you are eligible to do so and eligible to claim any prize you may win. </li>
                        <li>
                            A maximum of one entry per individual/ band (hereinafter referred to as participant) is permitted
                        </li>
                        <li>
                            The prize draw is free to enter.
                        </li>
                        <li>
                            The Competition is open to those who register themselves through
                            <Link href="/campaign/brand-tune" className="text_blue" > brand tune contest</Link>  on or before 25th day of 05, 2022. Registrations will be open to the participants from 14/05/2022 to 25/05/2022 till 11:00 PM IST. Entries after the aforementioned stipulated time and date will not be included will be automatically rejected.
                        </li>
                        <li>
                            Redcliffe will not accept any entries where the contact details provided by the participants are found to be incomplete or inaccurate, and will in no situation be held responsible if registration of such participant is rejected for the same.
                        </li>
                        <li>
                            The prize will be ₹50,000/- (Rupees Fifty Thousand Only) cash prize. The payment is subject to deduction of TDS as applicable and along with any other deductions as per law.
                        </li>
                        <li> The winner will be drawn at random/ after evaluation and finalisation of the winning participant.</li>
                        <li>
                            The prize is non-exchangeable, non-transferable and no alternatives in any kind whatsoever will be offered.
                        </li>
                        <li>
                            Redcliffe reserve the right to substitute prizes with another prize of equal or higher value if circumstances beyond our control make it necessary to do so.
                        </li>
                        <li>The decision of Redcliffe regarding any aspect of the prize draw is final and binding and no correspondence will be entered into about it. Winner announcement </li>
                        <li>
                            The winner will be notified after 31st May ,2022 via the email provided during registration
                        </li>
                        <li>
                            Redcliffe will attempt to contact the winner by email up to two times.
                        </li>
                        <li>
                            If the winner does not respond to the emails notifying them of their win within 14 days of the second email, they will lose their right to the prize, and Redcliffe reserves the right to choose and notify a new winner.
                        </li>
                        <li>
                            Please allow 14 days for delivery of the prize or alternative collection or delivery arrangements may be made through mutual agreement.
                        </li>
                        <li>
                            The Participant consent’s to any personal information the participant provides in entering the prize draw being used by Redcliffe for the purposes of administering the prize draw, and for those purposes as defined within our privacy notice
                        </li>

                        <li>
                            The winner agrees to the release of their first name and place of work to any other prize draw participants if requested via Redcliffe
                        </li>
                        <li>
                            An announcement of the winners first name and place of work will be made on the website/ Social media pages of Redcliffe
                        </li>
                        <li>
                            All personal information shall be used in accordance with Privacy Notice of Redcliffe.
                        </li>
                        <li>Redcliffe does not accept any liability for any damage, loss, injury or disappointment suffered by any entrants as a result of either participating in the prize draw or being selected for a prize, save that Redcliffe does not exclude its liability for death or personal injury as a result of its own negligence</li>
                        <li>Redcliffe does not provide any form of practical or IT support for this prize. On receipt, all responsibilities relating to warranty and the product are that of the prize winner.</li>
                        <li>Redcliffe reserves the right to cancel the prize draw or amend these terms and conditions at any time, without prior notice. </li>
                        <li>The prize draw and these terms and conditions will be governed by laws of the State of India and any dispute will be subject to the exclusive jurisdiction of the courts of Delhi.</li>
                    </ul>

                </div>
            </div>






        </>
    );
};

export default ourlab;