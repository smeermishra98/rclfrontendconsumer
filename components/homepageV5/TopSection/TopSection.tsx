import { useEffect, useState } from "react";
import React from "react";
import Head from "next/head";
import dynamic from "next/dynamic";
import { useDispatch, useSelector} from "react-redux";
import { useRouter } from "next/router";
import TopSectionOption from "./TopSectionOption";
import BackdropLoader from "../../backdropLoader/backdropLoader";
import { setShowHomepageHeaderSearch } from "../../../src/slice/sharedSlice";
import HealthPackageIcon from "assets/svg/health_package.svg";
import PrescriptionUploadIcon from "assets/svg/prescription_upload.svg";
import styles from "./TopSection.module.scss";
import { getCity } from "../../../src/slice/citySlice";

declare global {
  interface Window {
    gtag: (param1: string, param2: any, param3: any) => void;
  }
}

const TopSectionSearchDesktop = dynamic(
  () => import("./TopSectionSearchDesktop"),
  { loading: () => <BackdropLoader />, ssr: true }
);
const TopSectionSearchMobile = dynamic(
  () => import("./TopSectionSearchMobile"),
  { loading: () => <BackdropLoader />, ssr: true }
);

const TopSection = ({ deviceType, new_banners }) => {
  const dispatch = useDispatch();
  const router = useRouter()
  const [observer, setObserver] = useState<null | IntersectionObserver>(null);
  const [desktopBanners, setDesktopBanners] = useState([]);
  const [backgroundColor, setBackgroundColor] = useState();
  const [backgroundImage, setBackgroundImage] = useState("");

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const intersectionObserverCallback: IntersectionObserverCallback = (
    entries: IntersectionObserverEntry[]
  ) => {
    entries.forEach((entry: IntersectionObserverEntry) => {
      // console.log('entry', entry);
      if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
        dispatch(setShowHomepageHeaderSearch(false));
      } else if (!entry.isIntersecting && entry.intersectionRatio <= 0.1) {
        dispatch(setShowHomepageHeaderSearch(true));
      }
    });
  };

  useEffect(() => {
    let options = {
      root: null,
      rootMargin: "-136px 0px 0px 0px",
      threshold: [0.1],
    };
    let intersectionObserver = new IntersectionObserver(
      intersectionObserverCallback,
      options
    );
    setObserver(intersectionObserver);

    return () => {
      observer && observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const city = useSelector(getCity);

  function sendGaData() {
    if(desktopBanners){
      let banner=desktopBanners[0];
      if (banner?.link && banner?.link_type) {
        if (banner?.link_type === "package") {
          router.push(`/${city.toLowerCase()}/package/${banner?.link}`);
        }else if (banner?.link_type === "test") {
          router.push(`/${city.toLowerCase()}/tests/${banner?.link}`);
        }else{
          window.location.href=banner.link;
        }
      }
    }
    
 
    router?.query?.city ?
      window.gtag("event", `${city}_HBanner` ,{
      banner_name: "free_thyroid",
      banner_location:'city_page_top'
      }) :
      window.gtag("event", "rcl_banner_click", {
      banner_name: "new_year",
      banner_location:'home_page_top'
      });
    
  }

  const sortFunc = (a, b) => {
    if (!a.order && a.order !== 0) return 1;
    if (!b.order && b.order !== 0) return -1;
    return a.order - b.order;
  };

  useEffect(() => {

    let validBanners = [];
    let dtopBanner = [];
    let cityBanners = [];
    let homeBanners = [];
    let defaultBanners=[];

    try {
      validBanners = new_banners?.filter((banner) => {
        let dateThen = new Date(banner?.valid_till);
        let dateNow = new Date();
        let dateValid = true;
        if (banner?.valid_till && dateThen?.getTime() < dateNow.getTime())
          dateValid = false;
        if (dateValid && (banner?.web || banner?.mobile_web)) return true;
        return false;
      });
      cityBanners = validBanners?.filter((cityBanner) => cityBanner?.name?.toLowerCase()===city?.toLowerCase()|| cityBanner?.name.toLowerCase() === router?.query?.city);
      console.log("city Name",city.toLowerCase());
      defaultBanners = validBanners?.filter((defaultBanner) => defaultBanner.name.toLowerCase()==="default");
      homeBanners = validBanners?.filter((homeBanner) => homeBanner.name.toLowerCase()==="homepage");
      if (router?.query?.city ){
        cityBanners.length!==0 ?
        dtopBanner = cityBanners?.filter((cityBanner) => cityBanner.web)
        : dtopBanner = defaultBanners?.filter((defaultBanner) => defaultBanner.web)  
      } else{
        homeBanners.length!==0 ?
        dtopBanner = homeBanners?.filter((homeBanner) => homeBanner.web)
        : dtopBanner = defaultBanners?.filter((defaultBanner) => defaultBanner.web) 
      }
      dtopBanner.sort(sortFunc);
  
    } catch {
      validBanners = [];
      dtopBanner = [];
    }
    setDesktopBanners(dtopBanner);
    setBackgroundColor(dtopBanner[0]?.background_color);
    setBackgroundImage(dtopBanner[0]?.web);
    
  },[router?.query?.city,city]);
  
  return (
    <>
      <Head>
        <link
          rel="preload"
          as="image"
          href="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2c02b983-4bee-43bd-a3c7-d89c32e9464a.webp"
        />
      </Head>

      <section className={styles.banner} 
      style={(deviceType !== "mobile" && backgroundColor) ? {'background': `${backgroundColor}`}:null}
      onClick={()=> sendGaData() }
      >
        <div className={styles.banner__container} style={(deviceType !== "mobile" && backgroundImage) ? {'backgroundImage': `url(${backgroundImage.replace("cms-lp.s3.ap-south-1.amazonaws" , "lpmedia.redcliffelabs")})`}:null}>
        
          <div className={styles.banner__container__inputsContainer}>
            <div className={styles.banner__container__inputsContainer__inputs}
            onClick={(e) => e.stopPropagation() }
            >
              {deviceType === "mobile" ? (
                <TopSectionSearchMobile />
              ) : (
                <TopSectionSearchDesktop observer={observer} />
              )}


              <div className={styles.banner__options}>
                <TopSectionOption
                  Icon={PrescriptionUploadIcon}
                  text="Upload Prescription"
                  iconCss={{
                    background:
                      "linear-gradient(223.23deg, #FFFFFF -39.74%, #DBF5F9 94.44%)",
                  }}
                  link={"/uploadprescription"}
                />
                <TopSectionOption
                  Icon={HealthPackageIcon}
                  text="Select Health Package"
                  iconCss={{
                    background:
                      "linear-gradient(223.23deg, #FFFFFF -39.74%, #F9E0DB 94.44%)",
                  }}
                  link={"/recommendation"}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};


export default TopSection;
