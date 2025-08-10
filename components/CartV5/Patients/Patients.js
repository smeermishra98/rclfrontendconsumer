import AddEditPatients from "./AddEditPatients";
import ConfirmModalV5 from "../ConfirmModalV5/ConfirmModalV5";
import PatientsShimmer from "./PatientsShimmer";
import CustomLoader from "../CustomLoader/CustomLoader";
import { Checkbox, CircularProgress } from "@mui/material";
import MemberDiscount from "../../CartV5/AdditionalMemberDiscount/MemberDiscount";

import { useState, useEffect, Fragment } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useCart } from "../../../src/providers/cart";
import { useDeviceType, useLoggedIn } from "../../../customHooks";

import {
  getMembers,
  selectMembers,
  selectAddedMember,
  resetAddedMember,
} from "../../../src/slice/userSlice";

import { ripple } from "../../../shared/utils";
import { RED_CART_V5_MESSAGES } from "../../../shared/variables";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./Patients.module.css";

// let patientMaxHeightInit = false;
// let bookingData = null;

const PatientCard = ({
  memberDetails,
  initialShowTests,
  index,
  isAdded,
  setShowAlertModal,
  highlightError,
  setMembersSelected,
  membersSelected,
  removePatientSorting
}) => {
  const {
    cart,
    membersToPackageIds,
    addPackagesToMember,
    removePackagesFromMember,
    loading,
    setErrorMessage,
  } = useCart();
  const dispatch = useDispatch();
  const deviceType = useDeviceType();

  const [showTests, setShowTests] = useState(initialShowTests);
  const [packagesToRemove, setPackagesToRemove] = useState(null);
  const [patientLoading, setPatientLoading] = useState(false);
  const [testIdLoading, setTestIdLoading] = useState("");
  const [confirmMessage, setConfirmMessage] = useState("");
  const [confirmRemove, setConfirmRemove] = useState(false);
  

  useEffect(() => {
    if (index === 0 && showTests) {
      let testCont = document.getElementById(memberDetails?.id + "-tests-cont");
      if (testCont) {
        let root = document.documentElement;
        root.style.setProperty(
          "--cart-patient-test-max-height",
          testCont.scrollHeight + "px"
        );
        root.style.setProperty(
          "--cart-patient-test-max-height-transition-duration",
          cart?.length * 50 + "ms"
        );
        // patientMaxHeightInit = true
      }
    }
  }, [showTests]);

  useEffect(() => {
    if (!loading) {
      patientLoading && setPatientLoading(false);
      testIdLoading && setTestIdLoading("");
      packagesToRemove && setPackagesToRemove(null);
      confirmRemove && setConfirmRemove(false);

      if (patientLoading && isAdded) {
        dispatch(resetAddedMember());
        setTimeout(() => {
          let patientCont = document.getElementById(
            `patient-card-${memberDetails?.id}`
          );
          if (patientCont) {
            deviceType === "mobile"
              ? patientCont.scrollIntoView({ behavior: "smooth" })
              : window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
          }
          setShowTests(true);
        }, 500);
      }
    }
  }, [loading]);

  useEffect(() => {
    if (confirmRemove && packagesToRemove) {
      let memberPackCount = (membersToPackageIds?.filter(member => member?.customerid === memberDetails?.id)[0]?.packages?.length ?? 0);
      packagesToRemove?.productIds?.length >= memberPackCount && removePatientSorting(memberDetails?.id);
      removePackagesFromMember(
        [...packagesToRemove.productIds],
        memberDetails?.id
      ); 
    }
  }, [confirmRemove]);

  useEffect(() => {
    if (isAdded && membersToPackageIds.length < 5) {
      patientClickHandler(null, true); //!isPatientSelected() &&
    }
  }, [isAdded]);

  const isPatientSelected = () => {
    let res = false;
    for (let index = 0; index < cart.length; index++) {
      const cartItem = cart[index];
      if (
        cartItem?.members?.some((member) => member?.id === memberDetails?.id)
      ) {
        res = true;
        break;
      }
    }
    return res;
  };

  const patientClickHandler = (e, patientAdded = false) => {
    let tempMembers=membersSelected;
    if (e?.target?.id === `${memberDetails?.id}-checkbox` || patientAdded) {
      let productIds = cart.map((cartItem) => cartItem?.product?.id);
      let packages = cart.map((cartItem) => ({
        id: cartItem?.product?.package?.id,
        name: cartItem?.product?.package?.name,
      }));
      isPatientSelected() && !patientAdded
        ? (setPackagesToRemove({ productIds }),
          setConfirmMessage(
            `Remove <em>${memberDetails?.first_name}</em>&nbsp;?`
          ),removeMemberToPackagesEvent(memberDetails?.id))
        : membersToPackageIds.length < 5
          ? (memberDetails?.customer_age <= 99 && memberDetails?.customer_age >= 5)
            ? (addPackagesToMember(productIds, packages, memberDetails?.id),
              setPatientLoading(true),
              tempMembers.push(memberDetails?.id),
              addMemberToPackagesEvent(memberDetails?.id, packages))
            : (setErrorMessage(RED_CART_V5_MESSAGES.age_validation),
              setShowAlertModal(true))
          : (setErrorMessage(RED_CART_V5_MESSAGES.max_members),
            setShowAlertModal(true));
    } else {
      ripple(e, 250);
      setShowTests(!showTests);
    }
    localStorage.setItem('selectedMemberSorting',[...new Set(tempMembers)]);
    setMembersSelected([...tempMembers]);
  };

  const isPackageSelectedForPatient = (pack) => {
    let res = false;
    for (let index = 0; index < cart.length; index++) {
      const cartItem = cart[index];
      if (cartItem?.product?.package?.id === pack?.id) {
        if (
          cartItem?.members?.some((member) => member?.id === memberDetails?.id)
        )
          res = true;
        break;
      }
    }
    return res;
  };

  const packageClickHandler = (e, cartItem) => {
    let tempMembers=membersSelected;
    ripple(e, 250);
    isPackageSelectedForPatient(cartItem?.product?.package)
      ? (setPackagesToRemove({
        productIds: [cartItem?.product?.id],
        packageName: cartItem?.product?.package?.name,
      }),
        setConfirmMessage(
          `Remove <em>${cartItem?.product?.package?.name}</em> for <em>${memberDetails?.first_name}</em>&nbsp;?`
        ),
        removePackageToMemberEvent(memberDetails?.id,cartItem?.product?.package)
      )
      : membersToPackageIds.length < 5 ||
        membersToPackageIds?.some(
          (memberToPackages) => memberToPackages?.id === memberDetails?.id
        )
        ? (memberDetails?.customer_age <= 99 && memberDetails?.customer_age >= 5)
          ? (addPackagesToMember(
            [cartItem?.product?.id],
            [cartItem?.product?.package],
            memberDetails?.id
          ),
            setTestIdLoading(cartItem?.product?.id),
            tempMembers.push(memberDetails?.id),
            addPackageToMemberEvent(memberDetails?.id,cartItem?.product?.package)
          )
          : (setErrorMessage(RED_CART_V5_MESSAGES.age_validation),
            setShowAlertModal(true))
        : (setErrorMessage(RED_CART_V5_MESSAGES.max_members),
          setShowAlertModal(true));

    localStorage.setItem('selectedMemberSorting',[...new Set(tempMembers)] );
    setMembersSelected([...tempMembers]);
  };

  const getPackagesCountSelectedForPatient = () => {
    let count = 0;
    cart.forEach((cartItem) => {
      if (cartItem?.members?.some((member) => member?.id === memberDetails?.id))
        count++;
    });
    return count;
  };


  // ------------------------------------------------Events-------------------------------------------
  const addMemberToPackagesEvent = (id,pacakges) => {
    window?.gtag("event", "rcl_add_member_to_packages", {
      patient_id: id,
      package_ids: pacakges?.map(pack => pack?.id)
    });

    window?.Moengage?.track_event("rcl_add_member_to_packages", {
      patient_id: id,
      package_ids: pacakges?.map(pack => pack?.id)
    });

  }

  const removeMemberToPackagesEvent = (id) => {
    window?.gtag("event", "rcl_remove_member_to_packages", {
      patient_id: id
    });

    window?.Moengage?.track_event("rcl_remove_member_to_packages", {
      patient_id: id
    });

  }

  const addPackageToMemberEvent = (id,pacakgeId) => {
    window?.gtag("event", "rcl_add_package_to_member", {
      patient_id: id,
      package_id: pacakgeId?.id
    });

    window?.Moengage?.track_event("rcl_add_package_to_member", {
      patient_id: id,
      package_id: pacakgeId?.id
    });

  }

  const removePackageToMemberEvent = (id,pacakgeId) => {
    window?.gtag("event", "rcl_remove_package_to_member", {
      patient_id: id,
      package_id: pacakgeId?.id
    });

    window?.Moengage?.track_event("rcl_remove_package_to_member", {
      patient_id: id,
      package_id: pacakgeId?.id
    });
  }

  
  // ------------------------------------------------End Events-------------------------------------------

  return (
    <Fragment key={`patient-card-wrapper-${memberDetails?.id}`}>
      <div
        className={styles.patientCard}
        style={{
          background: isPatientSelected()
            ? "linear-gradient(223.23deg, rgba(255, 255, 255, 0.5) -39.74%, rgba(249, 224, 219, 0.5) 94.44%)"
            : "white",
        }}
        id={`patient-card-${memberDetails?.id}`}
      >
        <div
          onClick={(e) => patientClickHandler(e)}
          className={styles.patientDetailsCont}
        >
          {patientLoading && !isAdded ? (
            <CircularProgress
              size={18}
              thickness={6}
              className={styles.patientProgess}
            />
          ) : (
            <div style={{ position: "relative" }}>
              <Checkbox
                id={memberDetails?.id + "-checkbox"}
                checked={isPatientSelected()}
                sx={{
                  "&.Mui-checked": {
                    color: "#0E3F6C",
                  },
                  // padding: "0px",
                  "& .MuiSvgIcon-root": { fontSize: 24 },
                  flexShrink: "0",
                  color: highlightError ? "transparent" : "rgba(0, 0, 0, 0.6)",
                  zIndex: 1,
                }}
              />
              {highlightError && (
                <CustomLoader
                  style={{
                    height: "18px",
                    width: "18px",
                    borderRadius: "2px",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%,-50%)",
                    position: "absolute",
                    zIndex: 0,
                  }}
                  thickness={"6px"}
                  delay={500}
                  duration={1000}
                  primaryColor="#e5184e"
                  updateVariables={index === 0}
                  innerBorderRadius={0}
                  iterations={2}
                />
              )}
            </div>
          )}
          <p>{`${memberDetails?.first_name} | ${memberDetails?.customer_age} | ${memberDetails?.customer_gender}`}</p>
          {getPackagesCountSelectedForPatient() ? (
            <em>({getPackagesCountSelectedForPatient()})</em>
          ) : null}
          <ExpandMoreIcon
            className={styles.patientExpand}
            style={{
              transform: showTests ? "rotate(-180deg)" : "rotate(0deg)",
            }}
          />
        </div>
        <div
          className={styles.testsCont}
          id={memberDetails?.id + "-tests-cont"}
          style={{
            maxHeight: !showTests ? 0 : "var(--cart-patient-test-max-height)",
          }}
        >
          {cart?.map((cartItem, index) => {
            return (
              <Fragment key={memberDetails?.id + "-" + cartItem?.product?.id}>
                <div
                  onClick={(e) => packageClickHandler(e, cartItem)}
                  className={styles.test}
                >
                  <p>{cartItem?.product?.package?.name}</p>
                  {testIdLoading === cartItem?.product?.id ? (
                    <CircularProgress
                      size={18}
                      thickness={6}
                      className={styles.patientProgess}
                      style={{ margin: "12px 12px 12px 52px" }}
                    />
                  ) : (
                    <div style={{ position: "relative" }}>
                      <Checkbox
                        className={styles.testCheckbox}
                        checked={isPackageSelectedForPatient(
                          cartItem?.product?.package
                        )}
                        sx={{
                          "&.Mui-checked": {
                            color: "#0E3F6C",
                          },
                          "& .MuiSvgIcon-root": { fontSize: 24 },
                          marginLeft: "40px",
                          flexHhrink: "0",
                          color: highlightError
                            ? "transparent"
                            : "rgba(0, 0, 0, 0.6)",
                        }}
                      />
                      {highlightError && (
                        <CustomLoader
                          style={{
                            height: "18px",
                            width: "18px",
                            borderRadius: "2px",
                            top: "12px",
                            right: deviceType === "mobile" ? "12px" : "8px",
                            position: "absolute",
                            zIndex: 0,
                          }}
                          thickness={"6px"}
                          updateVariables={false}
                          innerBorderRadius={0}
                        />
                      )}
                    </div>
                  )}
                </div>
                {index < cart?.length - 1 && <hr className={styles.divider} />}
              </Fragment>
            );
          })}
        </div>
      </div>

      <ConfirmModalV5
        openConfirmModal={!!packagesToRemove}
        setOpenConfirmModal={(res) => !res && setPackagesToRemove(null)}
        // confirmMsg={packagesToRemove?.packageName ? `Remove <em>${packagesToRemove?.packageName}</em> for <em>${memberDetails?.first_name}</em> ?` : `Remove <em>${memberDetails?.first_name}</em> ?`}
        confirmMsg={confirmMessage}
        setConfirmModalRes={setConfirmRemove}
        showCircularProgress={loading}
      />
    </Fragment>
  );
};

const Patients = ({
  currentStep,
  cartErrorMessage,
  setCartErrorMessage,
  showAlertModal,
  setShowAlertModal,
}) => {
  const dispatch = useDispatch();
  const {
    cart,
    membersToPackageIds,
    fetchCoupons,
    applyCoupon,
    freePackageBookingData,
    deemAsVIP,
    setCampaignCoupon,
    setCollectionSlot,
    setError,
    setErrorMessage,
    isCouponApplicable,
    cartInfo,
    setSortedMembersToPackageIds
  } = useCart();
  const isLoggedIn = useLoggedIn();
  const deviceType = useDeviceType();
  const members = useSelector(selectMembers);
  const addedMember = useSelector(selectAddedMember);

  const [highlightError, setHighlightError] = useState(false);
  const [packagesMappedToFirstMember, setPackagesMappedToFirstMember] =
    useState(false);
  const [cartSynced, setCartSynced] = useState(false);
  const [autoCoupon, setAutoCoupon] = useState(null);
  const [membersSelected, setMembersSelected] = useState([]);
  const phleboCost=cartInfo?.phleboCost ?? 0;

  
  //adding previously selected member to the array member sorting as per user action
  useEffect(() => {
    if (membersToPackageIds?.length) {
      if (membersSelected?.length === 0) {
        let tempSelectedMembers = localStorage?.getItem("selectedMemberSorting")?.split(",")?.map(memberid => parseInt(memberid)) ?? [];
        cart.map((cartItem) => {
          let preSelectedMembers = cartItem?.members?.map(member => member?.id);
          tempSelectedMembers = [...tempSelectedMembers, ...preSelectedMembers];
        });
        setMembersSelected([...new Set(tempSelectedMembers)]);
        localStorage.setItem('selectedMemberSorting', [...new Set(tempSelectedMembers)]);
      }
    } else {
      localStorage?.removeItem('selectedMemberSorting');
      setMembersSelected([]);
    }
  }, [membersToPackageIds]);

  // Remove patient from sorting
  const removePatientSorting = (patientId) => {
    let remainingMembers = membersSelected?.filter((memberId) => memberId !== patientId);
    setMembersSelected(remainingMembers);
    localStorage.setItem('selectedMemberSorting', [...new Set(remainingMembers)]);
  };

  //Map main and additional members to be sent in create booking api payload
  useEffect(() => {
    let sortedMemberList = localStorage?.getItem("selectedMemberSorting")?.split(",").map(memberid => parseInt(memberid)) ?? [];
    let finalMembers = [];
    if (sortedMemberList?.length > 0) {
      let mainMember = membersToPackageIds?.find((member) => { return member?.id === sortedMemberList[0] });
      finalMembers.push(mainMember);
      sortedMemberList?.slice(1).map((memberid) => {
        let tempMember = membersToPackageIds.find((member) => { return member?.id === memberid });
        tempMember && finalMembers.push(tempMember);
      });
      if (membersToPackageIds?.length > sortedMemberList?.length) {
        membersToPackageIds?.forEach((member) => { !sortedMemberList?.includes(member?.id) ? finalMembers.push(member) : null });
      }
    }
    setSortedMembersToPackageIds([...finalMembers]);
  }, [membersToPackageIds]);

  useEffect(() => {
    if (members === null && isLoggedIn) {
      dispatch(getMembers());
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (
      !cartSynced &&
      cart.some(
        (cartItem) =>
          cartItem?.product?.id &&
          cartItem?.product?.id !== cartItem?.product?.package?.id
      )
    )
      setCartSynced(true);
  }, [cart]);

  useEffect(() => {
    currentStep === 1 &&
      cartSynced &&
      !packagesMappedToFirstMember &&
      members?.length &&
      setPackagesMappedToFirstMember(true);
  }, [members, currentStep, cartSynced]);

  async function checkForFreePackage() {
    setCollectionSlot(null);
    let freePackageCount = 0;
    for (let i = 0; i < cart.length; i++) {
      const el = cart[i];
      if (
        el.product.package.exclude_premium_slot &&
        el.members.length > 0 &&
        freePackageBookingData?.booking_count?.value === 0
      ) {
        for (let j = 0; j < el.members.length; j++) {
          const item = el.members[j];
          if (
            freePackageBookingData?.allowed_genders?.includes(item.gender) &&
            !freePackageBookingData?.members?.includes(item.id)
          ) {
            ++freePackageCount;
          }
        }
      }
    }
    if (freePackageCount > 0) {
      let couponIndex = Math.min(
        freePackageCount,
        freePackageBookingData?.members_remaining
      );
      let couponName =
        freePackageBookingData?.coupons[deemAsVIP() ? "vip" : "non_vip"][
          couponIndex
        ];
      const couponData = await fetchCoupons(`${couponName}`);
      couponData && applyCoupon(couponData[0]);
      couponData && setCampaignCoupon(couponData[0]);
    } else {
      setCampaignCoupon(null);
      // applyCoupon(null);
    }
  }

  async function autoApplyCoupon() {
    let coupon = autoCoupon;
    if (!coupon?.should_autoapply) {
      const couponData = await fetchCoupons();
      const availableCoupons = couponData?.filter(
        (validateCoupon) => {
          return validateCoupon?.should_autoapply === true;
        }
      )
      if (availableCoupons?.length>0) {
        coupon=availableCoupons[0]; 
        setAutoCoupon(coupon);
      }
    }

      if( membersToPackageIds?.length>=1 && coupon?.should_autoapply ){
        if(isCouponApplicable(coupon)){
          applyCoupon(coupon,true);
          setError(false);
          setErrorMessage(null);
        }  
      }
    
}

useEffect(() => {
  autoApplyCoupon();
}, [cart,membersToPackageIds,phleboCost]);

  useEffect(() => {
    checkForFreePackage();
  }, [cart, freePackageBookingData, membersToPackageIds]);

  const showDivider = (previousMemberId, nextMemberId) => {
    let previousPatientSelected = false;
    let nextPatientSelected = false;
    for (let index = 0; index < cart.length; index++) {
      const cartItem = cart[index];
      for (let index = 0; index < cartItem?.members?.length; index++) {
        const memberId = cartItem?.members[index]?.id;
        if (memberId === previousMemberId) previousPatientSelected = true;
        if (memberId === nextMemberId) nextPatientSelected = true;
        if (previousPatientSelected && nextPatientSelected) return 1;
      }
    }
    if (!previousPatientSelected && !nextPatientSelected) return -1;
    else return 0;
  };

  const getDivider = (prevAndNextSelected) => {
    if (prevAndNextSelected) {
      if (deviceType === "mobile")
        return "linear-gradient(to right, rgba(249, 224, 219, 0.5) 18px, rgb(217, 217, 217) 18px, rgb(217, 217, 217) calc(100vw - 12px), transparent calc(100vw - 12px))";
      else
        return "linear-gradient(to right, rgba(249, 224, 219, 0.5) 10px, rgb(217, 217, 217) 10px, rgb(217, 217, 217) calc(100% - 8px), transparent calc(100% - 8px))";
    } else {
      if (deviceType === "mobile")
        return "linear-gradient(to right, transparent 18px, #d9d9d9 18px calc(100vw - 12px), transparent calc(100vw - 12px))";
      else
        return "linear-gradient(to right, transparent 10px, #d9d9d9 10px calc(100% - 8px), transparent calc(100% - 8px))";
    }
  };

  return (
    <div>
      <div
        className={styles.head}
        style={{ marginBottom: members?.length === 0 ? "30px" : "20px" }}
      >
        <h6>Add Patients</h6>
        {/* <p>Add patients & choose relative test under <br />each patient</p> */}
        {deviceType === "mobile" && <MemberDiscount />}
      </div>
      {currentStep === 1 ? (
        !members || !cartSynced ? (
          <div className={styles.shimmerCont}>
            {[1, 2, 3].map((val, index) => (
              <PatientsShimmer key={index} />
            ))}{" "}
          </div>
        ) : (
          <Fragment key="members-cont">
            <div className={styles.patientsCont}>
              {members?.map((member, index) => {
                let showTests = false;
                if (members?.length === 1 || index === 0 || cart.length <= 4)
                  showTests = true;

                if (addedMember?.id === member?.id) {
                  if (members?.length === 1) showTests = true;
                  else showTests = false;
                }

                return (
                  <Fragment key={member?.id}>
                    {index > 0 && (
                      <hr
                        style={{
                          height: "1px",
                          background:
                            showDivider(
                              members[index - 1]?.id,
                              members[index]?.id
                            ) === 0
                              ? "transparent"
                              : showDivider(
                                  members[index - 1]?.id,
                                  members[index]?.id
                                ) === 1
                              ? getDivider(true)
                              : getDivider(false),
                        }}
                      />
                    )}
                    <PatientCard
                      key={"patient-card-cont-" + member?.id}
                      initialShowTests={showTests}
                      memberDetails={member}
                      index={index}
                      isAdded={
                        !!(addedMember?.id === member?.id) ||
                        (index === 0 &&
                          members?.length === 1 &&
                          !packagesMappedToFirstMember)
                      }
                      setShowAlertModal={setShowAlertModal}
                      highlightError={highlightError}
                      removePatientSorting={removePatientSorting}
                      setMembersSelected={setMembersSelected}
                      membersSelected={membersSelected}
                    />
                  </Fragment>
                );
              })}
            </div>

            <AddEditPatients currentStep={currentStep} />
          </Fragment>
        )
      ) : null}
    </div>
  );
};

export default Patients;
