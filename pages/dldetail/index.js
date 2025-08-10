import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/legacy/image";

// CSS Files
import styles from "./dldetail.module.css";

// components
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import WhyRedcliffeImaging from "../../components/WhyRedcliffeImaging";
import GoogleReviews from "../../components/GoogleReviews";
import { getTestimonials } from "../../src/slice/HomePageSlice";

import {
  getCenterDetail,
  selectCenterdetail,
  getSubCenters,
  selectsubCenters,
  getCheapestPackages,
  selectcheapestPackages,
  getNearbyCenters,
  selectnearbyCenters,
} from "../../src/slice/DldetailSlice";
// Icons
import { BsChevronDown } from "react-icons/bs";

const Index = (props) => {
  const dispatch = useDispatch();

  const [screenwidth, setScreenwidth] = useState("");
  const [subcenters, setSubcenter] = useState([]);
  const [cheapPackage, setCheapPackage] = useState([]);
  const [finalCompleteObject, setFinalCompleteObject] = useState([]);
  const [newArry, setnewArry] = useState([]);

  const centerData = useSelector(selectCenterdetail);
  const subCentersList = useSelector(selectsubCenters);
  const cheapestPackagesList = useSelector(selectcheapestPackages);
  const nearbyCenterList = useSelector(selectnearbyCenters);






  useEffect(() => {
    setScreenwidth(screen.width);
    const data = {
      slug: "test-slug-slug",
    };
    dispatch(getCenterDetail(data));
  }, []);

  useEffect(() => {
    const data = {
      id: centerData?.center?.id,
    };
    if (data?.id) {
      dispatch(getSubCenters(data));
    }
  }, [centerData?.center?.id]);

  useEffect(() => {
    const data = {
      id: centerData?.id,
    };
    if (data.id) {
      dispatch(getCheapestPackages(data));
    }
  }, [centerData?.center?.id]);

  useEffect(() => {
    const data = {
      city: centerData?.location?.city_name,
    };
    if (data.city) {
      dispatch(getNearbyCenters(data));
    }
  }, [centerData]);

  // useEffect(() => {
  //   props?.getImagingCenter(props?.match?.params?.slug);
  //   function updateSize() {
  //     if (typeof window !== "undefined") {
  //       setWidth(window.screen.width);
  //     }
  //   }
  //   window.addEventListener("resize", updateSize);
  //   updateSize();
  //   return () => window.removeEventListener("resize", updateSize);
  // }, []);

  useEffect(() => {
    subCentersList &&
      subCentersList?.map((item) => {
      
        
      });
    setSubcenter(subCentersList);
  }, [subCentersList]);

  // useEffect(() => {
  //   props?.getNearbyCities(city);
  // }, [city]);

  useEffect(() => {
    if (props?.centerData?.center?.id) {
      props?.getSubCenterFromId(props?.centerData?.center?.id);
    }
  }, [props?.centerData?.center?.id]);

  useEffect(() => {
    if (cheapPackage.includes(cheapestPackagesList)) {
    } else {
      if (cheapestPackagesList?.length > 0) {
        cheapPackage.push(cheapestPackagesList);
      }
    }
  }, [cheapestPackagesList]);

  // useEffect(() => {
  //   subcenters?.forEach((center) => {
  //     cheapPackage?.forEach((pack) => {
  //       if (center?.id == parseInt(pack && pack[0]?.center_address_id)) {
  //         newArry?.push({
  //           ...center,
  //           cheapPackage: pack && pack[1] && pack[1]?.packages,
  //         });
  //       }
  //     });
  //   });
  //   const uniqueList = newArry.filter(
  //     (v, i, a) => a.findIndex((v2) => v2.id === v.id) === i
  //   );
  //   setFinalCompleteObject(uniqueList);
  // }, [subcenters, cheapPackage, cheapestPackagesList]);

  useEffect(() => {
    dispatch(getTestimonials());
  }, []);

  const testimonialData = useSelector(
    (state) => state.homepageSlice.testimonials
  );

  return (
    <>
      <Header />

      {/* Section 1 */}

      <div className={`${styles.dldetail_sec1} container`}>
        <div className={styles.dldetail_sec1Discountdiv}>
          <p className={styles.dldetail_sec1DiscountText}>
            Get {centerData?.discount}% Off
          </p>
          <p className={styles.dldetail_sec1InstituteName}>
            At {centerData?.center?.name}
          </p>
          <p className={styles.dldetail_sec1BookText}>Book Appointment Now</p>
        </div>

        <div className={styles.dldetail_sec1Img}>
          <Image
            src={
              screenwidth < 720
                ? "https://staticcdn.redcliffelabs.com/media/gallary-file/None/ad61f293-b6ba-42ba-acf2-720882e3c945.png"
                : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/98ec2928-2417-4daa-943f-353e996831c5.png"
            }
            width={screenwidth < 720 ? screenwidth - 20 : 1230}
            height={screenwidth < 720 ? 700 : 450}
            alt="banners"
          />
          <span className={styles.discountText}>{centerData?.discount}%</span>
          <span className={styles.centerNameText}>
            {centerData?.center?.name}
          </span>
        </div>

        <div className={styles.dldetail_sec1Text}>
          <p className={styles.dldetail_heading}>
            {centerData?.center?.name},{centerData?.location?.area},
            {centerData?.location?.display_name}
          </p>
          <p className={styles.dldetail_para}>{centerData?.introduction}</p>
        </div>
      </div>

      {/* Section 2 */}

      <div className={styles.dldetail_bgc}>
        <div className={`${styles.dldetail_sec2} container`}>
          <p className={styles.dldetail_heading}>Services :</p>
          <div className={styles.dldetail_sec2Cards}>
            {centerData?.services?.includes("MRI") ? (
              <div className={styles.dldetail_sec2Card}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/beb692c8-c337-4161-8704-91f4f9aa9791.png"
                  alt="card icon"
                  width={138}
                  height={105}
                />
                <p className={styles.dldetail_sec2CardHeading}>MRI Scan</p>
              </div>
            ) : null}

            {centerData?.services?.includes("CT") ? (
              <div className={styles.dldetail_sec2Card}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a602bf88-e684-4a79-9b96-897879b8168a.png"
                  alt="card icon"
                  width={138}
                  height={105}
                />
                <p className={styles.dldetail_sec2CardHeading}>CT Scan</p>
              </div>
            ) : null}

            {centerData?.services?.includes("USG") ? (
              <div className={styles.dldetail_sec2Card}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c04a56df-8f30-4ae2-a757-f776bdf6f3d0.png"
                  alt="card icon"
                  width={138}
                  height={105}
                />
                <p className={styles.dldetail_sec2CardHeading}>Ultrasound</p>
              </div>
            ) : null}

            {centerData?.services?.includes("XRay") ? (
              <div className={styles.dldetail_sec2Card}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/636a36fb-840e-4f7f-afed-332a1d77d065.png"
                  alt="card icon"
                  width={138}
                  height={105}
                />
                <p className={styles.dldetail_sec2CardHeading}>X-Ray</p>
              </div>
            ) : null}
          </div>
          <p className={styles.dldetail_para}>
            Book tests and avail {centerData?.discount}% Off on several tests.
            By scheduling your appointment according to your preference, we help
            you in reducing long waiting times and make your experience
            hassle-free and convenient.
          </p>
        </div>
      </div>

      {/* Section 3 */}

      <div className={`${styles.dldetail_sec3} container`}>
        <p className={styles.dldetail_heading}>
          You can avail services and discounts at our following branches:
        </p>

        <div className={styles.dldetail_sec3Para}>
          {subCentersList?.length > 0
            ? subCentersList?.map((item) => {
                return (
                  <>
                    <div className={styles.dldetail_sec3Item}>
                      <Image
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/677306bb-5e8a-497b-8815-533e8d3db50a.png"
                        alt="Check Mark Icon"
                        width={25}
                        height={18}
                      />
                      <p>
                        {item?.center?.name}, {item?.location?.area}
                      </p>
                    </div>
                  </>
                );
              })
            : null}
        </div>
      </div>

      {/* Section 4 */}

      <div className={`${styles.dldetail_bgc} ${styles.dldetail_bgcMobile}`}>
        <div className={`${styles.dldetail_sec4} container`}>
          <div className={styles.dldetail_sec4Img}>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/20bce58a-1c96-4d13-b721-f5d048545276.png"
              alt="Big Check Mark Icon"
              width={80}
              height={80}
            />
            <p className={styles.dldetail_sec4Text}>Book an Appointment now!</p>
          </div>

          <div className={styles.dldetail_sec4Btns}>
            <button
              className={styles.dldetail_sec4Btn1}
              onClick={() => {
                onOpenModal();
              }}
            >
              REQUEST A CALLBACK
            </button>
            <a className={styles.dldetail_sec4Btn2} href="tel:+91 898 898 0101">
              898 898 0101
            </a>
          </div>
        </div>
      </div>

      {/* Section 5 */}

      <div className={`${styles.dldetail_sec5} container`}>
        <WhyRedcliffeImaging />
      </div>

      {/* Section 6 */}

      <div className={styles.dldetail_bgc6}>
        <div className={`${styles.dldetail_sec6} container`}>
          <p className={styles.dldetail_sec6Heading}>
            Benefits of booking tests through Redcliffe Imaging
          </p>
          <ul className={styles.dldetail_sec6List}>
            <li className={styles.dldetail_sec6Listitem}>
              Avail a {centerData?.discount}% discount at{" "}
              {centerData?.center?.name}
            </li>
            <li className={styles.dldetail_sec6Listitem}>
              Complete assistance right from booking an appointment until final
              reports delivery
            </li>
            <li className={styles.dldetail_sec6Listitem}>
              Avail radiology services at 2 {centerData?.center?.name}
            </li>
            <li className={styles.dldetail_sec6Listitem}>
              Skilled radiologists and expert customer care service
            </li>
          </ul>
        </div>
      </div>

      {/* Section 7 */}

      <div className={`${styles.dldetail_sec7} container`}>
        <p className={styles.dldetail_heading}>
          {centerData?.center?.name} – {centerData?.location?.display_name}’s
          most sought-after imaging lab
        </p>

        <p className={styles.dldetail_para}>
          {centerData?.tagline_description}
        </p>

        <div className={styles.dldetail_sec3Para}>
          <p className={styles.dldetail_sec7ListHeading}>
            Key Radiology Tests at {centerData?.center?.name}
          </p>
          {centerData?.services?.length > 0
            ? centerData?.services?.map((item) => {
                return (
                  <>
                    <div className={styles.dldetail_sec3Item}>
                      <Image
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/677306bb-5e8a-497b-8815-533e8d3db50a.png"
                        alt="Check Mark Icon"
                        width={25}
                        height={18}
                      />
                      <p>{item}</p>
                    </div>
                  </>
                );
              })
            : null}
        </div>

        <div className={styles.dldetail_sec7Text1}>
          <p className={styles.dldetail_heading}>
            Location Of {centerData?.center?.name}
          </p>

          <p className={styles.dldetail_para}>
            {centerData?.Location_of_center_brief}
          </p>
        </div>

        <div>
          <p className={styles.dldetail_heading}>
            Cost of imaging procedures at {centerData?.center?.name}
          </p>

          <p className={styles.dldetail_para}>
            {centerData?.Cost_of_services_brief}
          </p>
        </div>
      </div>

      {/* Section 8 */}

      {finalCompleteObject?.length > 0
        ? finalCompleteObject?.map((item) => {
            return (
              <>
                <div className={styles.dldetail_bgc}>
                  <div className={`${styles.dldetail_sec8} container`}>
                    <table className={styles.dldetailTable}>
                      <caption className={styles.dldetail_heading}>
                        {item?.center?.name}
                      </caption>
                      <tr>
                        <th>
                          Medical tests at {item?.center?.name},
                          <br /> {item?.location?.area}
                        </th>
                        <th>
                          Cost of procedures
                          <br /> through
                          <br /> Redcliffe Labs
                        </th>
                      </tr>
                      {item?.cheapPackage &&
                        item?.cheapPackage.map((para, index) => {
                          return (
                            <>
                              <tr>
                                <td>{para?.package_type}</td>
                                <td>{para?.package_price}</td>
                              </tr>
                            </>
                          );
                        })}

                      <tr className={styles.viewMore_tr}>
                        <td>
                          <div className={styles.viewMore_trDiv}>
                            <span>View more</span> <BsChevronDown />
                          </div>
                        </td>
                      </tr>
                    </table>
                  </div>
                </div>
              </>
            );
          })
        : null}

      <div className={`${styles.btnContainer} container`}>
        <button className={styles.dldetail_sec9Btn}>View More Centers</button>
      </div>

      {/* Section 10 */}

      <div className={styles.dldetail_bgc}>
        <div className={`${styles.dldetail_sec10} container`}>
          <GoogleReviews props={testimonialData} bgColor="#F5F5F5" />
        </div>
      </div>

      {/* Section 11 */}

      <div className={`${styles.dldetail_sec11} container`}>
        <p className={styles.dldetail_heading}>Nearby Centers</p>
        {nearbyCenterList?.length > 0
          ? nearbyCenterList?.map((item) => {
              return (
                <>
                  <ul>
                    <li>
                      <a onClick={() => pushPage(item.slug)}>
                        {item?.center?.name}
                      </a>
                    </li>
                  </ul>
                </>
              );
            })
          : null}
      </div>

      <Footer />
    </>
  );
};

export default Index;
