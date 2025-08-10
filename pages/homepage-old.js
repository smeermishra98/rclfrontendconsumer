import Head from "next/head";
import React, { useState, useEffect } from "react";
import OurSpecialities from "../components/OurSpecialities";
import BestHealthPacks from "../components/BestHealthPacks";
import { Featuredon } from "../components/Lpcomponent/component";
import WhyUs from "../components/WhyUs";
import DownloadApp from "../components/DownloadApp";
import SubFooter from "../components/subfooter/SubFooter";
import ContactUs from "../components/ContactUs";
import styles from "../styles/Home.module.css";
import Gallery from "../components/Gallery";
import GoogleReviews from "../components/GoogleReviews";
import PopularTests from "../components/PopularTests/PopularTests";
import Footer from "../components/Footer";
import MainCarousel from "../components/MainCarousel";
import HowItWorks from "../components/HowItWorks";
import Myhealth from "../components/myhealth";
import ImagineMobile44 from "../components/ImagineMobile44";
import { store } from "../src/store";
import { useSelector, useDispatch } from "react-redux";

import {
  getTopPackages,
  getCityData,
  getTestimonials,
  getBlogs,
  selectTopPackages,
} from "../src/slice/HomePageSlice";
import { getCity } from "../src/slice/citySlice";

import Header from "../components/Header";
import { getLocalCart } from "../src/slice/localcartSlice";
import Modal from "react-responsive-modal";
import Popup from "../components/PopupNotification2/Popup";
import { useRouter } from "next/router";
import { PrefixApi } from "../src/slice/PrefixApi";

export default function Home(props) {
  const city = useSelector(getCity);
  const topPackages = useSelector(selectTopPackages);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const router = useRouter();


  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];
  const LocalCartData = useSelector(getLocalCart);
  useEffect(() => {
    dispatch(getTopPackages(city));
    // if (city) {
    //   city != "Delhi" ? router.push(`/${city.toLowerCase()}`) : null;
    // } else {
    //   dispatch(setCity("Delhi"));
    // }
  }, [city]);

  useEffect(() => {
    try {
      const userObj = JSON.parse(localStorage?.getItem("user"));
      if (userObj === null) {
        localStorage.removeItem("user");
      }
    } catch (err) {
      localStorage.removeItem("user");
      window.location.reload();
    }
  }, []);

  // function trackClick(event) {
  //   onCloseModal();
  //   alert("function is running")
  // }

  const jsonMeta = `
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": " Redcliffe Labs ",
    "url": "https://redcliffelabs.com/",
    "logo": "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a0f82e2b-5cee-4694-a972-2514e9bd3694.svg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "H55, Electronic City, Noida, Uttar Pradesh 201301",
      "addressLocality": "Electronic City, Noida",
      "addressRegion": "Noida, Uttar Pradesh",
      "postalCode": "201301",
      "addressCountry": "India"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "contact",
      "telephone": "898 898 8787",
      "email": "care@redcliffelabs.com"
    },
    "sameAs": [
      "https://www.instagram.com/redcliffelabs/",
      "https://www.facebook.com/RedcliffeLabs/",
      "https://twitter.com/redcliffelab",
      "https://www.linkedin.com/company/redcliffe-labs/",
      "https://www.youtube.com/c/RedcliffeLabs"
    ]
  }
  `

  return (
    <div className={styles.container}>
      <Head>
        <title>
          Redcliffe Labs, a Leading Diagnostic Centre in India - Redcliffe Labs
        </title>
        <meta
          name="description"
          content="Redcliffe Labs is one of the best diagnostic centres & diagnosis labs in India that provides Full body Checkup at Home, Blood Test Online with Free Sample Collection and Free Report Consultation - Redcliffe Labs."
        />
        <link rel="canonical" href="https://redcliffelabs.com/"></link>
        <meta
          property="og:title"
          content="Redcliffe Labs: Leading Diagnostic Centre in India"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:jsonMeta
          }}
        >
        </script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.criteo_q = window.criteo_q || [];
            var deviceType = /iPad/.test(navigator.userAgent) ? "t" :
              /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Silk/.test(navigator.userAgent) ? "m" :
                "d";

            window.criteo_q.push(
              { event: "setAccount", account: 95815 },
              { event: "setSiteType", type: deviceType },
              { event: "setZipcode", zipcode: "##Zip Code##" },
              { event: "viewHome" }
            );`,
          }}
        ></script>
        <meta property="og:site_name" content="Redcliffe Labs" />
        <meta property="og:url" content="https://redcliffelabs.com/" />
        <meta
          property="og:description"
          content="Redcliffe Labs is one of the best diagnostic centres & diagnosis labs in India that provides Full body Checkup at Home, Blood Test Online with Free Sample Collection and Free Report Consultation - Redcliffe Labs."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://staticcdn.redcliffelabs.com/media/gallary-file/None/97fa61e2-5138-4130-bc75-3acccd8b5e39.webp"
        />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@Redcliffe_Labs" />
        <meta
          name="twitter:title"
          content="Redcliffe Labs: Leading Diagnostic Centre in India"
        />
        <meta
          name="twitter:description"
          content="Redcliffe Labs is one of the best diagnostic centres & diagnosis labs in India that provides Full body Checkup at Home, Blood Test Online with Free Sample Collection and Free Report Consultation - Redcliffe Labs."
        />
        <meta
          name="twitter:image"
          content="https://staticcdn.redcliffelabs.com/media/gallary-file/None/97fa61e2-5138-4130-bc75-3acccd8b5e39.webp"
        />
      </Head>
      {/* <Script src="https://images.dmca.com/Badges/DMCABadgeHelper.min.js"></Script> */}
      <Header  />

      <main className={styles.main}>
        <ImagineMobile44 />
        <MainCarousel props={props?.resJSON?.results} />
        <OurSpecialities />
       <div className="activeClass w-100">
        <BestHealthPacks city={city} props={topPackages} />
      </div>
        <WhyUs />
        <HowItWorks />
        <DownloadApp />
        
        <ContactUs />
        <Gallery />
        <Featuredon />
        <GoogleReviews props={props?.data?.testimonials} />
        {/* <Blogs props={props?.data?.blogs} /> */}

        <Myhealth />
        {/* <Faq /> */}

        <PopularTests />
     
        {/* <ScrolltoTop /> */}
        <SubFooter />
      </main>
      {/* {document.addEventListener("click", trackClick)}; */}

      {/* Notification popup */}
      <div className="chatbot" style={{ marginLeft: "20rem" }}>
        {/* <SimpleForm /> */}
      </div>
      <Modal
        classNames={{
          overlay: "customOverlay",
          modal: styles.notificationPopup_modal,
          root: styles.notificationPopup_modal_root,
        }}
        open={open}
        onClose={onCloseModal}
        center
      >
        <Popup setOpen={setOpen} />
      </Modal>
      {/* {LocalCartData.length > 0 && <CartRedirect cartDetails={LocalCartData} />} */}
      <Footer />
    </div>
  );
}
export async function getServerSideProps(context) {
  await store.dispatch(getCityData());
  await store.dispatch(getTestimonials());
  await store.dispatch(getBlogs());

  // Fetching the Banner Images from the api for Main Crousel Component on the home page.

  const userAgent = context.req.headers['user-agent'];
  const deviceType = userAgent.match(
      /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i
    ) ? "m" : "d"
    
  const res = await fetch(`${PrefixApi}blog/banner/?type=${deviceType==="m" ? "mobile_web" : "website"}`)
  const resJSON = await res.json();

  // End here is for fetching the banners for home page main crousel

  return {
    props: {
      data: store.getState().homepageSlice,
      resJSON,
    },
  };
}