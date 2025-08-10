import React, { useState } from "react";
import { useRouter } from "next/router";
import styles from "./faq.module.css";
import Header from "../../components/Header";
import Link from "next/link";

import Footer from "../../components/Footer/index";
import Head from "next/head";

const faq_script = `{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
  {
    "@type": "Question",
    "name": "1. What does Redcliffe labs do? ",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Redcliffe Labs is a specialized clinical laboratory where tests are carried out on medical samples to get information about a patient's health for providing precise diagnosis, treatment, and prevention of certain diseases. It is where lab tests are conducted on clinical specimens (also known as a patient sample), such as blood or urine, and the results are analyzed."
    }
  },
  {
    "@type": "Question",
    "name": "2. What is procedure to book test on Redcliffe labs?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Redcliffe Labs is a specialized clinical laboratory where tests are carried out on medical samples to get information about a patient's health for providing precise diagnosis, treatment, and prevention of certain diseases. It is where lab tests are conducted on clinical specimens (also known as a patient sample), such as blood or urine, and the results are analyzed."
    }
  },
  {
    "@type": "Question",
    "name": "3. What Makes Redcliffe Labs a Better Pathology Lab than others?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "For us, precision care, safe sample collection, timely delivery of reports, and precise reporting of patient results while adhering to health and safety precautions are the cornerstone of our success."
    }
  },
  {
    "@type": "Question",
    "name": "4. How much does a full body checkup cost?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text":  "The basic cost of a full body checkup at Redcliffe Labs starts at ₹699 including the following tests:Complete Hemogram, Thyroid Tests, Urine Routine & Microscopy, Liver Function Tests , Kidney Function Tests, Lipid Profile Tests ,Apart from this, other health checkups are offered at Redcliffe Labs that include tests to check for other organs and diseases. Depending upon the severity of the patient's medical conditions, a full body checkup may cost up to ₹4999"
    }
  },
  {
    "@type": "Question",
    "name": "5. Why opt for a full-body test from Redcliffe Labs?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": " Getting a whole-body checkup from Redcliffe Labs includes health checkups that include tests for diabetes, thyroid, cholesterol, blood pressure, and other medical conditions to prevent future health issues." 
    }
  },
  {
    "@type": "Question",
    "name": "6. My doctor has prescribed me some tests. How to share prescription with Redcliffe Labs? ",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Click ‘Upload Prescription’ on the top of the website and login. Enter the patient details and test details. You will get a booking confirmation call from our team, OR You can upload your prescription on whatsapp and our team will give you a call shortly."
    }
  },
  {
    "@type": "Question",
    "name": "7. I want to cancel booking. Please let me know the process",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Log into your Redcliffe Labs’ app online account to access the patient informationThrough this, you can easily cancel, book and reschedule your booking, OR You can cancel your booking by visiting our help centre."
    }
  },
  {
    "@type": "Question",
    "name": "8. What are the tests provided by Redcliffe Labs?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "You can find a list of different parameters included in each package when you open the particular package. We have curated different packages based on your unique medical conditions and requirements. To choose your tests, visit www.redcliffelabs.com. Click on ‘Health Packages’ and select your package according to your health requirements."
    }
   },
  {
    "@type": "Question",
    "name": " Do I need to fast before test?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "It would be beneficial for you to talk to your healthcare provider before taking any lab test. There are tests that don't require fasting or other special preparations. For other tests, you may need to avoid some foods or medicines."
    }
  },
  {
    "@type": "Question",
    "name": " How can I make payment for the booking?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Redcliffe Labs has different payment options available. You can easily pay through online banking, debit card, credit card, UPI, wallets and cash"
    }
  },
  {
    "@type": "Question",
    "name": "How will I get reports?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Log on to www.redcliffelabs.com and you will see a square shaped box titled ‘View All Your Test Reports."
    }
  },
  {
    "@type": "Question",
    "name": "How to check the booking status?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Visit our website www.redcliffelabs.com. Log In to your profile using registered mobile number. Check booking status under ‘My Profile’ section"
    }
  }]
}`;

const FAQ = [
  {
    id: 1,
    title: "What does Redcliffe labs do?",
    desc: "Redcliffe Labs is the fastest-growing network of diagnostic services offering Integrated radiology and pathology services to identify Communicable and Non- Communicable Diseases (NCDs) altering your health conditions. The primary aim of Redcliffe Labs is to make healthcare accessible and affordable for all. Early detection of health issues helps analyze the condition and take the proper measures to prevent and treat specific diseases.",
  },
  {
    id: 2,
    title: "  Why is Redcliffe Labs the best Pathology Lab than others?",
    desc: (
      <>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li>
            Despite the competition, Redcliffe Labs is noted as the best pathology lab for qualities like{" "}
          </li>
          <li>Precision care and personalized attention</li>
          <li>Timely delivery of test reports as per NABL guidelines</li>
          <li>Safe sample collection from the comfort of your home</li>
          <li>Promise precise reporting adhering to quality and safety standards</li>
          <li>Use of certified  and standardized lab equipment across our network to ensure an optimized test process</li>
        </ul>
        <p>
          So, what are you waiting for? Book a health test now for precise health analysis.
        </p>
      </>
    ),
  },
  {
    id: 3,
    title: "  How Does my Prescription get Validated?",
    desc: " We at Redcliffe Labs take all the measures to ensure our customers' good health & wellness, so we validate each & every prescription shared with us. The first step to validate the prescription is to check if it is prescribed by a reliable medical practitioner, then we check the date & patient details. We will proceed further with test bookings if all the details are acceptable.",
  },
  {
    id: 4,
    title:
      " My doctor has prescribed me some tests. How to share prescriptions with Redcliffe Labs? ",
    desc: (
      <>
        <p>Sharing a prescription with Redcliffe Labs is as simple as booking a test. Check out the steps here:</p>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li>Click "Upload Prescription" on the top of the website and login</li>
          <li>Enter your personal details and test details</li>
          <li>You will shortly receive a booking confirmation call from our team.</li>
        </ul>
        OR{" "}
        <p>
          You can also share prescriptions via WhatsApp. Our team will be in touch shortly.
        </p>
      </>
    ),
  },
  {
    id: 5,
    title: " How Much Does a Full Body Checkup Cost at Redcliffe Labs?",
    desc: " You can get a full-body checkup at Redcliffe labs starting at an affordable price of INR 399.",
  },
  {
    id: 6,
    title:
      " Why Opt For a Full-Body Test at Redcliffe labs? ",
    desc: "You shall choose Redcliffe Labs for a full-body checkup to get accurate and reliable test reports as per NABL & ISO guidelines.",
  },
  {
    id: 7,
    title: "What is The Procedure for Booking a Test with Redcliffe Labs?",
    desc: (
      <>
        <p>Being a client-oriented diagnostic center, we have made online health packages or test booking fast and easy. Simple steps to book a health test or package:</p>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li >Visit - <u style={{ color: "blue" }}>
            <Link href='/'><a rel="">www.redcliffelabs.com</a></Link>
          </u></li>
          <li >Search for your desired test or packages on the website/ app</li>
          <li >In case you need clarification about the most appropriate preventive health checkup, check our recommendation engine at <u style={{ color: "blue" }}>
            <Link href='/recommendation'><a rel="recommendation">http://redcliffelabs.com/recommendation</a></Link>
          </u>.</li>
          <li >Select the package, and click on Book Now</li>
          <li >Submit your details in the “Fill Up Form” section</li>
          <li >Enter (Phone, Name, City, and more, as required)</li>
          <li >Make the payment</li>
        </ul>
        <p>And it’s done. Yes, it is that easy. So, book a test with us now, and be double sure about your health & wellness.</p>
      </>
    ),
  },
  {
    id: 8,
    title: "  What are The Tests Provided by Redcliffe Labs?",
    desc: "With Redcliffe Labs, you can avail of all the blood tests and pathology services from the comfort of your home to ensure that all your body vitals function properly. ",
  },
  {
    id: 9,
    title: " Do I Need to Fast Before The Test?",
    desc: "Not all blood tests require fasting. If you need fasting before any tests, it will be mentioned beforehand in the instructions for test preparation. ",
  },
  {
    id: 10,
    title: " How Can I Make Payment for The Booking?",
    desc: "We at Redcliffe Labs support all the reliable online payment options to ensure customer convenience. You can pay via internet banking, debit/credit card, UPI (including PayTm, GPay. and Phonepe), and wallets too.",
  },
  {
    id: 11,
    title: "How to Check the Booking Status?",
    desc: (
      <>
        <p>Once you confirm the booking with Redcliffe labs, you can check the booking status in a few easy steps:</p>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li>Visit - <u style={{ color: "blue" }}><Link href='/'><a rel="redcliffelabs">www.redcliffelabs.com</a></Link></u></li>
          <li>Simply log in with your registered mobile number.</li>
          <li>Go to the “My Profile” section to check the booking status</li>
          <li>Click ‘My Orders’</li>
          <li>You can get the booking status in front of the order id.</li>
          <li>Also, you will receive the latest updates about your booking status through Whatsapp and Texts on your registered number</li>
        </ul>
      </>

    )
  },
  {
    id: 12,
    title: " What’s the Process for Canceling the Booking?",
    desc: (
      <>
        <p> Booked the wrong test or want to reschedule the current booking? Want to cancel the test? Don’t worry we’ve got you. Find the steps here:</p>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li >Log into your Redcliffe Labs online account.</li>
          <li >You will see all the patient information on the page.</li>
          <li >Click on Profile <b>&gt;</b> My orders <b>&gt;</b> Completed <b>&gt;</b> View details <b>&gt;</b> Cancel</li>
          <li >Click on cancel the booking, and it’s done.</li>
          <li >From herein, it’s possible to cancel, book, and reschedule your booking.</li>
        </ul>
        OR{" "}
        <p>You can also directly visit our help center to cancel the booking.</p>
      </>
    )
  },
  {
    id: 13,
    title: "How Will I Get Reports?",
    desc: (
      <>
        <p>We work for your convenience and make reports available online via your registered email id or WhatsApp number. If you wish to download the reports through the website, follow the below-mentioned steps:</p>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li >Log in to <u style={{ color: "blue" }}>
            <Link href="/"><a rel="redcliffelabs">www.redcliffelabs.com</a></Link>
          </u> through your registered mobile numbe</li>
          <li >Click on your profile</li>
          <li >Now go to ‘My Orders</li>
          <li >Click on ‘Completed’ and Then ‘View Details.’ </li>
          <li >Here, You Will Get an Option to Download the Reports.</li>
        </ul>
      </>
    )

  },
  {
    id: 14,
    title: " How to Book a Report Consultation?",
    desc: (
      <>
        <p>For booking a report consultation, after the completion of the test at Redcliffe Labs, follow the below-mentioned steps.</p>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li >Once your test report is ready, you will get a link on your email report & registered no. Via SMS.</li>
          <li >Here, you can click on the link to book an appointment with the doctor.</li>
          <li >This link is valid for 72 hours.</li>
          <li >If you opt for a report consultation, you will receive a call back within 48 hours.</li>
        </ul>
        <p>Here's a quick video guide for you <u style={{ color: "blue" }}>
          <Link href="https://youtu.be/ADrvOa3FjZw"><a rel="DoctorConsultation">https://youtu.be/ADrvOa3FjZw</a></Link>
        </u></p>
      </>
    )
  },
  {
    id: 15,
    title: " How Can I Download My Invoice?",
    desc: (
      <>
        <p>To download an invoice for a test from Redcliffe Labs, log in to <u style={{ color: "blue" }}>
          <Link href="/"><a rel="redcliffelabs">www.redcliffelabs.com</a></Link>
        </u> and follow the simple sequential steps as detailed below.</p>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li >Profile <b> &gt; </b> My orders <b> &gt; </b> Completed <b> &gt; </b>View details <b> &gt; </b>Download Invoice.</li>
          <p>For further reference, please check out a short video <u style={{ color: "blue" }}>
            <Link href="https://youtu.be/hQ020VJecd4"><a rel="invoice">Hhttps://youtu.be/hQ020VJecd4</a></Link>
          </u></p>
        </ul>
      </>
    )
  },
  {
    id: 16,
    title: " How Is It Possible to Avail Discounts on Test Bookings?",
    desc: "For all Redcliffe users, discounts are automatically applied to the cart."
  },
  {
    id: 17,
    title: " How Can I Check Redcash?",
    desc: (
      <>
        <p>To check the Redcash Balance:</p>
        <ul style={{ marginLeft: "2.2rem" }}>
          <li >Log in to www.redcliffelabs.com through your registered mobile number</li>
          <li >Click on My Profile <b>&gt;</b> My Redcash.</li>
        </ul>
        <p>Here, you can see the credited and unused Redcash Balance.</p>
      </>
    )
  },
  {
    id: 18,
    title: "How Can I Use the Redcash Balance?",
    desc: "Once you add a health test to your cart, you can see the available Redcash and also an option to use the same to get a discounted bill. "
  }

];

// External Assests

const Faq = ({ faqData }) => {
  const [selectedQuestion, setSelectedQuestion] = useState()
  const [expand, setexpand] = useState("")
  const [closedQuestion, setClosedQuestion] = useState([]);
  const router = useRouter();

  return (
    <div>
      <Head>
        <title>Frequently Asked Questions- Redcliffe Labs </title>
        <meta
          name="description"
          content="Have a query about our services,  Health Checkups,  sample collection, diagnostics centers, or anything else? then read our FAQs for the solution."
        />
        <link
          rel="canonical"
          href={`https://redcliffelabs.com${router.asPath}`}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: faq_script,
          }}
        ></script>
      </Head>
      <Header />

      {/* Header (Section 1) */}
      <div className={styles.faq_header}>
        <h1 className={styles.faq_headerHeading}>How can we help you?</h1>
      </div>

      {/* Breadcrum */}
      <div className={styles.faq_breadcrumb}>
        <p className={styles.faq_breadcrumbText}>
          <Link href="/">Home</Link> /<span>FAQs</span>
        </p>
      </div>
      <div className={styles.faq_faq44}>
        <h1>FAQ</h1>
      </div>
      <div className={styles.faq_faq44Mobile}>
        <h1>FAQs</h1>
      </div>

      <div className={styles.mainCont} name="faq">
        <div className="container">
          <div className={styles.faqContainer}>
            {FAQ.map((val) => {
              return (
                <div key={val.id}>
                  <div
                    onClick={() => {
                      setSelectedQuestion(val.id);
                      if (closedQuestion.includes(val.id)) {
                        setClosedQuestion(prev => prev.filter(id => id !== val.id))
                      } else {
                        setClosedQuestion(prev => [...prev, val.id])
                      }
                    }}
                    style={{ outline: "none", background: val.id === selectedQuestion ? "#0e3f6c" : "", color: val.id === selectedQuestion ? "#fff" : "" }}
                    className={
                      `${styles.faq}`
                    }
                  >
                    {val.title}

                    {selectedQuestion == val.id ? (
                      <span style={{ transform: closedQuestion.includes(val.id) ? "rotate(180deg)" : "" }}>
                        <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a7c54656-32d4-4295-8a65-0a3888196b36.svg" />


                      </span>
                    ) : (
                      <span>

                        <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/30ed01c1-6afb-4f0f-b09d-01536138a6df.svg" />
                      </span>
                    )}{" "}
                  </div>

                  {
                    !closedQuestion.includes(val.id) && <div className={styles.answer}>{val.desc}
                    </div>
                  }
                </div>
              );
            })}
          </div>

        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Faq;
