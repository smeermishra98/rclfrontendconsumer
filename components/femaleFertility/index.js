import GoogleReviews from '../GoogleReviews';
import { WhychooseUs } from '../Lpcomponent/component';
import LpForm from '../Lpcomponent/Lpform';
import Loadable from 'react-loadable';
import Loader from '../../pages/lp/sms/Loader/Loader';
import { useRouter } from 'next/router';
import { FAQ } from '../../jsonData/faq';
import Image from "next/legacy/image";
import FooterLp from '../FooterLp';
import { useState } from 'react';

const stepsData = [
  {
    id: 1,
    img:
      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/245666fd-7e57-4dae-90bb-a8381ac0da59.webp',
    desc: 'Temperature Checks',
  },
  {
    id: 2,
    img:
      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/5aa857e6-ec25-48f9-a86d-7de73342fa20.webp',
    desc: 'Secure Packaging',
  },
  {
    id: 3,
    img:
      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac00e3ea-c6c1-4432-8a67-1260075a892f.webp',
    desc: 'Stored Safely',
  },
  {
    id: 4,
    img:
      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/84cad4f1-ba4e-40ec-8380-10e1e2223ba8.webp',
    desc: 'Regular Sanitization',
  },
  {
    id: 5,
    img:
      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/0b9d508f-c135-4ccb-a61c-d73cd7f25c0a.webp',
    desc: 'No Contact Delivery',
  },
]
const Featured = Loadable({
  // loader: () => import("../lp/Featured/Featured"),
  loader: () => import('../../pages/lp/Featured'),
  loading: Loader,
})
const FaqAccorComponent = Loadable({
  loader: () => import('../../pages/lp/FaqAccorComponent'),
  // loader: () => import("../FaqAccorComponent"),
  loading: Loader,
})
const FemaleFertility = (props) => {
  const { lpdata, data, style, offerPrice, titleFrom } = props
  const packDetail = lpdata?.results && lpdata?.results[0] || {};
  const router = useRouter();
  const { asPath } = router;
  const footerTel = '898 898 8585'
  const [popUpTimeout, setPopUpTimeout] =useState(60000);
  return (
    <div className={style.sambgdesktop}>
      <div className={style.samBannerLp}>
        <img src={"https://staticcdn.redcliffelabs.com/media/gallary-file/None/851c209c-c761-4c6f-9644-5fc7249d36c0.webp"} alt={'sam'} />
      </div>
      <div
        className={`${style.samMobileView} ${style.samMobileViewHeight}`}
        style={{ height: "65vh" }}
      >
        <div className={style.redLogos_milinTest}>
          <div className={style.leftSide_lp}>
            <img
              src="/assets/img/logo.webp"
              alt="transparentLOGO}"
            />
          </div>
        </div>
        <div className={style.milindImages_new}>
          <img src={"https://staticcdn.redcliffelabs.com/media/gallary-file/None/851c209c-c761-4c6f-9644-5fc7249d36c0.webp"} alt="profile-img" className={style.samBannerLpIMg} />


          <p className={style.mainTagHeadingMobile}>Female Fertility Test</p>

        </div>
      </div>
      <div className={`${style.lpContainerNew} ${style.femaleContainerNew}`}>
        <div className={style.brandLogo}>
          <div className={style.mob_logo}>
            <Image src={"https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"} width={150} height={60}
              alt="logo" /></div>
        </div>

        <p className={style.lpmainTagHeadingNoAdlp}>
          {/* {titleFrom?titleFrom:packDetail.name} */}
          Female Fertility Test
        </p>


        <div className={style.lpformDivchildren} style={{ marginTop: "1rem" }}>
          <div className={style.lpForm}>
            <div className={style.Report__Params}>
              <div className={`${style.Report__Test} ${style.bg__blue}`}>
                <span>
                  {/* {offerPrice?.test?offerPrice?.test:packDetail && packDetail.parameter
                      ? packDetail.parameter
                      : null} */}
                  5
                </span>
                {/* {packDetail && packDetail.parameter > 1 ? "Tests" : "Test"} */}
                Test
              </div>
              <div className={style.Report__rightSide}>
                <div className={`${style.Report__Mrp} ${style.oldPrice}`}>
                  <span>MRP</span>
                  <span style={{ textDecoration: "line-through" }}>

                    &#8377; {"3700"}
                    {/* {offerPrice?.oldPrice?offerPrice?.oldPrice:packDetail && packDetail.package_price
                        ? packDetail.package_price
                        : null} */}

                  </span>
                </div>

                <div className={style.Report__offerPrice}>
                  <span>Offer Price</span>
                  &#8377; {"2150"}
                  {/* {offerPrice?.offerPrice?offerPrice?.offerPrice:packDetail && packDetail.offer_price
                      ? packDetail.offer_price
                      : null} */}
                </div>
              </div>
            </div>
            <div className={style.femaleLpForm} style={{ marginTop: '0px' }} onClick={()=>setPopUpTimeout("600000")}>
              <LpForm
                isLp={true}
                CityList={data?.Lpcities}
                butname={"SUBMIT"}
                buttonId={"LpTop"}
                formId={"LpTop"}
                lpNumber={footerTel}
                position={"Top"}
                push={true}
              />
            </div>
          </div>
        </div>
        <div className={`${style.lpFormDiv} ${style.femaleLpParams}`}>

          <div className={style.NewlpParameters}>
            <h5>Test Parameters</h5>

            <p className={style.parameterFont}>
              Now with 5 tests which includes
              {/* Now with{" "}
                {packDetail && packDetail.parameter ? packDetail.parameter : null}{" "}
                {packDetail?.parameter == 1
                  ? "test only"
                  : "tests which includes "} */}
            </p>
            <p className={style.paraDesc}>
              (AMH, LH, FSH, Prolactin, TSH)
              {/* {packDetail && packDetail.details
                  ? packDetail.details
                  : null} */}
            </p>
          </div>
        </div>

        {/* <div className={style.lpFormDiv}>
              <div className={style.NewlpParameters}>
                <h5>Test Parameters</h5>

                {/**description */}

        {/* <p className={style.paraDesc}>
                  {packDetail && packDetail.details
                    ? packDetail.details
                    : null}
                </p>
              </div>
            </div> */}

        <div
          className={`${style.newCardslp} ${style.lpCard1024}`}
          style={{ marginBottom: "5rem" }}
        >
          <div className={`${style.NewlpDivRow} ${style.femCard1024}`}>

            <div className={style.lpcards}>
              <div className={style.card__imglp}>
                <Image
                  src={
                    "https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac337b36-2d09-4dff-81e9-4de9ad5e805e.webp"
                  }
                  alt="Reports"
                  width={52}
                  height={52}
                />
              </div>
              <div className={style.card__contentlp}>
                <span className={style.mainHeading}>Get Reports in</span>
                <span className={style.redHeading}>
                  {/* {packDetail.tat_time} */}24 Hour
                </span>
              </div>
            </div>


            <div className={style.lpcards}>
              <div className={style.card__imglp}>
                <Image
                  src={
                    "https://staticcdn.redcliffelabs.com/media/gallary-images/None/9744cfba-3b7d-478e-b33d-cb4a82a2404b.webp"
                  }
                  alt="Fasting"
                  width={52}
                  height={52}
                />
              </div>
              <div className={style.card__contentlp}>
                <span className={style.mainHeading}> Fasting Requirement</span>
                <span className={style.redHeading}>
                  {/* {packDetail.fasting_time} */}Overnight fasting is required
                </span>
              </div>
            </div>


            <div className={style.lpcards}>
              <div className={style.card__imglp}>
                <Image
                  src={'/assets/img/homeCar.svg'}
                  alt="Home"
                  width={52}
                  height={52}
                />
              </div>
              <div className={style.card__contentlp}>
                <span className={style.mainHeading}>Home Collection</span>
                <span className={style.redHeading}>Available</span>
              </div>
            </div>

            <div className={style.lpcards}>
              <div className={style.card__imglp}>
                <Image
                  src={
                    "https://staticcdn.redcliffelabs.com/media/gallary-images/None/94275e49-7aaf-4718-ae5c-02564223b533.webp"
                  }
                  alt="Age"
                  width={52}
                  height={52}
                />
              </div>
              <div className={style.card__contentlp}>
                <span className={style.mainHeading}>Age Group</span>
                <span className={style.redHeading}>
                  18-45 years
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
      <WhychooseUs />
      <div className={style.safetyDiv}>
        <h3>5 Steps to Safety</h3>
        <p>
          {' '}
          <span>10+ Lacs</span> Total orders delivered
        </p>
        <div className={style.safetySteps}>
          {stepsData.map((values, index) => (
            <div className={style.safety__card} key={values.id}>
              <div className={style.safety_cardIMG}>
                <img src={values.img} alt="image"></img>
              </div>
              <div className={style.steps}>
                <span>{values.id}</span>
              </div>
              <div className={style.safetyStep}>
                <span>{values.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Featured />
      <GoogleReviews props={data.testimonials} />
      <div className={style.FAQforLp}>
        <h1 className={style.h1style}> Frequently Asked Questions</h1>
        {FAQ?.length > 0 &&
          FAQ?.map((value, index) => (
            <div key={value.id}>
              <FaqAccorComponent value={value} />
            </div>
          ))}
      </div>
      <FooterLp footerTel="898 898 8585" showFixedFooter={true} time={popUpTimeout}/>
    </div>
  )
}
export default FemaleFertility;