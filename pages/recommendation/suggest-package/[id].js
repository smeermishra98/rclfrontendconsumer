import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import styles from "./suggest.module.css";
import { useSelector, useDispatch } from "react-redux";
import { useDeviceType } from "../../../customHooks";
import Header from "../../../components/HeaderV5/Header";
import Footer from "../../../components/FooterV5/Footer";
import { getIndividualMember } from "../../../src/slice/userSlice";
import MobileTitleBarV2 from "../../../components/MobileTitleBarV2";
import { PackageCard } from "../../../components/homepageV5/PackagesCarousel/PackagesCarousel";
import { BiChevronDown, BiChevronUp, BiChevronRight } from "react-icons/bi";
import Loader from "../../../components/Loader/Loader";
import { PrefixApiBeta, PrefixApi } from "../../../src/slice/PrefixApi";
import { useCart } from "../../../src/providers/cart";
import BottomNavBarMobile from "../../../components/BottomNavBarMobileV2/BottomNavBarMobileV2";
import PackShimmerCard from "../../../components/homepageV5/PackShimmerCard/PackShimmerCard";
import CartBottomStripe from "../../../components/search-v5/SearchMobile/CartBottomStripe/CartBottomStripe";
// for desktop
import PersonSearch from "../../../assets/svg/person_search.svg";
import StethoScope from "../../../assets/svg/stethoscope.svg";
import GroupsPerson from "../../../assets/svg/groups_person.svg";
// for mobile
import PersonSearchMob from "../../../assets/svg/person_search_mob.svg";
import StethoScopeMob from "../../../assets/svg/stethoscope_mob.svg";
import GroupsPersonMob from "../../../assets/svg/groups_person_mob.svg";

const SuggestPackage = ({ memberId }) => {
  const router = useRouter();
  const deviceType = useDeviceType();
  const dispatch = useDispatch();
  const { cart, addMembersToPackage } = useCart();

  const [recPackages, setRecPackages] = useState([]);
  const [alterPackages, setAlterPackages] = useState([]);

  const [loadingRec, setLoadingRec] = useState(true);
  const [loadingAlt, setLoadingAlt] = useState(true);
  const [alternatePacagesDrawer, setAlternatePacagesDrawer] = useState(false);

  const { individualMember, individualMemberLoading } = useSelector(
    (state) => state.user
  );
  const city = useSelector((state) => state.city.citySelect);

  const fetchRecommendedPackageData = (slug) => {
    axios
      .get(`${PrefixApiBeta}core/packages/data?slug=${slug}&city=${city}`)
      .then((res) => {
        setRecPackages(res?.data?.results[0]);
        setLoadingRec(false);
      })
      .catch((err) => {});
  };

  const fetchAlternatePackageData = async (slugField) => {
    let slugArray = slugField?.split(",");

    let packagePromiseArr = [];

    for (let i = 0; i < slugArray?.length; i++) {
      let res = axios.get(
        `${PrefixApiBeta}core/packages/data?slug=${slugArray[i]}&city=${city}`
      );
      packagePromiseArr.push(res);
    }

    Promise.all(packagePromiseArr).then((values) => {
      setAlterPackages(
        values.map(({ data }) => {
          return data;
        })
      );
      setLoadingAlt(false);
    });
  };

  const fetchPackagesData = () => {
    let key = router?.query?.key;
    setLoadingRec(true);
    setLoadingAlt(true);

    const packageKeyPromise = new Promise((resolve, reject) => {
      if (key) {
        axios
          .get(`${PrefixApi}blog/rec-package-question/?key=${key}`)
          .then((res) => {
            resolve(res?.data?.results[0]);
          });
      }
    });

    packageKeyPromise.then((res) => {
      fetchRecommendedPackageData(res?.value_one);
      fetchAlternatePackageData(res?.value_two);
    });
  };

  const handleToggleArrow = () => {
    if (deviceType === "mobile") {
      setAlternatePacagesDrawer(!alternatePacagesDrawer);
    }
    //handle GA events for alternate package toggle btn in package selector
    window.gtag("event", "pkg_alt_open", {
      page_title: "Package Selector",
    });
  };

  const handleEditAnsBtn = () => {
    router.push(`/recommendation/questions/${memberId}?edit=true`);

    //handle GA events for edit answers btn in package selector
    window.gtag("event", "pkg_edit_answers", {
      page_title: "Package Selector",
    });
  };

  useEffect(() => {
    fetchPackagesData();
    setAlternatePacagesDrawer(true);
  }, [city]);

  // getting individual member details
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      const data = {
        token: user?.token,
        memberId,
      };
      dispatch(getIndividualMember(data));
    }
  }, []);

  useEffect(() => {
    cart?.forEach((cartItem) => {
      if (
        cartItem?.product?.package?.id === recPackages?.id &&
        !cartItem?.members?.some((member) => member?.id === parseInt(memberId))
      ) {
        addMembersToPackage(
          cartItem?.product?.id,
          [parseInt(memberId)],
          cartItem?.product?.package
        );
      } else {
        alterPackages?.forEach((alternatePack) => {
          if (
            cartItem?.product?.package?.id === alternatePack?.id &&
            !cartItem?.members?.some(
              (member) => member?.id === parseInt(memberId)
            )
          ) {
            addMembersToPackage(
              cartItem?.product?.id,
              [parseInt(memberId)],
              cartItem?.product?.package
            );
          }
        });
      }
    });
  }, [cart]);

  const why_buy_data = [
    {
      id: 1,
      imgDesk: <PersonSearch />,
      imgMob: <PersonSearchMob />,
      data: "Tailored to Your Needs",
    },
    {
      id: 2,
      imgDesk: <StethoScope />,
      imgMob: <StethoScopeMob />,
      data: "Curated by Expert Doctors",
    },
    {
      id: 3,
      imgDesk: <GroupsPerson />,
      imgMob: <GroupsPersonMob />,
      data: "Trusted by 30 lakh+ customers",
    },
  ];

  return (
    <>
      {deviceType !== "mobile" ? <Header /> : null}
      <section className="main-container">
        <MobileTitleBarV2 title={"Package Selector"} />
        {individualMemberLoading ? (
          <div className={styles.loader}>
            <Loader />
          </div>
        ) : (
          <>
            <div className={styles.user__details}>
              <span>
                {individualMember?.first_name} {individualMember?.last_name} |{" "}
                {individualMember?.customer_age} |{" "}
                {individualMember?.customer_gender}
              </span>

              <p className={styles.para}>
                Based on your answers our doctor recommends the following
                package
              </p>
              <p className={styles.edit_ans} onClick={() => handleEditAnsBtn()}>
                Edit answers <BiChevronRight className={styles.forwardarrow} />
              </p>
            </div>
            <div className={styles.container_for_sugested_package}>
              <div className={styles.rec_pack_div}>
                <h2 className={styles.heading_for_packages}>
                  Recommended Package
                </h2>
                {loadingRec ? (
                  <PackShimmerCard />
                ) : (
                  <PackageCard
                    key={recPackages?.id}
                    id={"additional-card" + 0}
                    packageDetails={recPackages}
                    suggested = {true}
                  />
                )}
              </div>

              {alterPackages?.length > 0 ? (
                <div className={styles.alternate_pack_div}>
                  <div
                    className={styles.alternate_pack_wrapper}
                    onClick={handleToggleArrow}
                  >
                    <h2 className={styles.heading_for_packages}>
                      Alternate Package
                    </h2>
                    {alternatePacagesDrawer === true ? (
                      <BiChevronUp className={styles.arrow} />
                    ) : (
                      <BiChevronDown className={styles.arrow} />
                    )}
                  </div>
                  <div className={styles.alternate_wrapper}>
                    {alternatePacagesDrawer === true ? (
                      <>
                        {alterPackages?.map((pack) => {
                          return pack?.results?.map((itemData, index) => {
                            return (
                              <>
                                {loadingAlt ? (
                                  <PackShimmerCard />
                                ) : (
                                  <PackageCard
                                    key={itemData?.id + "-" + index}
                                    id={"additional-card" + index}
                                    packageDetails={itemData}
                                    className={styles.alternate_pack}
                                    suggested = {true}
                                  />
                                )}
                              </>
                            );
                          });
                        })}
                      </>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>

            <div className={styles.why_buy_pack_con}>
              <div className={styles.why_buy_head_div}>
                <h2 className={styles.why_buy_heading}>
                  Why should you buy this package?
                </h2>
                <p className={styles.why_buy_para}>
                  We have analyzed your response and this recommended package is
                  precisely curated to address your specific health needs and
                  guide you towards a healthier and happier lifestyle.
                </p>
              </div>
              <div className={styles.why_buy_content}>
                {why_buy_data?.map((item , index) => {
                  return (
                    <div className={styles.why_buy_points} key={index}>
                      <div className={styles.why_buy_img_circle}>
                        {deviceType === "mobile" ? item.imgMob : item.imgDesk}
                      </div>
                      <span>{item.data}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* <div className={styles.table}>
              <h2 className={styles.heading_for_packages}>
                Difference in Packages
              </h2>
              <table>
                <tr>
                  <th className={styles.table__heading}>Tests</th>
                  <th className={styles.table__heading}>&#8377;999</th>
                  <th className={styles.table__heading}>&#8377;399</th>
                </tr>
                <tr>
                  <td className={styles.table__parameter}>factor 1</td>
                  <td className={styles.right__check}>
                    <BsCheckCircle />
                  </td>
                  <td className={styles.wrong__check}>
                    <RxCrossCircled />
                  </td>
                </tr>
              </table>
            </div> */}
            <CartBottomStripe bottom={64} showOnDesktop={false} />
            <BottomNavBarMobile />
          </>
        )}
      </section>
      {deviceType !== "mobile" ? <Footer /> : null}
    </>
  );
};

export async function getServerSideProps(context) {
  const memberId = context.params.id;

  return {
    props: {
      memberId,
    },
  };
}

export default SuggestPackage;
