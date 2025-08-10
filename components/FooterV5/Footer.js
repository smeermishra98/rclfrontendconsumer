import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import { getCity } from "../../src/slice/citySlice";
import { AiOutlineInstagram } from "react-icons/ai";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import LocateNearLab from "../homepageV5/LocateNearLab/LocateNearLab";
import styles from "./Footer.module.css";
import XLogo from "../../assets/svg/xLogo.svg";
import axios from "axios";

const Footer = (labCityData) => {
  const router = useRouter();
  const [data, setdata] = useState([]);

  const getCmsData = async () => {
    const options = {
      headers: {
        Authorization: `bearer ${process.env.CMS_TOKEN_BC}`,
      },
    };
    const res = await axios.get(
      `${process.env.CMS_URL}/api/usp-datas`,
      options
    );
    return res;
  };

  useEffect(() => {
    if (!labCityData?.labCityData) {
      getCmsData().then((data) => {
        setdata(data);
      });
    }
  }, []);

  const numberLabCity =
    labCityData?.labCityData ?? data?.data?.data[0]?.attributes;

  return (
    <footer
      className={styles.MainFooterWrapper}
      style={{
        marginTop:
          router.pathname === "/[city]/package/[PackageName]" ||
          router.pathname === "/[city]/tests/[testName]"
            ? "0px"
            : "0",
      }}
    >
      <div className="main-container">
        <div className={styles.Footer_Wrapper_one}>
          <div className={styles.desc_div}>
            <Link href="/">
              <div className={styles.Footer_logo}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d0589736-ba00-4981-8486-2ebab9f1d68d.png"
                  alt="redcliffelabs logo"
                  width={129}
                  height={40}
                />
              </div>
            </Link>
            <div className={styles.desc}>
              <p>
              {`Redcliffe Labs is India's fastest growing omnichannel Pan India diagnostics service provider having its services in ${numberLabCity?.cities} cities through a network of ${numberLabCity?.labs} owned advanced labs and ${numberLabCity?.collection_center} Collection Centers powered by home sample collection across India. We are on a mission to provide quality healthcare services at affordable rates making diagnostics easily accessible and convenient to one and all.`}
              </p>
            </div>
          </div>
          <div className={styles.quick_links_div}>
            <p className={styles.footer_headings_h2}>Quick Links</p>
            <ul className={styles.links} style={{ listStyleType: "none" }}>
              <li className={""}>
                <Link href="/strategic-alliance" className={styles.anchor}>
                  Partner With Us
                </Link>
              </li>
              <li className={""}>
                <Link href="/faq" className={styles.anchor}>
                  FAQs
                </Link>
              </li>
              <li className={""}>
                <Link href="/about-us" className={styles.anchor}>
                  About Us
                </Link>
              </li>
              <li className={""}>
                <Link href="/lab-centre-network" className={styles.anchor}>
                  Our Labs
                </Link>
              </li>
              <li className={""}>
                <a
                  href="https://redcliffelabs.com/imaging"
                  className={styles.anchor}
                >
                  Redcliffe Imaging
                </a>
              </li>

              <li className={""}>
                <a href="https://redcliffelabs.com/esg" className={styles.anchor}>
                ESG Practices
                </a>
              </li>
              <li className={""}>
                <a href="https://redcliffelabs.com/centre/" className={styles.anchor}>
                Collection Centres
                </a>
              </li>
            </ul>
          </div>
          <div className={styles.follow_us}>
            <p className={styles.footer_headings_h2}>Follow us on</p>
            <div className={styles.followUs__icon}>
              <a
                href="https://www.instagram.com/redcliffelabs/"
                target="_blank"
                rel="noreferrer"
              >
                <AiOutlineInstagram />
              </a>
              <a
                href="https://www.facebook.com/RedcliffeLabs/"
                target="_blank"
                rel="noreferrer"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://twitter.com/redcliffelab"
                target="_blank"
                rel="noreferrer"
                className={styles.followUs__icon__twitter}
              >
                {/* need to replace with react icon when it'll be available and will remove the related css*/}
                <XLogo />
              </a>
              <a
                href="https://www.linkedin.com/company/redcliffe-labs/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://www.youtube.com/c/RedcliffeLabs"
                target="_blank"
                rel="noreferrer"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
          <div className={styles.contact}>
            <p className={styles.footer_headings_h2}>Connect with us</p>
            <div className={styles.contactUs_icon}>
              <div className={`${styles.contact_Icons_Div} link`}>
                <a
                  href="mailto:care@redcliffelabs.com"
                  className={styles.contect_us_link}
                >
                  <FiMail color="#fff" />
                </a>
                <a
                  href="mailto:care@redcliffelabs.com"
                  className={`${styles.contact_desc} ${styles.anchor}`}
                >
                  care@redcliffelabs.com
                </a>
              </div>

              <div className={`${styles.contact_Icons_Div} link`}>
                <a href="tel:+918988980606" className={styles.contect_us_link}>
                  <FiPhone color="#fff" />
                </a>

                <a
                  href="tel:+918988980606"
                  className={`${styles.contact_desc} ${styles.anchor}`}
                >
                  898 898 0606
                </a>
              </div>

              <div className={styles.contact_Icons_Div}>
                <span className={styles.contect_us_link}>
                  <HiOutlineLocationMarker
                    color="#fff"
                    style={{ cursor: "default" }}
                  />
                </span>
                <span
                  className={styles.contact_desc}
                  style={{ cursor: "default" }}
                >
                  Corporate Address: H 55, Electronic City, H Block, Sector 63,
                  Noida, Uttar Pradesh 201301
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.Footer_Wrapper_two}>
          <div className={styles.nabl_main}>
            <div className={styles.nabl_div}>
              <div className={styles.nabl_div_logo}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/af08a30a-80d3-4204-b657-4ca32a71eca2.png"
                  alt="redcliffelabs logo"
                  width={48}
                  height={48}
                />
              </div>
              <div className={styles.nabl_div_desc}>
                <p>
                  We are NABL compliant with a motto for “exceptional customer
                  service”
                </p>
              </div>
            </div>
            <p className={styles.nabl_bottom_desc}>
              The Content on this website is{" "}
              <a
                href="https://www.dmca.com/Protection/Status.aspx?ID=1b99e4c6-1519-4b52-b455-ec7671f343f9&cdnrdr=1&refurl=https://redcliffelabs.com/"
                title="DMCA.com Protection Status"
                className={`${styles.dmca} dmca-badge`}
                target="_blank"
                rel="noreferrer"
              >
                DMCA{" "}
              </a>
              protected
            </p>
          </div>
          <div className={styles.find_lab_div}>
            <LocateNearLab />
          </div>
        </div>
        <div className={styles.Footer_Wrapper_three}>
          <div className={styles.copy_write}>
            <p className={styles.para_bottom}>Redcliffe labs</p>
            <p className={styles.para_bottom}>
              © 2024. All rights reserved.
            </p>
          </div>
          <div className={styles.terms_policy}>
            <Link href="/privacy-policy" className={styles.para_bottom}>
              Privacy Policy
            </Link>
            <br />
            <Link href="/terms-of-use" className={styles.para_bottom}>
              Terms & Condition
            </Link>
          </div>
        </div>
        <div className={styles.Footer_Wrapper_four}>
          <p>
            Disclaimer: As per &#34;Pre-Natal Diagnostic Techniques (Regulation
            and prevention of <br /> Misuse) Act, 1994&#34;, our labs strictly
            does not determine the sex of the fetus.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;