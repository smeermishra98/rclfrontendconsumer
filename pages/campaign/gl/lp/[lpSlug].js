import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { FaPhoneAlt } from "react-icons/fa";
import { usePagedetailsQuery } from "../../../../src/services/imagingApi"
import { useGetCityListQuery, useGetAvailableCentersQuery } from "../../../../src/services/getCityApi"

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
import Image from 'next/legacy/image';
import accept from "./assets/accept.png";
import mri from "./assets/mri.png";
import surface1 from "./assets/surface1.png";

import tableImg from "./assets/device.png";
import network from "./assets/global-network.png";
import offer from "./assets/offer.png";
import ptscan from "./assets/ctscanImg.png";
import ctscan from "./assets/Outline-1.png";
import ultraSound from "./assets/phone.png";
import healtCare from "./assets/healtCare.png";
import uspn from "./assets/uspn.png"
import mamography from "./assets/mammography.png";
import endtoend from "./assets/Outline.png";
import echo from "./assets/soundAssi.png";
import x_ray from "./assets/x-ray.png";
import TMT from "./assets/TMT.png";
import salary from "./assets/salary.png";
import Process2 from "./assets/process2.png";
import process3 from "./assets/process3.png";
import Link from 'next/link';

import styles from "./ImaginLp.module.css"
import mamographyBanner from "./assets/banner/MammographyWeb.webp";
import mamographyMobile from "./assets/banner/MammographyMobile.webp";

import ctScanWebBanner from "./assets/banner/CTScanWeb.webp";
import ctScanMobileBanner from "./assets/banner/CTScanMobile.webp";

import mriWeb from "./assets/banner/MRIWeb.webp";
import MRIMobile from "./assets/banner/MRIMobile.webp";

import PETScanWeb from "./assets/banner/PETScanWeb.webp";
import PETScanMobile from "./assets/banner/PETScanMobile.webp";

import UltrasoundWeb from "./assets/banner/UltrasoundWeb.webp";
import UltrasoundMobile from "./assets/banner/UltrasoundMobile.webp";

import eco_web from "./assets/banner/EchoWeb.webp";
import eco_mob from "./assets/banner/EchoMobile.webp";

import XrayWeb from "./assets/banner/XrayWeb.webp";
import XrayMobile from "./assets/banner/XrayMobile.webp";

import tmtWeb from "./assets/banner/TMTWeb.webp";
import tmtMob from "./assets/banner/TMTMobile.webp";
import ImagineForm from '../../../../components/Lpcomponent/imagineComponent/ImagineForm';
function ImagingLp(props) {

    const [reset, setReset] = useState(false);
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
        setViewall(false)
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

        if (Lpslug.asPath.includes("/lp/mammography")) {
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
        if (Lpslug.asPath.includes("/lp/tmt-scan")) {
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
        if (Lpslug.asPath.includes("/lp/echo-scan")) {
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
        if (Lpslug.asPath.includes("/lp/ultrasound")) {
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
        if (Lpslug.asPath.includes("/lp/pet-scan")) {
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
        if (Lpslug.asPath.includes("/lp/mri-scan")) {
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
        if (Lpslug.asPath.includes("/lp/ct-scan")) {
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
        if (Lpslug.asPath.includes("/lp/x-ray")) {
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
            <div className={styles.imagineXray}>
                <div className={styles.newBannerSections}>
                    <div className={styles.childBaneer}>
                        <div className={styles.bannerLeft}>
                            <div className='d_flex w-100 d_JFE AIC'>
                                {banner !== "" ? (
                                    <Image
                                        src={banner?.webBanner?.src}

                                        className={styles.imgclass}
                                        // width={100}
                                        // height={320}
                                        layout="fill"
                                        alt="webBanner"
                                    />) : null}
                            </div>


                            <div className={styles.logo_phoneNumber}>
                                <Image
                                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/39350684-4581-4a0d-b297-52fb3452aa93.webp"
                                    alt="logo"
                                    width={ 150}
                                    height={50}
                                />
                                <a className={`${styles.callBtn} text_white`} href="tel:+918988980101">
                                    <FaPhoneAlt /> 898 898 0101
                                </a>
                            </div>
                        </div>
                        <div className={styles.bannerRight}>
                            <h1>{testname}</h1>
                            <p className={styles.offerPrice}>
                                {" "}
                                <Image width={30} height={30} src={offer} alt="offerPer" />
                                Upto 50% off
                            </p>
                            <div className={styles.flexDiv}>
                                <div className={styles.uspsCard}>
                                    <Image width={50} height={50} src={salary} alt="offerPer" />
                                    <p>Cost Effective</p>
                                </div>
                                <div className={styles.uspsCard}>
                                    <Image width={50} height={50} src={healtCare} alt="offerPer" />
                                    <p>Cutting Edge</p>
                                </div>
                                <div className={styles.uspsCard}>
                                    <Image width={50} height={50} src={uspn} alt="offerPer" />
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
                        <Image
                            width={home ? 100 : 150} 
                            height={home ? 30: 50}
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
                            <Image
                                width={25} height={24}
                                src={offer} alt="offerPer" />
                            Upto 50% off
                        </p>
                        <div className={styles.flexDiv}>
                            <div className={styles.uspsCard}>
                                <Image
                                    width={56}
                                    height={40}

                                    src={salary} alt="offerPer" />
                                <p>Cost Effective</p>
                            </div>
                            <div className={styles.uspsCard}>
                                <Image
                                    width={50} height={50}
                                    src={healtCare} alt="offerPer" />
                                <p>Cutting Edge</p>
                            </div>
                            <div className={styles.uspsCard}>
                                <Image
                                    width={50} height={50}
                                    src={uspn} alt="offerPer" />
                                <p>Non Invasive</p>
                            </div>
                        </div>
                    </div>
                    <div className={styles.mobilebanner}>
                        <div className={styles.mobileFmily}>
                            {banner !== "" ? (<Image
                                height={250}
                                width={400}
                                src={banner?.mobileBanner?.src}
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
                                    <Image src={offer} alt="offerPer" />{" "}
                                    <span>
                                        Upto <strong>50% Off</strong>
                                    </span>
                                </div>
                            </div> */}
                        </div>
                        <div className={styles.bannerForm}>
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
                                <Image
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
                                <Image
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
                                <Image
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
                                <Link href="/campaign/gl/lp/mri-scan" passHref >

                                    <div className={styles.imagingX_card}>
                                        <div className={styles.img_box}>
                                            <Image
                                                height={50}
                                                width={50}
                                                src={mri} alt="service" />
                                        </div>
                                        <p>MRI Scan</p>
                                    </div>


                                </Link>
                            )}

                            {testname == "PET Scan" ? null : (
                                <Link href="/campaign/gl/lp/pet-scan" passHref>
                                    <div className={styles.imagingX_card}>
                                        <div className={styles.img_box}>
                                            <Image
                                                height={50}
                                                width={50}
                                                src={ptscan} alt="service" />
                                        </div>
                                        <p>PET Scan</p>
                                    </div>
                                </Link>
                            )}
                            {testname == "CT Scan" ? null : (
                                <Link href="/campaign/gl/lp/ct-scan" passHref>
                                    <div className={styles.imagingX_card}>
                                        <div className={styles.img_box}>
                                            <Image
                                                height={45}
                                                width={55}
                                                src={ctscan} alt="service" />
                                        </div>
                                        <p>CT Scan</p>
                                    </div>
                                </Link>
                            )}

                            {testname == "ultrasound" ? null : (
                                <Link href="/campaign/gl/lp/ultrasound" passHref>
                                    <div className={styles.imagingX_card}>
                                        <div className={styles.img_box}>
                                            <Image
                                                height={50}
                                                width={50}
                                                src={ultraSound} alt="service" />
                                        </div>
                                        <p>Ultrasound</p>
                                    </div>
                                </Link>
                            )}

                            {testname == "mammography" ? null : (
                                <Link href="/campaign/gl/lp/mammography" passHref>
                                    <div className={styles.imagingX_card}>
                                        <div className={styles.img_box}>
                                            <Image
                                                height={50}
                                                width={50}
                                                src={mamography} alt="service" />
                                        </div>
                                        <p>Mammography</p>
                                    </div>
                                </Link>
                            )}

                            {testname == "echo scan" ? null : (
                                <Link href="/campaign/gl/lp/echo-scan" passHref>
                                    <div className={styles.imagingX_card}>
                                        <div className={styles.img_box}>
                                            <Image
                                                height={50}
                                                width={50}
                                                src={echo} alt="service" />
                                        </div>
                                        <p>ECHO</p>
                                    </div>
                                </Link>
                            )}
                            {testname == "digital x-ray" ? null : (
                                <Link href="/campaign/gl/lp/x-ray" passHref>
                                    <div className={styles.imagingX_card}>
                                        <div className={styles.img_box}>
                                            <Image
                                                height={50}
                                                width={50}
                                                src={x_ray} alt="service" />
                                        </div>
                                        <p>X-Ray</p>
                                    </div>
                                </Link>
                            )}
                            {testname == "TMT Scan" ? null : (
                                <Link href="/campaign/gl/lp/tmt-scan" passHref>
                                    <div className={styles.imagingX_card}>
                                        <div className={styles.img_box}>
                                            <Image
                                                height={50}
                                                width={50}
                                                src={TMT} alt="service" />
                                        </div>
                                        <p>Tmt-Scan</p>
                                    </div>
                                </Link>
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
                        <div className={`d_flex  ${home ? "w_80 mx-1 d_JSF":" d_JCC" }    AIS`}>
                                <div className='d_flex  '>
                                    <Image
                                        height={home ? 30 : 50}
                                        width={home ? 30 : 56}
                                        src={network} alt="why" />
                                </div>
                                <div className={styles.XraycardContent}>
                                    <h5>Largest network</h5>
                                    <span>of high-quality imaging centres</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.card}>
                        <div className={`d_flex  ${home ? "w_80 mx-1 d_JSF":" d_JCC" }    AIS`}>
                                <div className='d_flex  '>
                                    <Image
                                        height={home ? 30 : 50}
                                        width={home ? 30 : 56}
                                        src={endtoend} alt="why" />
                                </div>
                                <div className={styles.XraycardContent}>
                                    <h5>End To End Patient</h5>
                                    <span>facilitation and assistance</span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.card}>

                        <div className={`d_flex  ${home ? "w_80 mx-1 d_JSF":" d_JCC" }    AIS`}>
                                <div className='d_flex  '>
                                    <Image
                                        height={home ? 30 : 50}
                                        width={home ? 30 : 56}
                                        src={salary} alt="why" />
                                </div>
                                <div className={styles.XraycardContent}>
                                    <h5>Most Affordable</h5>
                                    <span>and transparent tests pricing</span>
                                </div>
                            </div>
                        </div>

                        <div className={`${styles.card}   d_JCC`}>
                            <div className={`d_flex  ${home ? "w_80":"" }   d_JFS AIS`}>
                                <div className='d_flex my-1 '>
                                    <Image
                                        height={home ? 30 : 50}
                                        width={home ? 30 : 50}
                                        src={surface1} alt="why" />
                                </div>

                                <div className={`${styles.XraycardContent} `}>
                                    <h5>Accurate Reports</h5>
                                    <span>from Accredited centres</span>
                                </div>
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
                                    <Image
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
                            <option value="" disabled selected>
                                Select City Name
                            </option>
                            {!cityLoading && CityList.cities.map((val, index) => {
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
                                    }) : <h3 className='font_bold d_flex d_JCC w-100'>NO Centers  Available yet</h3>}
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
        </>

    )
}

export default ImagingLp