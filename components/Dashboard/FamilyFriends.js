import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import styles from "./Family.module.css";
import Image from "next/legacy/image";
// import { getMembers } from "../../src/slice/CartPageSlice";
import { getMembers } from "../../src/slice/userSlice";
import { useSelector, useDispatch } from "react-redux";
import { deleteMember } from "../../src/slice/BookingSlice";
// import Loader from "../../assets/Loader/Loader_white.gif";
import Loader from "../Loader/Loader";
import FamilyMember from "../Family/FamilyMember";
import useLogin from "../../shared/utils/useLogin";
import LoginButton from "../loginButton/loginButton";
import AddEditMemberDrawer from "../CartV2/AddEditMemberDrawer/AddEditMemberDrawer";
import { useFamilyContext } from "../../src/providers/family";
import Button from "../Button/Button";
import StickyBottom from "../StickyBottom/stickBottom";

function FamilyFriends({ isMobile, setIsMobile }) {
  const [showDetails, setShow] = useState(false);
  const [addMember, setMember] = useState(false);
  const [edit, setEdit] = useState(false);
  const [index, setIndex] = useState(-1);
  const [memberDetails, setMemberDetails] = useState({
    designation: "",
    first_name: "",
    relation: "",
    customer_gender: "",
    customer_age: "",
    dob: "",
    id: "",
    image: null,
  });
  const [type, setType] = useState();
  const dispatch = useDispatch();
  const router = useRouter();
  const { familyMemberDetails, dataLoading } = useSelector(
    (state) => state.CartPageSlice
  );
  const { memberLoading, members } = useSelector((state) => state.user);
  const { userDetails } = useSelector((state) => state.loginPageSlice);
  const [heading, setHeading] = useState("My Family & Friends");
  const [addNewMember, setAddNewMember] = useState(false);
  const [openProfileDrawer, setOpenProfileDrawer] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [deleteId, setDeleteId] = useState();
  const [loading, setLoading] = useState();

  const showLogin = useLogin();

  useEffect(() => {
    if (window.screen.width < 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, []);

  const { selectedMember } = useFamilyContext();

  // console.log("userDetails", userDetails);

  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
    };
    dispatch(getMembers(data));
  }, [userDetails]);

  const handleCloseWindow = () => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
    };
    setShow(false);
    dispatch(getMembers(data));
  };

  const handleShowDetails = (data) => {
    setMemberDetails({
      first_name: data.first_name,
      last_name: data.last_name,
      relation: data.relation,
      customer_gender: data.customer_gender,
      customer_age: data.customer_age,
      dob: data.dob,
      id: data.id,
      image: data?.file,
    });
    setShow(!showDetails);
  };

  // Deleting Member
  const deleteMem = (id) => {
    setOpenModal(true);
    setDeleteId(id);
  };

  const hanelDeleteMember = (id) => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
      id: id,
    };

    dispatch(deleteMember(data));
    setTimeout(() => {
      dispatch(getMembers(data));
      // setLoading(false)
    }, 400);
  };

  const handleEdit = (i) => {
    setIndex(i);
    setEdit(true);
    setMember(false);
    setType("edit");
    // setMemberDetails({
    //   first_name: data.first_name,
    //   last_name: data.last_name,
    //   relation: data.relation,
    //   customer_gender: data.customer_gender,
    //   customer_age: data.customer_age,
    //   dob: data.dob,
    //   id: data.id,
    //   image: data?.file,
    // });
    setHeading("Edit Patient Details");
  };

  const handleAddMember = () => {
    setEdit(false);
    setMember(true);
    setType("add");
    setHeading("Add New Patient Details");
  };

  const handleMobileBackClick = () => {
    if (heading === "Edit Patient Details") {
      setMember(false);
      setEdit(false);
      setHeading("Add New Patient Details");
    } else {
      document.body.style.pointerEvents = "none";
      window.showProfileDrawer = true;
      router.back();
    }
  };

  const getRelation = (relation) => {
    if (relation == "self") return "Self";
    if (relation == "father_in_law") return "Father / Father in Law";
    if (relation == "mother_in_law") return "Mother / Mother in Law";
    if (relation == "son_in_law") return "Son / Son in Law";
    if (relation == "daughter_in_law") return "Daughter / Daughter in Law";
    if (relation == "spouse") return "Spouse";
    if (relation == "friend") return "Friend";
    if (relation == "other") return "Other";
    return "Self";
  };

  const modalData = {
    head: "Delete a member?",
    sub: "Do you want to delete this member?",
  };

  return (
    <>
      {memberLoading ? (
        <div className={styles.loader}>
          <Loader />
        </div>
      ) : showLogin ? (
        <LoginButton message="Please login to see family & friends details" />
      ) : (
        <div
          className={styles.family}
          style={
            members && members.length === 0 && isMobile
              ? { height: "calc(100vh - 120px)" }
              : {}
          }
        >
          {members && members.length > 0 && (
            <div className={styles.family__members}>
              {members.map((member, index) => (
                <FamilyMember key={index} member={member} />
              ))}
            </div>
          )}
          {members && members.length === 0 && (
            <div className={styles.family__noData}>
              <div className={styles["family__noData--img"]}>
                <Image
                  src={
                    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/7fa6546f-825c-47ef-b966-bb1efb7650c5.png"
                  }
                  alt="no data"
                  layout="fill"
                />
              </div>
              <p>There are no added members</p>
            </div>
          )}
          <StickyBottom>
            <Button type="button" onClick={() => setAddNewMember(true)}>
              Add member
            </Button>
          </StickyBottom>
          <AddEditMemberDrawer
            head={"Add member"}
            open={addNewMember}
            setOpen={setAddNewMember}
            submitButtonText={"Add member"}
            memberDetails={null}
            product={null}
          />
        </div>
      )}
    </>
  );

  // return (
  //   <>
  //     <div className={styles.ff_topContainer}>
  //       {
  //         dataLoading ? (
  //           <>
  //             <div className={styles.add__family_friends_loader} style={{ width: '100%' }}>
  //               {/* <img src={Loader.src} /> */}
  //               <Loader />
  //             </div>
  //           </>
  //         ) : (
  //           <>
  //             {/* top navigation */}
  //             <div className={styles.ff_navi}>
  //               <Image
  //                 src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c90e7755-8d47-4b92-94fb-63139cad7994.svg"
  //                 width={24}
  //                 height={24}
  //                 onClick={handleMobileBackClick}
  //               />
  //               {openProfileDrawer && (
  //                 <MobileProfileDrawer setOpenProfileDrawer={setOpenProfileDrawer} />
  //               )}
  //               <p className={styles.ff_naviPara}>{heading}</p>
  //             </div>
  //             <div className={`d_flex flex_colmn  flex_1 familycontainer d_AIC`}>
  //               <div className={`${styles.FamilyFriends} familyFriend`}>
  //                 <div className={`d_flex familyRow`}>
  //                   {addMember || edit ? (
  //                     <div className={`w-100`}>
  //                       {" "}
  //                       <AddFamilyMember
  //                         setAddEdit={addMember ? setMember : setEdit}
  //                         userPic={userPic}
  //                         memberDetails={familyMemberDetails[index]}
  //                         type={type}
  //                         setMemberDetails={setMemberDetails}
  //                         setHeading={setHeading}
  //                       />{" "}
  //                     </div>
  //                   ) : familyMemberDetails && familyMemberDetails.length > 0 ? (
  //                     familyMemberDetails.map((data, i) => {
  //                       return (
  //                         <div
  //                           key={i}
  //                           className={`d_flex flex_wrap memberCard d_JFS AIS`}
  //                         >
  //                           <div
  //                             // onClick={() => handleShowDetails(data)}
  //                             className={`${styles.ffCard} box my-1 mx-1 w-100 d_flex`}
  //                           >
  //                             <div
  //                               className={`${styles.ffCardInner} flex_1 mx-2 normal_text d_flex d_JSB d_AIC`}
  //                             >
  //                               <div className={styles.ffCardText}>
  //                                 <p className={styles.ffCard_name}>
  //                                   {data.designation} {data.first_name.slice(0, 40)}
  //                                 </p>
  //                                 <p className={styles.ffCard_gender}>
  //                                   {data.customer_gender}, {data.customer_age} Years
  //                                 </p>
  //                                 <p className={styles.ffCard_relation}>
  //                                   {getRelation(data?.relation)}
  //                                 </p>
  //                               </div>
  //                               <div className={styles.ffCardIcons}>
  //                                 <p onClick={() => handleEdit(i)}>Edit</p>
  //                                 <Image
  //                                   src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/044d3c16-16a2-4cc8-a02e-f3a0397b8d2f.svg"
  //                                   alt="Delete Icon"
  //                                   width={19.08}
  //                                   height={21.71}
  //                                   onClick={() => deleteMem(data?.id)}
  //                                 />
  //                               </div>
  //                             </div>
  //                           </div>
  //                         </div>
  //                       );
  //                     })
  //                   ) : (
  //                     <div className={styles.ffEmpty}>
  //                       <Image
  //                         src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d02923f2-a315-446c-911c-adba0d64047f.svg"
  //                         alt="Empty Folder"
  //                         width={167.24}
  //                         height={146.43}
  //                         className={styles.ffEmptyImg}
  //                       />
  //                       <h1 className={`${styles.ffEmptyPara}`}>
  //                         You have not added any members yet.
  //                       </h1>
  //                     </div>
  //                   )}
  //                 </div>
  //                 {!addMember && !showDetails ? (
  //                   <div className={styles.ffBtnContainer}>
  //                     <button
  //                       onClick={handleAddMember}
  //                       className={`${edit === true ? `${styles.dNone}` : `${styles.ffBtn}`
  //                         }`}
  //                     >
  //                       Add Member
  //                     </button>
  //                   </div>
  //                 ) : null}
  //               </div>
  //             </div>
  //           </>
  //         )
  //       }
  //     </div>

  //     {openModal && (
  //       <DeleteModal
  //         modalData={modalData}
  //         setShow={setOpenModal}
  //         removeItem={hanelDeleteMember}
  //         id={deleteId}
  //       />
  //     )}

  //   </>
  // );
}

export default FamilyFriends;
