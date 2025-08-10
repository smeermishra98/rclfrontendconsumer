import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { FaPhoneAlt } from "react-icons/fa";
import Script from "next/script";
import { usePagedetailsQuery } from "../../../../src/services/imagingApi"
import { useGetCityListQuery, useGetAvailableCentersQuery } from "../../../../src/services/getCityApi"
import PopUpNotificationModal from "../../../../components/PopUpNotificationModal/PopUpNotificationModal";
import {
    X_rayFaq,
    Ct_scan,
    Mri_scan,
    Pet_scan,
    Ultrasound,
    Echo_scan,
    Mamography,
    Tmt_scan,
} from "../../../../components/Lpcomponent/imagineComponent/data"
import LpForm from '../../../../components/Lpcomponent/Lpform';
import FaqAccorComponent from "../../../../components/Lpcomponent/Faqcomponent";
import { Featuredon } from "../../../../components/Lpcomponent/component";
import Calltoaction from '../../../../components/Lpcomponent/imagineComponent/CallToAction';

const accept = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/8cccef5e-3ba1-4d08-9ea6-da0759b8a959.png";
const mri = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a531f0fa-a3a4-4849-8f89-7d8ef039b625.png";
const surface1 = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/088703f8-20e0-41fb-a778-769fec3df935.png";

const tableImg = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/f5dc7da5-5bed-4d39-bb34-61c56a6dca37.png";
const network = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/881167e8-dbd9-4f16-9de7-46323004dbf8.png";
const offer = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/17e97b21-f3fa-44d0-aaa2-ce0ae32ef25a.png";
const ptscan = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/78818430-e74a-47ad-b6f5-fa8b034c40b3.png";
const ctscan = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/3b2d8024-c5be-4d6d-8ba4-662a1eb44db6.png";
const ultraSound = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/7e93cb5e-87f1-4ca4-8c17-cf065de0cbb9.png";
const healtCare = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/51c97450-05ee-4eba-aa50-3d1bf3c41dcd.png";
const uspn = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c1a0f688-4953-4dec-a03f-f75854930cc8.png";
const mamography = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/15f6b63f-160d-46f3-aec5-1e995006f1e0.png";
const endtoend = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/41813fe7-9677-4a68-a14d-8599891a883f.png";
const echo = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/d68f842b-3353-4946-9cf6-3777e2323f97.png";
const x_ray = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/d8bfef91-d5c2-483a-97f4-b15bc838d63a.png";
const TMT = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/3d4ebf72-b015-4296-91c2-37eb14416045.png";
const salary = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/77388fd4-6050-4b21-af41-0a5f1b211e0d.png";
const Process2 = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/41c57286-ac52-492a-8ead-975568357c54.png";
const process3 = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/5d648f1c-5f46-4890-aec9-d4bd73c7c2e5.png";
import Link from 'next/link';

import styles from "./ImaginLp.module.css"
const mamographyBanner = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/4c2e5ab9-fb0c-4991-b1c9-02850297436b.webp";
const mamographyMobile = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fa84881b-cabe-4e15-99c2-04ea6b27d83c.webp";

const ctScanWebBanner = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/9146fa2f-e502-42ee-b19c-d0a9ff66d200.webp";
const ctScanMobileBanner = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/24fb2447-c896-47d7-9d45-ad900f4a4bab.webp";

const mriWeb = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c641f996-cdc5-4767-825e-4f845e352510.webp";
const MRIMobile = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/989eda59-a1ef-4d57-9eb8-10e0500ac415.webp";

const PETScanWeb = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/03285436-aa89-449b-8ef7-afd4b5f3a441.webp";
const PETScanMobile = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/855e10a5-0daa-40fd-886d-588f8a838d16.webp";

const UltrasoundWeb = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/bfcf7c57-fbe2-4bcc-9f01-97a6d7014947.webp";
const UltrasoundMobile = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a874300d-7696-4468-a8e4-af42a2f3ed97.webp";

const eco_web = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/9b94f3bb-07ce-4657-a2f5-e944e96755cd.webp";
const eco_mob = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a868ccc7-8e2e-4e81-a842-9a0dc85c84bf.webp";

const XrayWeb = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/5f34378a-9662-469f-9d4e-e06ba9e9a2ec.webp";
const XrayMobile = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/641e0296-62b5-4889-a6db-d5579c24e69b.webp";

const tmtWeb = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/ae650cbd-e6c4-438e-ba69-a0ef87419484.webp";
const tmtMob = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/05e89515-199a-4306-ac22-7e6894d82111.webp";
import ImagineForm from '../../../../components/Lpcomponent/imagineComponent/ImagineForm';
function ImagingLp(props) {
    const number="898 898 0101";
    const [reset, setReset] = useState(false);
    const [popUpTimeout, setPopUpTimeout] = useState(60000);
    const { data: CityList, isLoading: cityLoading } = useGetCityListQuery();
    const citiesFromArray = []
    const [citySelectDrop, setCitySelect] = useState("")
    const { data: centerData, isLoading: centerLoading } = useGetAvailableCentersQuery(citySelectDrop);
    const Lpslug = useRouter();
    const slugFromUrl = Lpslug.query.lpSlug;
    const [home, setHome] = useState(false);
    const [testname, setTestname] = useState("");
    const [Lp_ImagingFaq, setLp_ImagineFaq] = useState([]);
    const [usp, setUsp] = useState({});
    const [banner, setbanner] = useState("");
    const [viewAll, setViewall] = useState(false);
    const [processImg, setProcessImg] = useState(tableImg);
    const { data: centerTable, isFetching, isLoading: loading } = usePagedetailsQuery(slugFromUrl);
    const [tabletitle, setTitle] = useState("Accessibility & Affordability");
    const [displayTable, setDisplayTable] = useState(false);
    const [tablecontent, settablecontent] = useState(
        "Redcliffe Imaging connects you to a health advisor who understands the imaging tests requirement and your condition to help you discover top-notch and advanced radiology services at affordable prices near you. By keeping the imaging services’ prices cost-effective, we make sure we are not compromising with the quality."
    );
    useEffect(() => {
        if (window.screen.width < 780) {
            setHome(true);
        } else {
            setHome(false);
        }
    }, []);

    useEffect(() => {
        setReset(true);
        setCitySelect("")
        setDisplayTable(false);
    }, [Lpslug?.asPath])

    //handelTablecontent
    const handelTablecontent = (tableimg, title, content) => {
        setProcessImg(tableimg);
        setTitle(title);
        settablecontent(content);
    };

    const handleClick = (e) => {
        e.preventDefault()
        Lpslug.push('/lp/tmt-scan');
    }
    ///////
    useEffect(() => {
       
        if (Lpslug.asPath.includes("/imaging/mammography")) {
            setTestname("mammography");
            setbanner({
                webBanner: mamographyBanner,
                mobileBanner: mamographyMobile,
            });
            setLp_ImagineFaq(Mamography);

            ///
            setUsp({
                usp1: {
                    title: "Minimal ",
                    subTitle: "waiting time",
                },
                usp2: {
                    title: "Lowest possible ",
                    subTitle: " Radiation ☢️",
                },
                usp3: {
                    title: "Dedicated Female ",
                    subTitle: "technicians and staff",
                },
            });
        }
        if (Lpslug.asPath.includes("/imaging/tmt-scan")) {
            setTestname("TMT Scan");
            setbanner({
                webBanner: tmtWeb,
                mobileBanner: tmtMob,
            });
            setLp_ImagineFaq(Tmt_scan);

            setUsp({
                usp1: {
                    title: "Presence of AED and",
                    subTitle: "Crash cart",
                },
                usp2: {
                    title: "Accurate Bruce ",
                    subTitle: " protocol study",
                },
                usp3: {
                    title: "Complementing TMT ",
                    subTitle: "and ECHO with Cardiologists",
                },
            });
        }
        if (Lpslug.asPath.includes("/imaging/echo-scan")) {
            setTestname("echo scan");
            setbanner({
                webBanner: eco_web,
                mobileBanner: eco_mob,
            });
            setLp_ImagineFaq(Echo_scan);

            setUsp({
                usp1: {
                    title: "Radiation and  ",
                    subTitle: "side-effects free imaging",
                },
                usp2: {
                    title: "4D Stress Echo and ",
                    subTitle: "Dobutamine",
                },
                usp3: {
                    title: "Under supervision of",
                    subTitle: "Cardiologists",
                },
            });
        }
        if (Lpslug.asPath.includes("/imaging/ultrasound")) {
            setTestname("ultrasound");
            setbanner({
                webBanner: UltrasoundWeb,
                mobileBanner: UltrasoundMobile,
            });
            setLp_ImagineFaq(Ultrasound);

            setUsp({
                usp1: {
                    title: "Radiation and ",
                    subTitle: "side-effects free imaging",
                },
                usp2: {
                    title: "3D and 4D",
                    subTitle: "scans",
                },
                usp3: {
                    title: "	Full compliant to ",
                    subTitle: "PNDT guidelines",
                },
            });
        }
        if (Lpslug.asPath.includes("/imaging/pet-scan")) {
            setTestname("PET Scan");
            setbanner({
                webBanner: PETScanWeb,
                mobileBanner: PETScanMobile,
            });
            setLp_ImagineFaq(Pet_scan);

            setUsp({
                usp1: {
                    title: "Expert cancer",
                    subTitle: " protocols for Diagnosis",
                },
                usp2: {
                    title: "Maintains",
                    subTitle: " FDG doses",
                },
                usp3: {
                    title: "Full time MD ",
                    subTitle: " Radiologists & Anesthetists are available",
                },
            });
        }
        if (Lpslug.asPath.includes("/imaging/mri-scan")) {
            setTestname("MRI Scan");
            setbanner({
                webBanner: mriWeb,
                mobileBanner: MRIMobile,
            });
            setLp_ImagineFaq(Mri_scan);

            setUsp({
                usp1: {
                    title: "Radiation and",
                    subTitle: "Side-effects free imaging",
                },
                usp2: {
                    title: "Upto 3.0",
                    subTitle: " Tesla MRI",
                },
                usp3: {
                    title: "  Open and standing ",
                    subTitle: "MRI for anti-claustrophobia",
                },
            });
        }
        if (Lpslug.asPath.includes("/imaging/ct-scan")) {
            setTestname("CT Scan");
            setbanner({
                webBanner: ctScanWebBanner,
                mobileBanner: ctScanMobileBanner,
            });
            setLp_ImagineFaq(Ct_scan);
            setUsp({
                usp1: {
                    title: "Lowest",
                    subTitle: "Radiation exposure",
                },
                usp2: {
                    title: "Upto",
                    subTitle: "128 slices",
                },
                usp3: {
                    title: "Faster time efficient ",
                    subTitle: "scanning available",
                },
            });
        }
        if (Lpslug.asPath.includes("/imaging/x-ray")) {
            setTestname("digital x-ray");
            setbanner({
                webBanner: XrayWeb,
                mobileBanner: XrayMobile,
            });
            setLp_ImagineFaq(X_rayFaq);
            setUsp({
                usp1: {
                    title: "Lowest Radiation ",
                    subTitle: "starting from 300mas",
                },
                usp2: {
                    title: "DR and CR",
                    subTitle: "machines",
                },
                usp3: {
                    title: "Female",
                    subTitle: "technicians",
                },
            });
        }
    }, [Lpslug.asPath]);

    const handelChangeSelect = (e) => {
        setCitySelect(e.target.value)
        setDisplayTable(true);
    };


    const getCenterList = () => {
        // if (centerListArray.length === 0) {
        //   dispatch(getCentersAction());
        // }

        alert("click")
    };

    return (
        <>
            <Script
                strategy="lazyOnload"
                id="my-script"
                type="application/ld+json"
                defer
            >
                {`{
                    "@context": "https://schema.org/",
                    "@type": "AggregateRating",
                    "itemReviewed": {
                    "@type": "Hospital",
                    "image": "https://redcliffelabs.com/static/media/logo-transparent.7a4badaf.png",
                    "name": "RedcliffeLabs.com",
                    
                    "telephone": "898 898 8787",
                    "address" : {
                        "@type": "PostalAddress",
                        "streetAddress": "H Block, Sector-63",
                        "addressLocality": "Noida",
                        "addressRegion": "UP",
                        "postalCode": "201301",
                        "addressCountry": "IN"
                    }
                    },
                    "ratingValue": "9",
                    "bestRating": "10",
                    "ratingCount": "4309"
                }`}
            </Script>

            <Script
                id="gtm-script"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `window.addEventListener("load", () => {
            (function (w, d, s, l, i) {
                w[l] = w[l] || [];
                w[l].push({
                'gtm.start': new Date().getTime(),
                event: 'gtm.js'
                });
                var f = d.getElementsByTagName(s)[0],
                j = d.createElement(s),
                dl = l != 'dataLayer' ? '&l=' + l : '';
                j.async = true;
                j.src =
                'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
                f.parentNode.insertBefore(j, f);
            })(window, document, 'script', 'dataLayer', 'GTM-TDC5Z5F');
            })`,
                }}
            />


            <div className={styles.imagineXray}>
                <div className={styles.newBannerSections}>
                    <div className={styles.childBaneer}>
                        <div className={styles.bannerLeft}>
                            <div className='d_flex w-100  h_100  posAbosulte d_JFE AIC'>
                                {banner !== "" ? (
                                    <img
                                        src={banner?.webBanner}
                                        style={{ width: "100%" }}
                                        className={styles.imgclass}
                                        // width={100}
                                        // height={320}

                                        alt="webBanner"
                                    />) : null}
                            </div>


                            <div className={styles.logo_phoneNumber}>
                                <img
                                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/39350684-4581-4a0d-b297-52fb3452aa93.webp"
                                    alt="logo"
                                    width={150}
                                    height={50}
                                />
                                <a className={`${styles.callBtn} text_white`} href="tel:+918988980101">
                                    <FaPhoneAlt /> 898 898 0101
                                </a>
                            </div>
                        </div>
                        <div className={styles.bannerRight} onClick={()=>setPopUpTimeout("600000")}>
                            <h1>{testname}</h1>
                            <p className={styles.offerPrice}>
                                {" "}
                                <img width={30} height={30} src={offer} alt="offerPer" />
                                Upto 50% off
                            </p>
                            <div className={styles.flexDiv}>
                                <div className={styles.uspsCard}>
                                    <img width={50} height={50} src={salary} alt="offerPer" />
                                    <p>Cost Effective</p>
                                </div>
                                <div className={styles.uspsCard}>
                                    <img width={50} height={50} src={healtCare} alt="offerPer" />
                                    <p>Cutting Edge</p>
                                </div>
                                <div className={styles.uspsCard}>
                                    <img width={50} height={50} src={uspn} alt="offerPer" />
                                    <p>Non Invasive</p>
                                </div>
                            </div>
                            <ImagineForm
                                // location={location} 

                                isImagine={true}
                                CityList={!cityLoading && CityList}
                            />
                        </div>
                    </div>
                </div>
                <div className={`${styles.bannerSection} ${styles.mobirl}`}>
                    <div className={styles.logo_phoneNumber}>
                        <img
                            width={150} height={50}
                            src="https://redcliffelabs.com/campaign/static/imagineLogo-b2f58055a6c5faa9203c57599660c238.webp"
                            alt="logo"
                        />
                        <a className={`${styles.callBtn} text_white`} href="tel:+918988980101">
                            <FaPhoneAlt /> 898 898 0101
                        </a>
                    </div>
                    <div className={styles.bannerRight}>
                        <h1>{testname}</h1>
                        <p className={styles.offerPrice}>
                            {" "}
                            <img
                                width={25} height={24}
                                src={offer} alt="offerPer" />
                            Upto 50% off
                        </p>
                        <div className={styles.flexDiv}>
                            <div className={styles.uspsCard}>
                                <img
                                    width={56}
                                    height={40}

                                    src={salary} alt="offerPer" />
                                <p>Cost Effective</p>
                            </div>
                            <div className={styles.uspsCard}>
                                <img
                                    width={50} height={50}
                                    src={healtCare} alt="offerPer" />
                                <p>Cutting Edge</p>
                            </div>
                            <div className={styles.uspsCard}>
                                <img
                                    width={50} height={50}
                                    src={uspn} alt="offerPer" />
                                <p>Non Invasive</p>
                            </div>
                        </div>
                    </div>
                    <div className={styles.mobilebanner} onClick={()=>setPopUpTimeout("600000")}>
                        <div className={styles.mobileFmily}>
                            {banner !== "" ? (<img
                                height={250}
                                width={400}
                                src={banner?.mobileBanner}
                                // src={banner?.webBanner?.src}

                                alt="doc" className={`${styles.docs} ${styles.imgclass}`} />) : null

                            }

                            {/* <div className="textContentXray">
                                <p style={{ textTransform: "capitalize" }}>{testname}</p>
                                <div className="parameterXray">
                                    <span>- Cost-Effective </span>
                                    <span>- Cutting-Edge</span>
                                    <span>- Non-Invasive</span>
                                </div>
                                <div className="discountPer">
                                    <img src={offer} alt="offerPer" />{" "}
                                    <span>
                                        Upto <strong>50% Off</strong>
                                    </span>
                                </div>
                            </div> */}
                        </div>
                        <div className={styles.bannerForm} onClick={()=>setPopUpTimeout("600000")}>
                            <LpForm
                                upload={true}
                                id={"form2"}
                                isImagine={true}
                                isLp={true}
                                CityList={!cityLoading && CityList}

                            />
                        </div>
                    </div>
                </div>
                <div className={styles.x_raySection}>
                    <h4>Redcliffe {testname}</h4>
                    <div className={styles.xrayDiv}>
                        <div className={styles.xrayCard}>
                            <div className='mx-1'>
                                <img
                                    height={!home ? 50 : 40}
                                    width={!home ? 50 : 40}

                                    src={accept} alt="correct" />
                            </div>

                            <div className={styles.xray_content}>
                                {" "}
                                <span>{usp?.usp1?.title}</span>
                                <small>{usp?.usp1?.subTitle}</small>
                            </div>
                        </div>
                        <div className={styles.xrayCard}>
                            <div className='mx-1'>
                                <img
                                    height={!home ? 50 : 40}
                                    width={!home ? 50 : 40}

                                    src={accept} alt="correct" />
                            </div>
                            <div className={styles.xray_content}>
                                {" "}
                                <span>{usp?.usp2?.title}</span>
                                <small>{usp?.usp2?.subTitle}</small>
                            </div>
                        </div>
                        <div className={styles.xrayCard}>
                            <div className='mx-1'>
                                <img
                                    height={!home ? 50 : 40}
                                    width={!home ? 50 : 40}

                                    src={accept} alt="correct" />
                            </div>
                            <div className={styles.xray_content}>
                                {" "}
                                <span>{usp?.usp3?.title}</span>
                                <small>{usp?.usp3?.subTitle}</small>
                            </div>
                        </div>
                    </div>
                </div>
                {/**imaging service */}
                <div className={styles.imaging_services}>
                    <div className={styles.imagingService_content}>
                        <div className={styles.imaging_top}>
                            <h4> Our Imaging Services</h4>
                            <span>All Imaging Services Under One Roof</span>
                        </div>
                        <div
                            className={
                                viewAll ? `${styles.viewAllTrue} ${styles.imaging_botom}` : `${styles.imaging_botom}`
                            }
                        >
                            {testname == "MRI Scan" ? null : (
                                <div className='cur_pointer'>
                                    <Link href="/gl/lp/imaging/mri-scan" passHref >

                                        <div className={styles.imagingX_card}>
                                            <div className={styles.img_box}>
                                                <img
                                                    height={50}
                                                    width={50}
                                                    src={mri} alt="service" />
                                            </div>
                                            <p>MRI Scan</p>
                                        </div>


                                    </Link>
                                </div>

                            )}

                            {testname == "PET Scan" ? null : (
                                <div className='cur_pointer'>
                                    <Link href="/gl/lp/imaging/pet-scan" passHref>
                                        <div className={styles.imagingX_card}>
                                            <div className={styles.img_box}>
                                                <img
                                                    height={50}
                                                    width={50}
                                                    src={ptscan} alt="service" />
                                            </div>
                                            <p>PET Scan</p>
                                        </div>
                                    </Link>
                                </div>
                            )}
                            {testname == "CT Scan" ? null : (
                                <div className='cur_pointer'>
                                    <Link href="/gl/lp/imaging/ct-scan" passHref>
                                        <div className={styles.imagingX_card}>
                                            <div className={styles.img_box}>
                                                <img
                                                    height={45}
                                                    width={55}
                                                    src={ctscan} alt="service" />
                                            </div>
                                            <p>CT Scan</p>
                                        </div>
                                    </Link>
                                </div>
                            )}

                            {testname == "ultrasound" ? null : (
                                <div className='cur_pointer'>
                                    <Link href="/gl/lp/imaging/ultrasound" passHref>
                                        <div className={styles.imagingX_card}>
                                            <div className={styles.img_box}>
                                                <img
                                                    height={50}
                                                    width={50}
                                                    src={ultraSound} alt="service" />
                                            </div>
                                            <p>Ultrasound</p>
                                        </div>
                                    </Link>
                                </div>
                            )}


                            {testname == "mammography" ? null : (
                                <div className='cur_pointer'>
                                    <Link href="/gl/lp/imaging/mammography" passHref>
                                        <div className={styles.imagingX_card}>
                                            <div className={styles.img_box}>
                                                <img
                                                    height={50}
                                                    width={50}
                                                    src={mamography} alt="service" />
                                            </div>
                                            <p>Mammography</p>
                                        </div>
                                    </Link>
                                </div>
                            )}

                            {testname == "echo scan" ? null : (
                                <div className='cur_pointer'>
                                    <Link href="/gl/lp/imaging/echo-scan" passHref>
                                        <div className={styles.imagingX_card}>
                                            <div className={styles.img_box}>
                                                <img
                                                    height={50}
                                                    width={50}
                                                    src={echo} alt="service" />
                                            </div>
                                            <p>ECHO</p>
                                        </div>
                                    </Link>
                                </div>
                            )}
                            {testname == "digital x-ray" ? null : (
                                <div className='cur_pointer'>
                                    <Link href="/gl/lp/imaging/x-ray" passHref>
                                        <div className={styles.imagingX_card}>
                                            <div className={styles.img_box}>
                                                <img
                                                    height={50}
                                                    width={50}
                                                    src={x_ray} alt="service" />
                                            </div>
                                            <p>X-Ray</p>
                                        </div>
                                    </Link>
                                </div>
                            )}
                            {testname == "TMT Scan" ? null : (
                                <div className='cur_pointer'>
                                    <Link href="/gl/lp/imaging/tmt-scan" passHref>
                                        <div className={styles.imagingX_card}>
                                            <div className={styles.img_box}>
                                                <img
                                                    height={50}
                                                    width={50}
                                                    src={TMT} alt="service" />
                                            </div>
                                            <p>Tmt-Scan</p>
                                        </div>
                                    </Link>
                                </div>
                            )}
                        </div>
                        <span className={styles.viewAll} onClick={() => setViewall(!viewAll)}>
                            View {viewAll ? "Less" : "All"}
                        </span>
                    </div>
                </div>
                {/**WHY REDCLIFEE IMAGING */}
                <div className={styles.why_imaging}>
                    <div className={styles.why_imaging_top_section}>
                        <h4>Why Redcliffe Imaging</h4>
                    </div>
                    <div className={styles.Why_imagingrow}>
                        <div className={styles.card}>
                            <img
                                height={50}
                                width={56}
                                src={network} alt="why" />
                            <div className={styles.XraycardContent}>
                                <h5>Largest network</h5>
                                <span>of high-quality imaging centres</span>
                            </div>
                        </div>

                        <div className={styles.card}>
                            <img
                                height={50}
                                width={50}
                                src={endtoend} alt="why" />
                            <div className={styles.XraycardContent}>
                                <h5>End To End Patient</h5>
                                <span>facilitation and assistance</span>
                            </div>
                        </div>
                        <div className={styles.card}>
                            <img
                                height={50}
                                width={56}
                                src={salary} alt="why" />
                            <div className={styles.XraycardContent}>
                                <h5>Most Affordable</h5>
                                <span>and transparent tests pricing</span>
                            </div>
                        </div>

                        <div className={styles.card}>
                            <img
                                height={50}
                                width={50}
                                src={surface1} alt="why" />
                            <div className={styles.XraycardContent}>
                                <h5>Accurate Reports</h5>
                                <span>from Accredited centres</span>
                            </div>
                        </div>
                    </div>
                </div>
                <Calltoaction />
                {/***HOW IT WORKS SECTION */}
                <div className={styles.how_itworks}>
                    <div className={styles.how_itworksContainer}>
                        <div className={styles.why_imaging_top_section}>
                            <h4>How it works</h4>
                        </div>
                        <p className={`${styles.howPara} `}>
                            <span>
                                Booking imaging appointments is hassle-free with Redcliffe
                                Imaging. &nbsp;
                            </span>
                            We make sure our patients get the convenient and the best
                            experience in booking imaging appointments and getting imaging
                            procedures done at affordable prices.
                        </p>
                        <div className={styles.toggleSection}>
                            <div className={styles.toggler_left}>
                                <span
                                    className={processImg == tableImg ? styles.activeStep : ""}
                                    onClick={() => {
                                        handelTablecontent(
                                            tableImg,
                                            "Accessibility & Affordability",
                                            "Redcliffe Imaging connects you to a health advisor who understands the imaging tests requirement and your condition to help you discover top-notch and advanced radiology services at affordable prices near you. By keeping the imaging services’ prices cost-effective, we make sure we are not compromising with the quality."
                                        );
                                    }}
                                >
                                    Step 1
                                </span>
                                <span
                                    className={processImg == Process2 ? styles.activeStep : ""}
                                    onClick={() => {
                                        handelTablecontent(
                                            Process2,
                                            "End to end facilitation",
                                            "Our most treasured resources are our experienced and skilled professionals who precisely manage patient facilitation throughout the booking to a seamless imaging study for the patients. t’s our pool of professional employees and their hand holding ensuring that the services are that of superior experience"
                                        );
                                    }}
                                >
                                    Step 2
                                </span>
                                <span
                                    className={processImg == process3 ? styles.activeStep : ""}
                                    onClick={() => {
                                        handelTablecontent(
                                            process3,
                                            "Quality & Timely Reports",
                                            "With prioritizing customer service, we endeavour to thrive on quality service and quick turnaround time (TAT) in terms of accuracy and reliability in reporting. We aim to provide radiology services of the uppermost quality that forms the very foundation of our brand."
                                        );
                                    }}
                                >
                                    Step 3
                                </span>
                            </div>
                            <div className={styles.toggler_right}>
                                <div className={styles.toggler_leftChild}>
                                    <img
                                        height={processImg == tableImg ? 90 : 150}
                                        width={processImg == tableImg ? 160 : 170}
                                        src={processImg}
                                        alt="desk"
                                    //    style={processImg == tableImg ? { width: "90%" } : ""}
                                    />
                                </div>
                                <div className={styles.toggler_rightChild}>
                                    <h5>{tabletitle}</h5>
                                    <span >{tablecontent}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.asssociatedCenters}>
                    <div className={styles.why_imaging_top_section}>
                        <h4>Our Associated Centers</h4>
                    </div>
                    <form>
                        <select
                            onChange={handelChangeSelect}
                            className={styles.selectDrop}
                            value={citySelectDrop}
                            style={{ color: "#2e2e2e" }}
                        >
                            <option value="" disabled selected hidden>
                                Select City Name
                            </option>
                            {!cityLoading && CityList && CityList.cities.map((val, index) => {
                                return (
                                    <option key={index} value={val}>{val}</option>
                                );
                            })
                            }
                        </select>
                    </form>

                    {centerLoading ? (
                        "loading"
                    ) : centerData && displayTable ? (
                        <div className={styles.selectTable}>
                            <table className={styles.centerTable}  >
                                <tr className={styles.tableRowHeading}>
                                    <th>Center Name</th>

                                    <th>Location</th>
                                </tr>
                                {centerData &&
                                    centerData.length > 0 ?
                                    centerData?.map((Values, index) => {
                                        return (
                                            <tr key={index}>
                                                <td>
                                                    {" "}
                                                    <p>{Values?.center?.name}</p>
                                                </td>

                                                <td>
                                                    {" "}
                                                    <p>
                                                        {Values?.address}
                                                    </p>
                                                </td>
                                            </tr>
                                        );
                                    }) : <h3 className='font_bold w-100'>NO Centers  Available yet</h3>}
                            </table>
                        </div>
                    ) : null}
                </div>
                <Featuredon />
                {/*FAQ S*/}
                <div className="FAQforLp container mx_auto my-3">
                    {Lp_ImagingFaq?.length > 0 && (
                        <h1 className="h1style headSize"> {!home ? "Frequently Asked Questions" : "FAQs"} </h1>
                    )}
                    {Lp_ImagingFaq?.length > 0 &&
                        Lp_ImagingFaq?.map((value, index) => (
                            <div key={index}>
                                <FaqAccorComponent value={value} />
                            </div>
                        ))}
                </div>
            </div>
            <PopUpNotificationModal number={number} time={popUpTimeout}/>
        </>

    )
}

export default ImagingLp