import { React, useState, useEffect, useRef } from "react";
// import { BsArrowLeftShort } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import * as styles from "./BookingSlide.module.css";
import { useRouter } from "next/router";
import {
  deleteMulitItemsFromCart,
  getFamilyCartData,
  removeMemberFromCart,
} from "../../src/slice/CartPageSlice";
import Modal from "react-responsive-modal";
import * as styles1 from "../../pages/cart/cartDesktop.module.css";
import { BiChevronLeft } from "react-icons/bi";
import PatientForm from "./PatientForm";
import AddressForm from "./AddressForm";
import { setCity } from "../../src/slice/citySlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { unwrapResult } from "@reduxjs/toolkit";


export const SelectionDrawer = (props) => {
  const [toDeleteId, setToDeleteId] = useState("");
  const [prodToDelId, setProdToDelId] = useState("");
  const [memToDelName, setMemToDelName] = useState("");
  const [open, setOpen] = useState(false);
  const [memLst, setMemLst] = useState([]);
  const [allMembers, setAllMembers] = useState([]);
  const [mappedMembers, setMappedMembers] = useState([]);
  const dispatch = useDispatch();
  const router = useRouter();
  const { citySelect } = useSelector((state) => state.city);
  const getAge = (dt) => {
    const dtNow = new Date();
    const dob = new Date(dt);
    return Math.floor((dtNow - dob) / 31536000000);
  };
  useEffect(() => {
    let tmpMappedMembers = [];
    props?.familyCartList &&
      props?.familyCartList?.length > 0 &&
      props?.familyCartList?.forEach((pac) => {
        pac.members?.forEach((x) => {
          if (!tmpMappedMembers.includes(x.id)) {
            tmpMappedMembers.push(x.id);
          }
        });
      });

    let tmpSelectedMembers = props?.selectedMembers ?? [];
    let tmpAllMembers = [...tmpMappedMembers, ...tmpSelectedMembers];
    setMappedMembers(tmpMappedMembers);
    setAllMembers(tmpAllMembers);

    let item = props?.familyCartList?.find(
      (x) => x.product?.package?.id == props?.bookingPackId
    );
    setProdToDelId(item?.product?.id);
    item?.members ? setMemLst(item?.members?.map((x) => x.id)) : setMemLst([]);
    if (
      localStorage?.getItem("BookingAddress") &&
      props?.familyCartList &&
      props?.familyCartList?.length > 0
    ) {
      props?.setBookingAddr(
        JSON.parse(localStorage?.getItem("BookingAddress"))
      );
    }
  }, [props?.familyCartList]);

  const addToCart = async () => {
    const prod =
      props?.cartData &&
      props?.cartData?.length > 0 &&
      props?.cartData[0]?.product?.find(
        (x) => x.package.id == props?.bookingPackId
      );
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      token: token,
      body: {
        product: prod?.id,
        member: props?.selectedMembers,
      },
    };
    await dispatch(props?.addMemberToPackage(data));
    // Track Moengage Event
    window.Moengage?.track_event("rcl_add_member_to_package", {
      version: "v5",
      package_id: prod?.id,
      patient_id: props?.selectedMembers,
      package_name: prod?.packageCart?.name,
    });
    localStorage.setItem("BookingAddress", JSON.stringify(props?.bookingAddr));
    props.setSelectedMembers([]);
    props?.close();
    router.push("/cart");
    if (props?.isBookNow) {
      router.push("/cart");
    }
  };

  const beforeProceedCart = () => {
    if (allMembers.length == 0) {
      toast.error("Please Select Patient Details To Proceed", {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } else if (props?.bookingAddr == "") {
      toast.error("Please Select Address To Proceed", {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } else {
      addToCart();
    }
  };

  const toggleMember = (id, first_name) => {


    // CASE FOR DESELECT MEMBER
    if (props?.selectedMembers.includes(id) || memLst.includes(id)) {
      // IF MEMBER IS 'MAPPED' TO CURRENT PACKAGE
      if (memLst.includes(id)) {
        setToDeleteId(id);
        setMemToDelName(first_name);
        setOpen(true);

        return;
      }

      // IF MEMBER IS 'NOT MAPPED TO CURRENT PACKAGE' BUT IS IN 'SELECTED MEMBERS' LIST
      let tmpSelectedMembers =
        props?.selectedMembers.filter((x) => x != id) ?? [];
      props?.setSelectedMembers([...tmpSelectedMembers]);

      // IF MEMBER IS MAPPED FOR ANOTHER PACKAGE (NOTE:WE HAVE ALREADY TAKEN INTO ACCOUNT THE CASE 'MAPPED IN CURRENT PACKAGE')
      let isMemberInAnotherPackage = false;
      props?.familyCartList &&
        props?.familyCartList?.length > 0 &&
        props?.familyCartList?.forEach((pac) => {
          if (isMemberInAnotherPackage) return;
          pac.members?.forEach((x) => {
            if (isMemberInAnotherPackage) return;
            if (x.id === id) {
              isMemberInAnotherPackage = true;
            }
          });
        });
      if (!isMemberInAnotherPackage) {
        let tmpAllMembers = allMembers?.filter((x) => x != id) ?? [];

        setAllMembers([...tmpAllMembers]);
      }
    }

    // CASE FOR SELECT MEMBER
    else {
      // IF MEMBER IS ALREADY IN MAPPED BUT FOR ANOTHER PACKAGE
      if (allMembers.includes(id)) {
        props?.setSelectedMembers([...props.selectedMembers, id]);

      }
      // MEMBER IS NOT MAPPED AND TOTAL UNIQUE MEMBERS IN ALL PACKAGES PUT TOGETHER IS LESS THAN 6
      else if (allMembers.length < 6) {
        props?.setSelectedMembers([...props.selectedMembers, id]);
        setAllMembers([...allMembers, id]);

      }
      // MEMBER IS NOT MAPPED AND TOTAL UNIQUE MEMBERS IN ALL PACKAGES PUT TOGETHER IS EQUAL TO 6
      else {
        window && window.alert("You cannot Add More Than 6 Members");
      }
    }
  };

  const handleSelMembers = (id) => {
    if (props?.selectedMembers?.includes(id)) {

      let tmpSelectedMembers =
        props?.selectedMembers.filter((x) => x != id) ?? [];

      props?.setSelectedMembers([...tmpSelectedMembers]);
      let tmpAllMembers = allMembers?.filter((x) => x != id) ?? [];

      setAllMembers([...tmpAllMembers]);
    } else if (allMembers?.length == 6 && !mappedMembers.includes(id)) {
      alert("You cannot create booking for more than 6 members");
    } else {
      props?.setSelectedMembers([...props?.selectedMembers, id]);
      !allMembers?.includes(id) ? setAllMembers([...allMembers, id]) : null;
    }
  };

  const deleteFromCart = async () => {
    // const user = JSON.parse(localStorage.getItem("user"));
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      token: token,
      body: {
        product: prodToDelId,
        member: toDeleteId,
      },
      city: citySelect == undefined ? "" : citySelect,
    };
    dispatch(removeMemberFromCart(data));
    const fcd = await dispatch(getFamilyCartData(data))
    const fcdRed = unwrapResult(fcd)
    const pack = fcdRed?.find((x) => x?.product?.id == prodToDelId )
    if( pack && pack?.members && pack?.members.length == 0) {
      const data = {
        token: token,
        delItemIds: prodToDelId.toString(),
      }
      dispatch(deleteMulitItemsFromCart(data))
    }

    setTimeout(() => {
      dispatch(getFamilyCartData(data));
    }, 1000);
    setOpen(false);
    props.close()
  };


  const ref = useRef();
  useEffect(() => {
    ref.current.scrollIntoView();
  }, [ref]);

  useEffect(() => {
    if(props.addresses.length > 1) {
      props.setBookingAddr(props.addresses[0])
    }
  }, [props.addresses.length])




  return (
    <>
      <div ref={ref}></div>
      <div>
        {!props?.selAddr ? (
          <>
            <div className={styles.head}>
              <BiChevronLeft onClick={props?.close} />
              Get Started
            </div>
            {!props?.changeMem ? (
              <div className={styles.packName}>
                {props?.bookingPackName} <br /> ₹{props?.bookingPackPrice}{" "}
              </div>
            ) : null}
            {props?.members?.length > 0 ? (
              <div className={styles.containerCard}>
                <div className={styles.subHead}>
                  <div className={styles.step}>
                    STEP 1 : <span>Select Patient Details</span>
                  </div>
                  <div className={styles.stepSub}>
                    Your sample will be picked up for this member
                  </div>
                </div>
                <div className={styles.cards}>
                  {props?.members?.length > 0 &&
                    props?.members?.map((mem, index) => {
                      return (
                        <>
                          <div
                            key={index}
                            className={styles.card}
                            style={
                              props?.selectedMembers.includes(mem.id)
                                ? {
                                    background: "#e8f4ff",
                                    border: ".5px solid #659ac9",
                                  }
                                : null
                            }
                          >
                            <div className={styles.patientName}>
                              {mem.first_name?.length < 20
                                ? mem.first_name
                                : mem.first_name.slice(0, 19) + "..."}
                              <input
                                type="checkbox"
                                checked={
                                  props?.selectedMembers.includes(mem.id) ||
                                  memLst.includes(mem.id)
                                }
                                onChange={() => {
                                  toggleMember(mem.id, mem.first_name);
                                  // if (memLst.includes(mem.id)) {
                                  PatientForm; //   setToDeleteId(mem.id);
                                  //   setMemToDelName(mem.first_name);
                                  //   setOpen(true);
                                  // } else {
                                  //   handleSelMembers(mem.id);
                                  // }
                                }}
                              />
                            </div>
                            <div className={styles.patientDesc}>
                              <div className={styles.ageGender}>
                                <span>
                                  {mem.customer_gender}, {mem.customer_age}{" "}
                                  years
                                </span>{" "}
                                <br /> {mem.relation}
                              </div>
                              <div
                                className={styles.editBtn}
                                onClick={() => {
                                  props?.setIsedit(true);
                                  props?.setMem(mem);
                                  props?.setPatientform(true);
                                }}
                              >
                                Edit
                              </div>
                            </div>
                          </div>
                        </>
                      );
                    })}
                </div>
                <div className={styles.stepSub}>
                  You can also add new patient details
                </div>
                <button
                  onClick={() => {
                    props?.setIsedit(false);
                    props?.setPatientform(true);
                  }}
                  className={styles.addMoreBtn}
                >
                  ADD PATIENT DETAILS
                </button>
              </div>
            ) : (
              <div className={styles.containerCard}>
                <PatientForm toggleMember={toggleMember} initial={true} />
              </div>
            )}
          </>
        ) : null}
        <div className={styles.head}>
          {props.selAddr ? (
            <>
              <BiChevronLeft onClick={props?.close} /> Select Address
            </>
          ) : null}{" "}
        </div>
        {props?.addresses?.length > 0 ? (
          <>
            <div className={!props.selAddr ? styles.containerCard : null}>
              <div className={styles.subHead}>
                {!props.selAddr ? (
                  <div className={styles.step}>
                    STEP 2: <span>Select Address</span>
                  </div>
                ) : null}
                <div className={styles.stepSub}>
                  Your sample will be picked up for this Address
                </div>
              </div>
              <div className={styles.cards}>
                {props?.addresses?.length > 0 &&
                  props?.addresses.map((addr) => {
                    if (props.addresses.length == 1) {
                      localStorage.setItem(
                        "BookingAddress",
                        JSON.stringify(addr)
                      );

                    }
                    // we need to store localstorage bookingaddress
                    return (
                      <>
                        <div
                          style={
                            addr.id == props?.bookingAddr?.id
                              ? {
                                  background: "#e8f4ff",
                                  border: ".5px solid #659ac9",
                                  cursor: "pointer",
                                }
                              : { cursor: "pointer" }
                          }
                          onClick={() => {
                            props?.familyCartList &&
                            props?.familyCartList?.length > 0 &&
                            JSON.parse(localStorage?.getItem("BookingAddress"))
                              ? props?.setBookingAddr(
                                  JSON.parse(
                                    localStorage.getItem("BookingAddress")
                                  )
                                ) // why we are passing null
                              : props?.setBookingAddr(addr);
                          }}
                          className={styles.card}
                        >
                          <div className={styles.patientName}>
                            Address
                            <input
                              value={addr}
                              onChange={() => {
                                props?.setBookingAddr(addr);
                                if (props?.selAddr == true) {
                                  // on first address save this action is not perform
                                  props?.close();
                                  props.setBookingAddr(addr)
                                  
                                  localStorage.setItem(
                                    "BookingAddress",
                                    JSON.stringify(addr)
                                  );

                                  if(addr && addr.areapincode && addr.areapincode.city !== "") {
                                    dispatch(setCity(addr.areapincode.city.display_name))
                                  } 

                                } 
                              }}
                              checked={addr.id == props?.bookingAddr?.id}
                              
                              // disabled={
                              //   props?.familyCartList?.length > 0 &&
                              //   JSON.parse(
                              //     localStorage?.getItem("BookingAddress")
                              //   ) &&
                              //   !props.selAddr
                              // }
                              type="radio"
                            />
                          </div>
                          <div className={styles.patientDesc}>
                            <div className={styles.ageGender}>
                              {addr?.house_number}, {addr?.address_line2} <br />
                              {addr?.areapincode?.city?.display_name},{" "}
                              {addr?.areapincode?.pincode}
                            </div>
                            <div
                              className={styles.editBtn}
                              onClick={() => {
                                props?.setEditAddress(true);
                                props?.setAddrform(true);
                                props?.setAddr(addr);
                              }}
                            >
                              Edit
                            </div>
                          </div>
                        </div>
                      </>
                    );
                  })}
              </div>
              {/* <div className={styles.stepSub}>
        You can also add new Address
      </div> */}
              <button
                onClick={() => {
                  props?.setEditAddress(false);
                  props?.setAddrform(true);
                }}
                className={styles.addMoreBtn}
              >
                ADD ADDRESS
              </button>
            </div>
          </>
        ) : (
          <div className={styles.containerCard}>
            <AddressForm
              setBookingAddr={props?.setBookingAddr}
              initial={false}
              setAddrform={props?.setAddrform}
            />
          </div>
        )}
        {!props.selAddr ? (
          <button
            onClick={beforeProceedCart}
            // disabled={
            //   props?.selectedMembers?.length == 0 || props?.bookingAddr == ""
            // }
            className={styles.addtocartBtn}
          >
            {/* ADD TO CART */}
            PROCEED TO CART
          </button>
        ) : null}

        <ToastContainer
          position="bottom-center"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />

        <Modal
          closeOnEsc={true}
          classNames={{ modal: "cartModalMob" }}
          open={open}
          onClose={() => setOpen(false)}
          center
        >
          <div className={styles.cartModalMob}>
            <h2 className={styles1.cartDeletemMdal}>Delete a package?</h2>
            <span className={styles1.cnfMsg}>
              Are you sure you want to delete this Package for {memToDelName}?
            </span>
            <div className={styles1.modalBtn}>
              <button className={styles1.noCart} onClick={() => setOpen(false)}>
                No
              </button>
              <button id="yes" onClick={() => deleteFromCart()}>
                Yes
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </>
  );
};
export default SelectionDrawer;
