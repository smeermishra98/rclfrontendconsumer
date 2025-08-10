import React, { useState } from "react";
import Footer from "../../../components/FooterLp";
import * as style from './index.module.css'
import Loadable from "react-loadable";
import Loader from "../sms/Loader/Loader";
import { WhychooseUs } from "../../../components/Lpcomponent/component";
import GoogleReviews from "../../../components/GoogleReviews";
import { FAQ } from "../../../jsonData/faq";
import { store } from "../../../src/store";
import { getLpCityData } from "../../../src/slice/LpPageSlice";
import { getTestimonials } from "../../../src/slice/HomePageSlice";
import { useRouter } from "next/router";
import LpForm from "../../../components/Lpcomponent/Lpform";
import { lpBannerImage } from "../../../common/utils";
import { Featuredon } from "../../../components/Lpcomponent/component";
import Image from 'next/legacy/image'

const scrollTop = () => {
  window.scroll({
    top: 340,
    left: 0,
    behavior: "smooth",
  });
};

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
// const Featured = Loadable({
//   loader: () => import("../Featured"),
//   loading: Loader,
// });
const FaqAccorComponent = Loadable({
  loader: () => import("../FaqAccorComponent"),
  // loader: () => import("../FaqAccorComponent"),
  loading: Loader,
});
const FBSmart = (props) => {
  const { lpdata, data } = props

  const packDetail = lpdata?.results && lpdata?.results[0];
  const router = useRouter();
  const [popUpTimeout, setPopUpTimeout] = useState(60000);
  const { asPath } = router;
  return (
    <div className={`${style[lpBannerImage(packDetail)?.class]} ${style.staticNewlpBackground}`}>
      <div className={style.lpContainerNew}>
        <div className={style.brandLogoTop}>
          <img
            width="12%"
            src={
              "https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
            }
            alt={
              "https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
            }
          ></img>
        </div>

        {packDetail && packDetail.name ? (
          <p className={style.lpmainTagHeadingNoAdlp}>{packDetail.name}</p>
        ) : null}
        <div className={style.leftSide_lp}>
          <img
            width="12%"
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
            alt="transparentLOGO}"
          />
        </div>
        <div className={style.mobimage}>
          <Image src="https://redcliffelabs.com/static/media/Gambhi.b6915a86.webp"
            alt="Gambhir"
            width={500}
            height={500}
          />
          <p
            className={style.mainTagHead}

          >
            {/* Vital Screening Package */}
            {packDetail?.name}
          </p>
        </div>


        <div className={`${style.lpformDivchildren} ${style.emailField} ${style.lpFbFormDivChildren}`}>
          <div className={`${style.lpForm} ${style.lpFblpForm}`}>
            <div className={style.Report__Params}>
              <div className={`${style.Report__Test} ${style.bg__blue}`}>
                <span>
                  {packDetail && packDetail.parameter
                    ? packDetail.parameter
                    : null}
                </span>
                {packDetail && packDetail.parameter > 1 ? "Tests" : "Test"}
              </div>
              <div className={style.Report__rightSide}>
                <div className={`${style.Report__Mrp} ${style.oldPrice}`}>
                  <span>MRP</span>
                  <span style={{ textDecoration: "line-through" }}>
                    {" "}
                    &#8377;{" "}
                    {packDetail && packDetail.package_price
                      ? packDetail.package_price
                      : null}
                  </span>
                </div>

                <div className={style.Report__offerPrice}>
                  <span>Offer Price</span>
                  &#8377;{" "}
                  {packDetail && packDetail.offer_price
                    ? packDetail.offer_price
                    : null}
                </div>
              </div>
            </div>
            <div className={style.fbFromDiv} onClick={()=>setPopUpTimeout("600000")}>
              <LpForm
                isLp={true}
                butname={"SUBMIT"}
                emailType={true}
                buttonId={"LpTop"}
                CityList={data?.Lpcities}
                formId={"LpForm"}
                lpNumber={'898 898 9393'}
                position={"Top"}
                emailTitle={packDetail && packDetail.name}
                push={true}
              />
            </div>
          </div>

          <div className={style.boxStaticLp}>
            <div className={style.scooterDiv}>
              <span className={style.test_included}>80 tests included</span>

              <span className={style.freHome}>
                FREE Home Sample Collection{" "}
                <img src={'/assets/img/scooter.svg'} width="90px" alt="scooter" />{" "}
              </span>
            </div>
            <div className={style.lpFormDiv}>
              <div className={style.NewlpParameters}>
                <h5>Test Parameters</h5>

                {/**description */}

                <p className={style.paraDesc}>
                  {packDetail && packDetail.description
                    ? packDetail.description
                    : null}
                </p>
              </div>
            </div>

          </div>
        </div>

        <div className={`${style.newCardslp} ${style.lpFbNewCards}`}>
          <div className={`${style.NewlpDivRow} ${style.lpFbCards}`}>
            {packDetail.tat_time ? (
              <div className={style.lpcards}>
                <div className={style.card__imglp}>
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac337b36-2d09-4dff-81e9-4de9ad5e805e.webp"
                    }
                    alt="Reports"
                    width={52}
                    height={52}
                  // width="100%"
                  />
                </div>
                <div className={style.card__contentlp}>
                  <span className={style.mainHeading}>Get Reports in</span>
                  <span className={style.redHeading}>{packDetail.tat_time}</span>
                </div>
              </div>
            ) : null}
            {packDetail && packDetail.fasting_time ? (
              <div className={style.lpcards}>
                <div className={style.card__imglp}>
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/9744cfba-3b7d-478e-b33d-cb4a82a2404b.webp"
                    }
                    // width="100%"
                    alt="Fasting"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={style.card__contentlp}>
                  <span className={style.mainHeading}> Fasting Requirement</span>
                  <span className={style.redHeading}>
                    {packDetail.fasting_time}
                  </span>
                </div>
              </div>
            ) : null}
            {/**sample information */}
            {packDetail && packDetail.sample ? (
              <div className={style.lpcards}>
                <div className={style.card__imglp}>
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp"
                    }
                    alt="Sample"
                    width={52}
                    height={52}

                  />
                </div>
                <div className={style.card__contentlp}>
                  <span className={style.mainHeading}>Sample Collection</span>
                  <span className={style.redHeading}>{packDetail.sample}</span>
                </div>
              </div>
            ) : null}

            {/**Home collection packDetail.home_collection */}
            {packDetail && packDetail.home_collection ? (
              <div className={style.lpcards}>
                <div className={style.card__imglp}>
                  <Image
                    src={'/assets/img/homeCar.svg'}
                    alt="Home"
                    width={52}
                    height={52} />
                </div>
                <div className={style.card__contentlp}>
                  <span className={style.mainHeading}>Home Collection</span>
                  <span className={style.redHeading}>Available</span>
                </div>
              </div>
            ) : null}

            {packDetail && packDetail.recommended_age ? (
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
                    {packDetail.recommended_age}
                  </span>
                </div>
              </div>
            ) : null}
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
      <Featuredon />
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
      <Footer footerTel='898 898 9393' showFixedFooter={true} time={popUpTimeout} />


    </div>
  );
};
export async function getServerSideProps(context) {
  await store.dispatch(getLpCityData())
  await store.dispatch(getTestimonials())
  const res = await fetch(
    `https://api.redcliffelabs.com/api/v1/package/data/?lpslug=${context?.params?.Ipslug}`
  );
  const lpdata = await res?.json();
  // By returning { props: { posts } }, the Blog component
  // will receive `posts` as a prop at build time
  return {
    props: {
      data: { ...store.getState().LpPageSlice, ...store.getState().homepageSlice },
      lpdata,
    },
  };
}
export default FBSmart;
