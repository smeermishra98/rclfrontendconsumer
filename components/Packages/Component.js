import React, { useState, useEffect,useRef  } from "react";
import styles from "./index.module.css";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { setCity } from "../../src/slice/citySlice";
// import Faq from "./Faq/Faq";
import { useRouter } from "next/router";
import AccordionPDP from "../ProductDetails/AccordionPDP/AccordionPDP";
import Faq from "../ProductDetails/AccordionPDP/Faq/Faq";

export const Heading = ({ citySelected, title }) => {
  return (
    <h2 className={styles.heading}>{`${title} ${
      citySelected ? citySelected.replaceAll("-", " ") : ""
    }`}</h2>
  );
};
function ContentLight({ citySelected, cmsdata }) {
  const router = useRouter();
  const [faq, setFaq] = useState([]);
  let smallCaseCity = citySelected.toLowerCase().replaceAll("_", "-");

  const data = [
    {
      id: 1,
      question: "Which lab is best for a blood test?",
      answer: `Redcliffe Labs is one of the most trusted labs for a series of blood tests in ${citySelected}. We offer many tests under a roof at competitive rates so everyone can get quality diagnostics within their budget.`,
    },
    {
      id: 2,
      question: "What are the common lab tests?",
      answer: `Some common lab tests include CBC, Urine Routine & Microscopy, KFT, LFT, Blood Sugar Fasting, Lipid Profile, and Thyroid.`,
    },
    {
      id: 3,
      question: `Why choose Redcliffe Labs for lab tests in ${citySelected}?`,
      answer: `Besides being packed with advanced diagnostic resources, a team of skilled researchers, and phlebotomists, we offer home sample collection services and more assistance that stand us ahead of others for providing the best lab tests in ${citySelected}. `,
    },
    {
      id: 4,
      question: `Can I book Lab Test at home in ${citySelected}?`,
      answer: `Yes, with Redcliffe Labs, you can book a laboratory test in ${citySelected} to help you get tested comfortably from the comfort of your home.`,
    },
  ];

  useEffect(() => {
    try {
      if (cmsdata?.faq) {
        setFaq(cmsdata?.faq);
      } else if (data) {
        setFaq(data);
      } else {
        setFaq([]);
      }
    } catch (e) {
      setFaq([]);
    }
  }, [cmsdata?.faq]);

  return router?.asPath?.includes("tests") ? (
    <>
      <div className={styles.component}>
        <div className="main-container">
          {cmsdata?.seo_content1 ? (
            <div
              className={styles.normal_text}
              dangerouslySetInnerHTML={{
                __html: cmsdata?.seo_content1,
              }}
            />
          ) : (
            <div>
              <Heading
                className={styles.heading}
                citySelected={citySelected.replaceAll("_", " ")}
                title="Lab Test In "
              />

              <p className={styles.normal_text}>
                Lab Tests or Diagnostic Tests provide sufficient data that your
                doctor may need to get an insight into your health and provide a
                custom care plan to manage it better. It checks what’s going on
                within your body, detects if anything is wrong, identifies early
                signs, and helps one take preventive measures based on the same.
              </p>

              <Heading
                className={styles.heading}
                citySelected={""}
                title=" Lab Tests – What They Are? "
              />
              <p className={styles.normal_text}>
                Any medical procedure involving testing of blood, urine, or
                sample of other substances from the body is considered a lab
                test. In this procedure, physicians may analyze your blood or
                urine sample to check whether it falls within the normal range
                if any abnormalities are present, and what the cause is. The
                information or data that comes through the test might not be
                helpful for all, but crucial for doctors. It helps them get
                insightful information about where your health stands and what
                can be done to improve it. You can book a{" "}
                <strong>
                  {" "}
                  Lab Test in {citySelected.replaceAll("_", " ")}{" "}
                </strong>{" "}
                with Redcliffe Labs at reasonable prices.
              </p>

              <Heading
                className={styles.heading}
                title={"Your Doctor May Suggest A Lab Test or Blood Test To: -"}
              />
              <ul>
                <li className={styles.normal_text}>
                  Detect how well your organs (Kidney, Liver, Heart, or Thyroid)
                  are working.
                </li>
                <li className={styles.normal_text}>
                  Diagnose Chronic Diseases like Cancer, Heart Disease,
                  Diabetes, Thyroid Disorder, Hypertension, etc., even before
                  the symptoms appear.
                </li>
                <li className={styles.normal_text}>
                  Determine whether your ongoing treatment for any underlying
                  condition works as expected or if there is any scope for
                  alteration.
                </li>
              </ul>
              <p className={styles.normal_text}>
                Besides using for underlying health conditions, Lab Tests also
                hold the utmost significance for a Preventive Health Checkup. At
                Redcliffe Labs, we understand that a Lab Test can be a
                game-changer. Hence, being a trustworthy lab in{" "}
                {citySelected.replaceAll("_", " ")}, we are the one you can rely
                on for a high-quality diagnostic experience. We host a
                comprehensive range of preventive to prescription-based blood
                tests to help you assess your health and support treatment
                decisions. We aim to make your diagnostic experience as
                hassle-free as possible and are considered the best platform
                where your search for the best Lab Test Near you will meet. With
                a network of pathology labs spread across the country, we ensure
                precise testing with home sample collection convenience and
                smart test reports online to minimize your trips to the labs.
                For the nearest lab test, schedule your appointment with us
                today.
              </p>

              <Heading className={styles.heading} title="Why A Blood Test?" />
              <p className={styles.normal_text}>
                Before understanding the significance of a blood test, knowing
                what exactly it is, is equally essential. It is an analysis of
                the substance present in your blood, which measures and examines
                cells, proteins, or other substances that may be found in your
                blood. Blood Tests serve not just one or two but many purposes.
              </p>

              <p className={styles.normal_text}>
                <strong>Blood Tests Can Serve The Following Purposes:</strong>
              </p>
              <ul>
                <li className={styles.normal_text}>
                  Determine your general health status.
                </li>
                <li className={styles.normal_text}>
                  Help to find any infection or abnormalities are there.
                </li>
                <li className={styles.normal_text}>
                  Check whether your organs are just functioning fine or not.
                </li>
                <li className={styles.normal_text}>
                  Screen your risks for developing genetic diseases or
                  disorders.
                </li>
                <li className={styles.normal_text}>
                  Assess blood clotting factor.
                </li>
                <li className={styles.normal_text}>
                  Diagnose potential health diseases early.
                </li>
                <li className={styles.normal_text}>
                  Help find your risk of being affected by a specific condition.
                </li>
                <li className={styles.normal_text}>
                  Find variations in the hemoglobin such as hemoglobin S, C & E.
                </li>
                <li className={styles.normal_text}>
                  Track the progress of the disease.
                </li>
                <li className={styles.normal_text}>
                  Monitor the efficacy of the treatment.
                </li>
              </ul>

              <p className={styles.normal_text}>
                Since its significance in assessing overall health is
                incomparable, it is vital to get it done under strict
                supervision to ensure that testing is precise and reports are
                accurate. If you are searching for a budget-friendly Laboratory
                Near You, Redcliffe Labs is where you should be at.
              </p>

              <Heading
                className={styles.heading}
                title={"Diagnostic Tests Are Essential For: "}
              />

              <p className={styles.normal_text}>
                Diagnostic testing or blood tests are patient-centric tests that
                help doctors gather clinical reasoning to determine a patient’s
                health condition. Thanks to the advancement in technology, a
                diagnostic test or blood test is crucial for:
              </p>

              <ul>
                <li className={styles.normal_text}>
                  <strong>Diagnosis: </strong>
                  Besides diagnosing a health condition, blood tests help find
                  the severity, stage, and nature of the disease for preventive
                  measures and timely treatment. Diagnostic Tests or Blood Tests
                  help doctors understand the aforementioned aspects while
                  monitoring the effects of the prescribed therapy on your body.
                </li>
                <li className={styles.normal_text}>
                  <strong>Monitoring: </strong>A blood test also helps the
                  doctor check whether any underlying condition like diabetes,
                  hypertension, cholesterol, or more is in control. The
                  diagnosis helps monitor the disease that cannot be cured but
                  can be controlled and managed better. It aids doctors in
                  suggesting appropriate methods or medicines and prevents the
                  worsening of the condition.
                </li>
                <li className={styles.normal_text}>
                  <strong>Screening: </strong>A blood test helps study or screen
                  your body for a specific illness with no or few symptoms. It
                  allows healthcare professionals to track if any genetic or
                  other health condition has begun to develop or confirm the
                  disease.
                </li>
                <li className={styles.normal_text}>
                  <strong>Prognosis: </strong>Other than screening, diagnosing,
                  and monitoring, diagnostic tests critically assess the
                  probability of an individual developing a specific medical
                  condition. It helps doctors warn individuals to take
                  precautions and be attentive to the signs & symptoms.
                </li>
              </ul>

              <p className={styles.normal_text}>
                One needs to understand that diagnostic tests cannot treat or
                cure a disorder, but helps determine your risk and help you get
                the appropriate treatment. Being your trusted diagnostic
                partner, Redcliffe Labs provide multiple{" "}
                <strong>
                  {" "}
                  diagnostic tests in{" "}
                  {citySelected.replaceAll("_", " ").toLowerCase()}{" "}
                </strong>
                , including Full Body Checkup, Blood Sugar Test, Lipid Profile
                Test, Anemia Test, and more.
              </p>

              <Heading
                className={styles.heading}
                title="Some Common Blood Tests Are: "
              />
              <ul>
                <li className={styles.normal_text}>
                  Complete Blood Count Test{" "}
                  <Link
                    className={styles.li_link}
                    href={`/${smallCaseCity}/tests/cbc-test`}
                  >
                    (CBC Test)
                  </Link>
                </li>
                <li className={styles.normal_text}>
                  <Link
                    className={styles.li_link}
                    href={`/${smallCaseCity}/tests/lipid-profile-test`}
                  >
                    Lipid Blood Test
                  </Link>
                </li>
                <li className={styles.normal_text}>
                  <Link
                    className={styles.li_link}
                    href={`/${smallCaseCity}/tests/thyroid-test`}
                  >
                    Thyroid Test
                  </Link>
                </li>
                <li className={styles.normal_text}>C-reactive protein test</li>
                <li className={styles.normal_text}>
                  <Link
                    className={styles.li_link}
                    href={`/${smallCaseCity}/tests/hba1c-test`}
                  >
                    HbA1C Test
                  </Link>
                </li>
                <li className={styles.normal_text}>
                  <Link
                    className={styles.li_link}
                    href={`/${smallCaseCity}/tests/liver-function-test-lft`}
                  >
                    Liver Function Test
                  </Link>
                </li>
                <li className={styles.normal_text}>
                  <Link
                    className={styles.li_link}
                    href={`/${smallCaseCity}/tests/kidney-function-test-kft`}
                  >
                    Kidney Function Test
                  </Link>
                </li>
              </ul>

              <h3 className={styles.heading}>
                Tips To Be Prepared For The Lab Test:
              </h3>

              <p className={styles.normal_text}>
                Whether you are booking the <strong> Lab Test at home </strong>{" "}
                or visiting the nearest laboratory, there are some prerequisites
                that one should follow to avoid discrepancies in the test
                results. Some things to keep in mind are:
              </p>

              <ul>
                <li className={styles.normal_text}>
                  Discuss your existing medical history, test reports, or
                  medication that you are on with your healthcare professional
                  before the test and follow their guidelines.
                </li>
                <li className={styles.normal_text}>
                  Share your fears of needles or any allergies with the
                  phlebotomists so they can guide you better.
                </li>
                <li className={styles.normal_text}>
                  Some blood test requires no fasting, yet some do. Therefore,
                  discuss it with your healthcare professional and follow their
                  guidelines.
                </li>
                <li className={styles.normal_text}>
                  Take your sleep properly before the blood collection to keep
                  your pulse and other parameters in check.
                </li>
                <li className={styles.normal_text}>
                  Stay calm, and don’t get nervous. It can otherwise influence
                  your test results. If you have any doubts, discuss them with
                  your doctor to avoid nervousness.
                </li>
              </ul>
              <p className={styles.normal_text}>
                All in all, following instructions provided by your healthcare
                professional is paramount to avoid discrepancies in the test
                results. So, keep these things in mind and book a{" "}
                <strong>
                  Lab Test at home in {citySelected.replaceAll("_", " ")}
                </strong>{" "}
                now.
              </p>

              <h3 className={styles.heading}>
                Consider The Following Things To Choose The Best Lab For
                Diagnostic Tests In {citySelected.replaceAll("_", " ")}:
              </h3>

              <ul>
                <li className={styles.normal_text}>
                  The most vital factor is accreditation, which you should
                  consider before scheduling your appointment. Ensure that the
                  lab you are booking your test with is well-accredited and
                  follows NABL & ISO guidelines.
                </li>
                <li className={styles.normal_text}>
                  Before you choose any <strong> laboratory near you</strong>,
                  check if they provide additional benefits like home sample
                  collection, timely test reports, and more.
                </li>
                <li className={styles.normal_text}>
                  Moreover, the technology used for the testing is another
                  factor to consider, as it can minimize the chances of errors
                  and provide accurate reports.
                </li>
                <li className={styles.normal_text}>
                  The price of the test is another crucial factor that cannot be
                  missed while considering a lab for a blood test. Make sure the
                  one you have finalized has a reasonable cost.
                </li>
              </ul>

              <p className={styles.normal_text}>
                At Redcliffe Labs, we promise all the qualities, comprehensive
                services, and affordable costs under one roof. So, with no
                further delays, book your{" "}
                <strong>
                  {" "}
                  Blood Test in {citySelected.replaceAll("_", " ")}{" "}
                </strong>
                with Redcliffe Labs today.
              </p>
              <p className={styles.normal_text}>
                Whether you are looking for a <strong>lab test near you</strong>{" "}
                for blood tests or other laboratory tests in
                {citySelected.replaceAll("_", "-")}, we are the reliable
                pathology lab for you to be. The accuracy of a lab test is vital
                to ensure that an individual can receive prompt treatment and
                take preventive measures while there is still time. For reliable
                reports, choose a reliable diagnostic service provider near you.
              </p>

              <h3 className={styles.heading}>
                Book Your Lab Test In {citySelected.replaceAll("_", " ")} With
                Redcliffe Labs Today!
              </h3>

              <p className={styles.normal_text}>
                Diagnosis is a game-changer in health. It helps detect the
                potential threats that could harm your health and make wise
                decisions accordingly. Therefore, there should not be any delay
                in it. Whether you want to book a prescription-based test or a
                preventive diagnostic test, we offer a Lab Test in{" "}
                {citySelected.replaceAll("_", " ")} at competitive market rates.
                So, book a lab test now!
              </p>
            </div>
          )}

          {/* <Faq
          citySelected={citySelected?.replaceAll("_", " ")}
          cmsdata={cmsdata}
        /> */}
        </div>
      </div>
      <div className={styles.component_faq}>
        <AccordionPDP title={"Frequently Asked Questions"} subtitle={""}>
          {faq?.length > 0 &&
            faq?.map((data, index) => {
              return <Faq accordionData={data} key={index} />;
            })}
        </AccordionPDP>
      </div>
    </>
  ) : (
    <>
      <div className={styles.component_container}>
        <div className="main-container">
          {cmsdata?.seo_content1 ? (
            <div
              className="readMoreDiv normal_text my-1"
              dangerouslySetInnerHTML={{
                __html: cmsdata?.seo_content1,
              }}
            />
          ) : (
            <div className={styles.content}>
              <Heading
                className={styles.heading}
                citySelected={citySelected}
                title="Health Packages in "
              />
              <p className={styles.normal_text}>
                Redcliffe Labs is one of the best healthcare service providers
                offering customized full-body health checkups with accurate
                results.{" "}
                <b>Our Health Packages in {citySelected.replace("-", " ")}</b>{" "}
                are a combination of cholesterol tests, lipid profile tests,
                complete hemogram tests, kidney function tests, liver function
                tests, and all other necessary tests helpful for your full-body
                analysis.
              </p>
              <p className={styles.normal_text}>
                Despite offering high-quality services at state-of-the-art labs,
                all our packages are available at discounted prices. It’s
                possible to book all our services online, and our phlebo will
                reach your home at your preferred time. Book your customized
                health packages and get a consultation from the top doctors in{" "}
                {citySelected} as per your reports.{" "}
              </p>
            </div>
          )}
        </div>
      </div>
      <div className={styles.component_faq}>
        <AccordionPDP title={"Frequently Asked Questions"} subtitle={""}>
          {faq?.length > 0 &&
            faq?.map((data, index) => {
              return <Faq accordionData={data} key={index} />;
            })}
        </AccordionPDP>
      </div>
    </>
  );
}

export const PresenceDiv = ({ cityArray }) => {
  const [viewMore, setViewMore] = useState(false);
  const [seeMore, setSeeMore] = useState(false);
  const dispatch = useDispatch();
  const listRef = useRef(null); 

  const handleClick = () =>{
    setViewMore(!viewMore)
    if (!viewMore) {
      listRef?.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    } else {
      document.getElementById("seeless")?.scrollIntoView()
    }
  }

  return (
    <div
      className={
        !viewMore
          ? `${styles.presence} ${styles.heightFixed}`
          : `${styles.presence}`
      }
    >
      <div id="seeless" className={styles.presenceChild}>
        <div>
          <Heading className={styles.heading} title="Our Presence" />
        </div>

        <div
          className={
            !viewMore
              ? `${styles.listCity} `
              : `${styles.listCity} ${styles.expand}`
          }
          style={{ display: "flex", flexWrap: "wrap" }}
        >
          {cityArray?.map((val, index) => {
            return (
              <li>
                <span
                  onClick={() => {
                    dispatch(setCity(val));
                  }}
                  style={{ textTransform: "capitalize" }}
                >
                  {val.replace("_", " ")}
                </span>
              </li>
            );
          })}
        </div>

        <div className={styles.btnView}>
          <div
            onClick={handleClick}
            to="seeless"
            // className={styles.btnView}
            smooth={true}
            duration={0}
            style={{ color: "#0E3F6C" }}
          >
            {!viewMore ? "View More" : "View Less"}
          </div>
        </div>

      </div>
    </div>
  );
};

export const BreadCrums = ({ linkRoute }) => {
  return (
    <div className="d_flex">
      <span>home /</span>
    </div>
  );
};
export default ContentLight;
