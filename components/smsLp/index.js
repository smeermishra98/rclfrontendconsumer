import { FAQ } from '../../jsonData/faq'
import FooterLp from '../FooterLp'
import GoogleReviews from '../GoogleReviews'
import Loadable from "react-loadable";
import Loader from '../../pages/lp/sms/Loader/Loader';
import LpForm from '../Lpcomponent/Lpform';
import { useRouter } from 'next/router';
import { WhychooseUs } from '../Lpcomponent/component';
import { Featuredon } from '../../components/Lpcomponent/component'
import Image from 'next/legacy/image'
import { useState } from 'react';

// const Featured = Loadable({
//     loader: () => import("../lp/Featured/Featured"),
//     loader: () => import('../../pages/lp/Featured'),
//     loading: Loader,
//   })
const FaqAccorComponent = Loadable({
  loader: () => import('../../pages/lp/FaqAccorComponent'),
  // loader: () => import("../FaqAccorComponent"),
  loading: Loader,
})
const stepsData = [
  {
    id: 1,
    img:
      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/245666fd-7e57-4dae-90bb-a8381ac0da59.webp",
    desc: "Temperature Checks",
  },
  {
    id: 2,
    img:
      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/5aa857e6-ec25-48f9-a86d-7de73342fa20.webp",
    desc: "Secure Packaging",
  },
  {
    id: 3,
    img:
      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac00e3ea-c6c1-4432-8a67-1260075a892f.webp",
    desc: "Stored Safely",
  },
  {
    id: 4,
    img:
      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/84cad4f1-ba4e-40ec-8380-10e1e2223ba8.webp",
    desc: "Regular Sanitization",
  },
  {
    id: 5,
    img:
      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/0b9d508f-c135-4ccb-a61c-d73cd7f25c0a.webp",
    desc: "No Contact Delivery",
  },
];
function SMSLp(props) {
  const { lpdata, data, styles, testPrice, footerTel, comboOffer } = props
  const packDetail = lpdata?.results && lpdata?.results[0];
  const router = useRouter();
  const { asPath } = router;
  const [popUpTimeout, setPopUpTimeout] = useState(60000);
  return (
    <div className={styles.NewlpBackground}>
      <div className={`${styles.newMobileBackground} ${styles.MobileBgCombo}`}>
        <div className={styles.redLogos_milinTest}>
          <div className={styles.leftSide_lp}>
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
              alt="transparentLOGO}"
            />
          </div>
          <div className={styles.rightSide_lp}>
            <div className={styles.top__bar}>
              <p>No.1 Diagnostics Lab for me & my family!</p>
            </div>
            <div className={styles.bottom__bar}>
              <span>~Gautam Gambhir</span>
            </div>
          </div>
        </div>
        <div className={styles.milindImages_new}>
          <img src="https://redcliffelabs.com/static/media/Gambhi.b6915a86.webp" alt="profile-img" className="" style={{ borderBottom: '7px solid rgb(229, 24, 78)', borderRadius: '10px' }} />
          {packDetail && packDetail.name ? (
            <p className={`${styles.mainTagHeadingMobile} ${styles.comboOfferName}`}>
              Special Full Body Check Up ( Combo For 2 )
            </p>
          ) : null}
        </div>
      </div>
      <div className={styles.lpContainerNew}>
        <div className={styles.brandLogo}>
          <img
            src={
              'https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp'
            }
            alt={
              'https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp'
            }
          ></img>
        </div>
        {packDetail && packDetail.name ? (
          <p className={`${styles.lpmainTagHeading} ${styles.mobileDisplayComboOffer}`}>
            Special Full Body Checkup <br /> {comboOffer}
          </p>
        ) : null}

        <div className={styles.lpformDivchildren}>
          <div className={styles.lpForm}>
            <div className={styles.Report__Params}>
              <div className={`${styles.Report__Test} ${styles.bg__blue}`}>
                <span>
                  {
                    testPrice?.test ? testPrice?.test :
                      packDetail && packDetail.parameter
                        ? packDetail.parameter
                        : null}
                </span>
                {packDetail && packDetail.parameter > 1 ? "Tests" : "Test"}
              </div>
              <div className={styles.Report__rightSide}>
                <div className={`${styles.Report__Mrp} ${styles.oldPrice}`}>
                  <span>MRP</span>
                  <span style={{ textDecoration: 'line-through' }}>
                    {' '}
                    &#8377; {testPrice?.oldPrice ? testPrice?.oldPrice : '2998'}
                  </span>
                </div>

                <div className={styles.Report__offerPrice}>
                  <span>Offer Price</span>
                  &#8377; {testPrice?.offerPrice ? testPrice?.offerPrice : '1199'}
                </div>
              </div>
            </div>
            <div className={`${styles.comboLpForm} ${styles.smssfbcp}`} onClick={()=>setPopUpTimeout("600000")}>
              <LpForm
                isLp={true}
                CityList={data?.Lpcities}
                butname={"SUBMIT"}
                buttonId={"LpTop"}
                formId={"LpForm"}
                // lpNumber={"806 920 5242"}
                lpNumber={footerTel}
                position={"Top"}
              />
            </div>
          </div>
          {/* <div className={styles.startDiv}>
              <div className={styles.top__bar}>
                <p>No.1 Diagnostics Lab for me & my family!</p>
              </div>
              <div className={styles.bottom__bar}>
                <p>Supermodel & Fitness Guru</p>
                <span>~Milind Soman</span>
              </div>
            </div> */}
        </div>
        <div
          className={
            `${styles.lpFormDiv} ${styles.proTestPrams}`
          }
        >

          <div className={styles.NewlpParameters}>

            <h5 className={styles.m_top}>Test Parameters</h5>

            <p className={styles.parameterFont}>
              Now with{" "}
              {testPrice?.test ? testPrice?.test : packDetail && packDetail.parameter ? packDetail.parameter : null}{" "}
              {packDetail?.parameter == 1
                ? "test only"
                : "tests which includes "}
            </p>

            <p className={styles.paraDesc}>
              {testPrice?.des ? testPrice?.des : packDetail && packDetail.description
                ? packDetail.description
                : null}
            </p>
          </div>

        </div>

        <div className={`${styles.newCardslp} ${styles.comboCardsLp}`}>
          <div className={styles.NewlpDivRow}>
            {packDetail.tat_time ? (
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac337b36-2d09-4dff-81e9-4de9ad5e805e.webp"
                    }
                    alt="Reports"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Get Reports in</span>
                  <span className={styles.redHeading}>{packDetail.tat_time}</span>
                </div>
              </div>
            ) : null}
            {packDetail && packDetail.fasting_time ? (
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/9744cfba-3b7d-478e-b33d-cb4a82a2404b.webp"
                    }
                    alt="Fasting"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}> Fasting Requirement</span>
                  <span className={styles.redHeading}>{packDetail.fasting_time}</span>
                </div>
              </div>
            ) : null}

            {packDetail && packDetail.sample ? (
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp"
                    }
                    alt="Sample"
                    width={52}
                    height={52}
                    />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Sample Collection</span>
                  <span className={styles.redHeading}>{packDetail.sample}</span>
                </div>
              </div>
            ) : null}


            {packDetail && packDetail.home_collection ? (
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <img src={'/assets/img/homeCar.svg'} />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Home Collection</span>
                  <span className={styles.redHeading}>Available</span>
                </div>
              </div>
            ) : null}

            {packDetail && packDetail.recommended_age ? (
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/94275e49-7aaf-4718-ae5c-02564223b533.webp"
                    }
                    alt="Age"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Age Group</span>
                  <span className={styles.redHeading}>
                    {packDetail.recommended_age}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <div className={styles.newDivOffer}>
        <div className={styles.topSideDiv}>
          <div className={styles.leftSide_offer}>
            <p>
              1 + 1 Offer{' '}
              <span className={styles.span_blue_bold}> with </span>
              <span className={styles.span_blue}>Redcliffe Labs</span>
            </p>
          </div>
          <div className={styles.right_sideOfer}>
            <div className={styles.innerBorder}>
              <p className={styles.pintext_offr}>
                Smart Full Body Checkup For Two
              </p>
              <p className={styles.pintext_offr}>
                @ ₹1199{' '}
                <span className={styles.span_blue}> BOOK 80+ Tests</span>
              </p>
              <p className={styles.span_blue}>
                Which Include Liver, Kidney, Thyroid, Lipid, CBC, Urine(R/M) &
                Sugar
              </p>
            </div>
          </div>
        </div>
        <div className={styles.BottomDiv}>
          <p className={styles.span_blue}>CALL NOW</p>
          <a href={`tel:+91 ${footerTel}`} >
            <button style={{cursor:'pointer'}}> {footerTel} </button>
          </a>
        </div>
      </div>
      <WhychooseUs />
      <div className={styles.safetyDiv}>
        <h3>5 Steps to Safety</h3>
        <p>
          {' '}
          <span>10+ Lacs</span> Total orders delivered
        </p>
        <div className={styles.safetySteps}>
          {stepsData.map((values, index) => (
            <div className={styles.safety__card} key={values.id}>
              <div className={styles.safety_cardIMG}>
                <img src={values.img} alt="image"></img>
              </div>
              <div className={styles.steps}>
                <span>{values.id}</span>
              </div>
              <div className={styles.safetyStep}>
                <span>{values.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* <Featured /> */}
      <Featuredon />
      <GoogleReviews props={data.testimonials} />
      <div className={styles.FAQforLp}>
        <h1 className={styles.h1style}> Frequently Asked Questions</h1>
        {FAQ?.length > 0 &&
          FAQ?.map((value, index) => (
            <div key={value.id}>
              <FaqAccorComponent value={value} />
            </div>
          ))}
      </div>
      <FooterLp footerTel={footerTel} showFixedFooter={true} time={popUpTimeout}/>
    </div>
  )
}
export default SMSLp
