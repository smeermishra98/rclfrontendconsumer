import Image from "next/legacy/image";
import React, { useState } from "react";
import { AiOutlineUp } from "react-icons/ai";
import * as styles from "./faqnew.module.css";

const FAQ = [
  {
    id: 1,
    title: "What does Redcliffe labs do? ",
    desc: "Redcliffe Labs is the fastest-growing network of diagnostic services offering Integrated radiology and pathology services to identify Communicable and Non- Communicable Diseases (NCDs) altering your health conditions. The primary aim of Redcliffe Labs is to make healthcare accessible and affordable for all. Early detection of health issues helps analyze the condition and take the proper measures to prevent and treat specific diseases.",
  },
  {
    id: 2,
    title: "How to book a test online with Redcliffe Labs?",
    desc: (
      <ol style={{ marginLeft: "2.2rem" }}>
        <p style={{ marginLeft: "-1.8rem" }}>
          Being a client-oriented diagnostic center, we have made online health
          packages or test booking fast and easy. Simple steps to book a health
          test or package:
        </p>
        <li>
          {" "}
          Visit -
          <a
            href="https://redcliffelabs.com/"
            target={"_blank"}
            rel="noreferrer"
          >
            {" "}
            www.redcliffelabs.com
          </a>
        </li>
        <li>Search for your desired test or packages on the website/ app</li>
        <li>
          In case you need clarification about the most appropriate preventive
          health checkup, check our recommendation engine at{" "}
          <a
            href="http://redcliffelabs.com/recommendation"
            target={"_blank"}
            rel="noreferrer"
          >
            http://redcliffelabs.com/recommendation
          </a>
        </li>
        <li>Select the package, and click on Book Now</li>
        <li>Submit your details in the “Fill Up Form” section</li>
        <li>Enter (Phone, Name, City, and more, as required)</li>
        <li>Make the payment</li>

        <p style={{ marginLeft: "-1.8rem" }}>
          And it’s done. Yes, it is that easy. So, book a test with us now, and
          be double sure about your health & wellness.
        </p>
      </ol>
    ),
  },
  {
    id: 3,
    title: "Why is Redcliffe Labs the best Pathology Lab than others?",
    desc: (
      <ol style={{ marginLeft: "2.2rem" }}>
        <p style={{ marginLeft: "-1.8rem" }}>
          Despite the competition, Redcliffe Labs is noted as the best pathology
          lab for qualities like
        </p>
        <li>Precision care and personalized attention</li>
        <li>Timely delivery of test reports as per NABL guidelines</li>
        <li>Safe sample collection from the comfort of your home</li>
        <li>
          Promise precise reporting adhering to quality and safety standards
        </li>
        <li>
          Use of certified and standardized lab equipment across our network to
          ensure an optimized test process
        </li>
        <p style={{ marginLeft: "-1.8rem" }}>
          So, what are you waiting for? Book a health test now for precise
          health analysis.
        </p>
      </ol>
    ),
  },

  {
    id: 4,
    title:
      " My doctor has prescribed me some tests. How to share prescription with Redcliffe Labs? ",
    desc: (
      <ol style={{ marginLeft: "2.2rem" }}>
        <p style={{ marginLeft: "-1.8rem" }}>
          Sharing a prescription with Redcliffe Labs is as simple as booking a
          test. Check out the steps here:
        </p>
        <li>Click “Upload Prescription” on top of the website and log in</li>
        <li>Enter your personal details and test details</li>
        <li>
          You will shortly receive a booking confirmation call from our team.
        </li>
        OR{" "}
        <p style={{ marginLeft: "-1.8rem" }}>
          You can also share prescriptions via WhatsApp. Our team will be in
          touch shortly.
        </p>
      </ol>
    ),
  },
  {
    id: 5,
    title: "How to cancel the test booking?",
    desc: (
      <ol style={{ marginLeft: "2.2rem" }}>
        <p style={{ marginLeft: "-1.8rem" }}>
          {" "}
          Booked a wrong test or want to reschedule the current booking? Want to
          cancel the test? Don’t worry; we’ve got you. Find the steps here:
        </p>
        <li>Log into your Redcliffe Labs online account.</li>
        <li>You will see all the patient information on the page.</li>
        <li>Click on cancel the booking, and it’s done.</li>
        <li>Cancel, book, and reschedule your booking.</li>
        <p>OR</p>
        <p style={{ marginLeft: "-1.8rem" }}>
          {" "}
          You can also directly visit our help center to cancel the booking.
        </p>
      </ol>
    ),
  },
  {
    id: 6,
    title: "How to check my test booking status?",
    desc: (
      <ol style={{ marginLeft: "2.2rem" }}>
        <li>
          Visit -{" "}
          <a
            href="https://redcliffelabs.com/"
            target={"_blank"}
            rel="noreferrer"
          >
            {" "}
            www.redcliffelabs.com
          </a>{" "}
        </li>

        <li>Simply log in with your registered mobile number.</li>
        <li>Go to the “My Profile” section to check the booking status</li>
      </ol>
    ),
  },

  {
    id: 7,
    title: "How will I get reports?",
    desc: (
      <ol style={{ marginLeft: "2.2rem" }}>
        <p style={{ marginLeft: "-1.8rem" }}>
          We work for your convenience and make reports available online via
          your registered email id or WhatsApp number. If you wish to download
          the reports through the website, follow the below-mentioned steps:
        </p>
        <li>
          Log in to
          <a
            href="https://redcliffelabs.com/"
            target={"_blank"}
            rel="noreferrer"
          >
            {" "}
            www.redcliffelabs.com
          </a>{" "}
          through your registered mobile number
        </li>
        <li>Click on your profile</li>
        <li>Now go to ‘My Orders</li>
        <li>Click on ‘Completed’ and Then ‘View Details.’</li>
        <li>Here, You Will Get an Option to Download the Reports.</li>
      </ol>
    ),
  },
  {
    id: 8,
    title: "How Can I Download an Invoice For a Test From Redcliffe Labs?",
    desc: (
      <>
        <p>
          To download an invoice for a test from Redcliffe Labs, log in to
          <a
            href="https://redcliffelabs.com/"
            target={"_blank"}
            rel="noreferrer"
          >
            www.redcliffelabs.com
          </a>{" "}
          and follow the simple sequential steps as detailed below.
        </p>
        <p style={{ marginTop: 10 }}>
          {" "}
          Profile {" >"} My order{" >"} Completed {" >"} View details {" >"}{" "}
          Download Invoice.
        </p>
      </>
    ),
  },
  {
    id: 9,
    title: "How can I make an online payment for the booking?",
    desc: "We at Redcliffe Labs support all the reliable online payment options to ensure customer convenience. You can pay via internet banking, debit/credit card, UPI (including PayTm, GPay. and Phonepe), and wallets too.",
  },
];

const FAQNew = (props) => {
  const [expand, setExpand] = useState("");
  return (
    <section className="hpContainer" id="faq">
      <div className={styles.headingContainer}>
        <h2 className="hpHeading">FAQs</h2>
      </div>
      <div className={styles.faqContainer}>
        {!props?.custom
          ? FAQ.map((val) => {
              return (
                <div key={val.id}>
                  {" "}
                  <div
                    onClick={() => {
                      if (expand == val.id) {
                        setExpand("");
                      } else {
                        setExpand(val.id);
                      }
                    }}
                    className={
                      expand == val.id
                        ? `${styles.faqExpand} ${styles.faq}`
                        : styles.faq
                    }
                  >
                    <div className={styles.faq_question}>{val.title}</div>{" "}
                    <span>
                      <Image
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/30ed01c1-6afb-4f0f-b09d-01536138a6df.svg"
                        width={30}
                        height={30}
                        alt="Icon"
                        style={
                          expand == val.id
                            ? {
                                transform: "rotateZ(-180deg)",
                                transition: "all 0.4s ease",
                              }
                            : {
                                transform: "rotateZ(0deg)",
                                transition: "all 0.4s ease",
                              }
                        }
                      />
                    </span>
                  </div>
                  {expand == val.id ? (
                    <div className={styles.answer}>{val.desc}</div>
                  ) : null}
                </div>
              );
            })
          : props?.data?.map((val) => {
              return (
                <div key={val.id}>
                  {" "}
                  <div
                    onClick={() => {
                      if (expand == val.id) {
                        setExpand("");
                      } else {
                        setExpand(val.id);
                      }
                    }}
                    className={
                      expand == val.id
                        ? `${styles.faqExpand} ${styles.faq}`
                        : styles.faq
                    }
                  >
                    {val.title}{" "}
                    {expand == val.id ? (
                      <span>
                        <AiOutlineUp />
                      </span>
                    ) : (
                      <span>
                        <Image
                          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/30ed01c1-6afb-4f0f-b09d-01536138a6df.svg"
                          width={30}
                          height={30}
                          alt="Iconb"
                        />
                      </span>
                    )}{" "}
                  </div>
                  {expand == val.id ? (
                    <div className={styles.answer}>{val.desc}</div>
                  ) : null}
                </div>
              );
            })}
      </div>
    </section>
  );
};
export default FAQNew;
