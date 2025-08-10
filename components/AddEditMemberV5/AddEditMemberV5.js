import React, { useEffect, useState } from "react";
import { CircularProgress } from "@mui/material";
import CustomSelectV5 from "../CustomSelectV5/CustomSelectV5";
import { DeleteMemberDrawerV5 } from "./DeleteMemberV5";

import { useDispatch, useSelector } from "react-redux";
import { useCart } from "../../src/providers/cart";
import { useDeviceType } from "../../customHooks";

import { selectUserDetails } from "../../src/slice/LoginPageSlice";
import {
  updateMember,
  addMember,
  selectMemberLoading,
  selectAddedMember,
  selectUserError,
  resetAddedMember,
  resetError,
  selectMembers,
} from "../../src/slice/userSlice";

import { ripple, capitalizeString, getRelation } from "../../shared/utils";

import { RED_ADD_MEMBERS } from "../../shared/variables";

import { RxCross2 } from "react-icons/rx";
import DeleteIcon from "../../assets/svg/delete-icon.svg";
import styles from "./AddEditMemberV5.module.css";

const AddEditMemberV5 = ({
  open,
  setOpen,
  openSelf,
  setOpenSelf,
  memberDetails,
  setMemberDetails,
  head,
  submitButtonText,
  addPackagesForMember,
  backButton,
  showDelete,
  relation,
  setRelation,
}) => {
  const dispatch = useDispatch();
  const { loading, setErrorMessage, setError } = useCart();
  const deviceType = useDeviceType();

  const [salutation, setSalutation] = useState("Mr");
  const [name, setName] = useState("");
  const [gender, setGender] = useState("Male");
  const [age, setAge] = useState("");
  // const [relation, setRelation] = useState("");
  const [addEditMemberLoading, setAddEditMemberLoading] = useState(false);
  // const [showRelationOptions, setShowRelationOptions] = useState(false);
  // const [showGenderOptions, setShowGenderOptions] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [relError, setRelError] = useState(false);

  const userDetails = useSelector(selectUserDetails);
  const memberLoading = useSelector(selectMemberLoading);
  const addedMember = useSelector(selectAddedMember);
  const userError = useSelector(selectUserError);
  const members = useSelector(selectMembers);

  useEffect(() => {
    if ((addedMember || userError) && !memberLoading) {
      // if (userError) {
      //   setError(true);
      //   setErrorMessage("Network Error")
      //   dispatch(resetError());
      //   return
      // }

      //--------------Track Event-------------------
      if (addedMember) {
        if (window?.gtag){
          window.gtag("event","rcl_add_family_member", {
            version: "v5",
            customer_age: addedMember?.customer_age,
            customer_gender: addedMember?.customer_gender,
            designation: addedMember?.designation,
            first_name: addedMember?.first_name,
            last_name: "",
            relation: addedMember?.booking_for,
          });
        }
          
        if (window?.Moengage){
          window.Moengage.track_event("rcl_add_family_member", {
            version: "v5",
            customer_age: addedMember?.customer_age,
            customer_gender: addedMember?.customer_gender,
            designation: addedMember?.designation,
            first_name: addedMember?.first_name,
            last_name: "",
            relation: addedMember?.booking_for,
          });
        }
      }
      //----------------End Track Event----------------

      dispatch(resetError());
      if (!addPackagesForMember) {
        dispatch(resetAddedMember());
        setAddEditMemberLoading(false);
        if (setOpen) {
          setOpen(false);
        }
      }
    }
  }, [memberLoading, addedMember, userError]); //loading

  useEffect(() => {
    if (addEditMemberLoading && !loading && !addPackagesForMember) {
      setAddEditMemberLoading(false);
      if (setOpen) {
        setOpen(false);
      }
    }
  }, [addPackagesForMember, loading]);

  // const salutationChangeHandler = (newSalutation) => {
  //   newSalutation = newSalutation || "Mr";
  //   setSalutation(newSalutation);
  //   if (newSalutation === "Mr" || newSalutation === "Baby Boy") {
  //     setGender("Male");
  //   }
  //   if (newSalutation === "Ms" || newSalutation === "Baby Girl") {
  //     setGender("Female");
  //   }
  //   if (newSalutation === "Other") {
  //     setGender("Other");
  //   }
  //   // let ele = document.getElementById("add-member-salutation")
  //   // if (ele) {
  //   //   let selectedText = ele.options[ele.selectedIndex].text;
  //   //   if (selectedText === "Ms./Mrs./Miss")
  //   //     ele.style.width = "130px"
  //   //   let nameEle = document.getElementById("add-member-name-input");
  //   //   nameEle.style.width = 'calc(90vw - 185px)'
  //   // }
  // };

  const salutationChangeHandler = (newSalutation) => {
    setSalutation(newSalutation);
  };

  const nameChangeHandler = (e, newName) => {
    if (e && e.target.style.borderColor === "rgb(229, 24, 78)")
      e.target.style.borderColor = "#f6f6f6";
    setName(newName);
  };

  const ageChangeHandler = (e, newAge) => {
    if (e && e.target.style.borderColor === "rgb(229, 24, 78)")
      e.target.style.borderColor = "#f6f6f6";
    setAge(newAge);
  };

  // const relationChangeHandler = (newRelation) => {
  //   let selfMember;

  //   for (let i = 0; i < members.length; i++) {
  //     const element = members[i];
  //     if (element.relation === "self") {
  //       selfMember = element;
  //       break;
  //     }
  //   }

  //   //SELF RELATION DRAWER OPEN LOGIC

  //   // if (selfMember?.id === memberDetails?.id || !selfMember) {
  //   //   setRelation(newRelation);
  //   // } else if (
  //   //   selfMember?.id !== memberDetails?.id &&
  //   //   newRelation === "self" &&
  //   //   selfMember
  //   // ) {
  //   //   setOpenSelf(true);
  //   //   setOpen(false);
  //   //   // setRelation(newRelation);
  //   // } else {
  //   //   setRelation(newRelation);
  //   // }
  // };

  const relationChangeHandler = (newRelation) => {
    let value = getRelation(newRelation.toLowerCase());
    setRelation(value.toLowerCase());
  };

  const genderChangeHandler = (newGender) => {
    setGender(newGender);
    if (newGender === "Male" || newGender === "male") setSalutation("Mr");
    else if (newGender === "Female" || newGender === "female")
      setSalutation("Ms");
    else setSalutation("Other");
  };

  const resetMember = () => {
    setSalutation("Mr");
    setName("");
    setAge("");
    setRelation("");
    setGender("Male");
    setRelError(false);
    setMemberDetails && setMemberDetails(null);
  };

  useEffect(() => {
    if (memberDetails) {
      memberDetails.designation &&
        salutationChangeHandler(memberDetails.designation);
      memberDetails.first_name &&
        nameChangeHandler(null, memberDetails.first_name);
      memberDetails.customer_age &&
        ageChangeHandler(null, memberDetails.customer_age);
      memberDetails.relation &&
        relationChangeHandler(memberDetails?.relation?.toLowerCase());
      memberDetails.customer_gender &&
        genderChangeHandler(memberDetails.customer_gender ?? "Male");
    }
  }, [memberDetails, openSelf]);

  useEffect(() => {
    !open && !openSelf && resetMember();
  }, [open]);

  const submitClickHandler = (e) => {
    ripple(e, 250);
  };

  const closeHandler = (e) => {
    ripple(e, 250);
    setOpen(false);
  };

  const deleteHandler = () => {
    // setOpen(false);
    setOpenDelete(true);
  };

  const addEditMemberHandler = (e) => {
    e.preventDefault();
    if (!relation) {
      setRelError(true);
      return;
    }
    const token = userDetails?.user?.token;
    if (token) {
      const data = {
        body: {
          designation: salutation,
          first_name: capitalizeString(name),
          customer_gender: gender,
          customer_age: parseInt(age),
          file: null,
          id: 287,
          relation: relation,
        },
      };
      if (memberDetails) {
        data.id = memberDetails.id;
        dispatch(updateMember(data));
      } else {
        // if (addPackagesForMember) {
        //   data.productId = addPackagesForMember?.package?.id;
        // }

        dispatch(addMember(data));
      }
      setAddEditMemberLoading(true);
      // setTimeout(() => {
      //   setOpen && setOpen(false);
      // }, 500)
    }
  };

  const getMinAge = () => {
    if (salutation === "Baby Boy" || salutation === "Baby Girl")
      return RED_ADD_MEMBERS.BABY_MIN_AGE;
    return RED_ADD_MEMBERS.MIN_AGE;
  };

  const getMaxAge = () => {
    if (salutation === "Baby Boy" || salutation === "Baby Girl")
      return RED_ADD_MEMBERS.BABY_MAX_AGE;
    return RED_ADD_MEMBERS.MAX_AGE;
  };

  // const getSalutationSelectOptions = () => {
  //   let options = [
  //     { value: "Mr", text: "Mr." },
  //     { value: "Ms", text: "Ms.(Mrs./Miss)" },
  //     { value: "Baby Boy", text: "Baby Boy" },
  //     { value: "Baby Girl", text: "Baby Girl" },
  //   ];
  //   if (salutation === "Other") options.push({ value: "Other", text: "Other" });
  //   return options;
  // };

  const getGenderSelectOptions = () => {
    let options = [
      { value: "Male", text: "Male" },
      { value: "Female", text: "Female" },
    ];
    if (/^Others|Other$/i.test(gender))
      options.push({ value: "Others", text: "Others" });
    return options;
  };

  return (
    <>
      <div id="add-edit-member" className={styles.cont}>
        <div className={styles.headCont}>
          <h6>{head}</h6>

          {backButton ? (
            <RxCross2
              onClick={(e) => {
                !addEditMemberLoading && closeHandler(e);
              }}
            />
          ) : null}
        </div>

        <form
          onSubmit={addEditMemberHandler}
          className={styles.form}
          style={{ pointerEvents: addEditMemberLoading ? "none" : "all" }}
        >
          <div className={styles.fieldCont}>
            <p>Full Name*</p>
            <input
              id="add-member-name-input"
              type="text"
              placeholder="Enter Full Name"
              className={styles.field}
              value={name}
              onChange={(e) => nameChangeHandler(e, e.target.value)}
              pattern="^([A-Za-z]+[ ]?)+$"
              onInvalid={(e) =>
                e.target.setCustomValidity("Enter a Valid Name")
              }
              onInput={(e) => {
                if (e.target.value.trim().match(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)) {
                  e.target.setCustomValidity("");
                } else {
                  e.target.setCustomValidity("Enter a Valid Name");
                }
              }}
              required
              // autoFocus={backButton ? true : false}
              style={{
                width: "100%",
              }}
              // readOnly={memberDetails?.is_synced ? true : false}
            />
            {/* {memberDetails?.is_synced && (
              <p className={styles.tooltiptext}>
                Name cannot be edited after report generation
              </p>
            )} */}
          </div>

          <div className={styles.genderAgeCont}>
            <div className={styles.fieldCont}>
              <p>Gender*</p>

              <div
              // style={{
              //   pointerEvents: memberDetails?.is_synced ? "none" : "all",
              // }}
              >
                <CustomSelectV5
                  direction={"down"}
                  options={getGenderSelectOptions()}
                  selectedValue={gender}
                  setSelectedValue={genderChangeHandler}
                  // setShowOptions={setShowGenderOptions}
                  idSuffix={"gender-" + memberDetails?.id}
                  borderRadius={"15px"}
                />
              </div>
              {/* {memberDetails?.is_synced && (
                <p className={styles.tooltiptext}>
                  Gender cannot be edited after report generation
                </p>
              )} */}
            </div>

            <div className={styles.fieldCont}>
              <p>Age*</p>

              <input
                id="add-member-age-input"
                type="number"
                placeholder="Enter Age"
                className={styles.field}
                value={age}
                max={getMaxAge()}
                min={getMinAge()}
                onChange={(e) => ageChangeHandler(e, e.target.value)}
                onInvalid={(e) => {
                  if (salutation === "Baby Boy" || salutation === "Baby Girl")
                    e.target.setCustomValidity(
                      `Age must be between ${RED_ADD_MEMBERS.BABY_MIN_AGE} and ${RED_ADD_MEMBERS.BABY_MAX_AGE}`
                    );
                  else
                    e.target.setCustomValidity(
                      `Age must be between ${RED_ADD_MEMBERS.MIN_AGE} and ${RED_ADD_MEMBERS.MAX_AGE}`
                    );
                }}
                onInput={(e) => {
                  let newAge = e.target.value;
                  if (salutation === "Baby Boy" || salutation === "Baby Girl") {
                    if (
                      newAge >= RED_ADD_MEMBERS.BABY_MIN_AGE &&
                      newAge <= RED_ADD_MEMBERS.BABY_MAX_AGE
                    ) {
                      e.target.setCustomValidity("");
                    } else {
                      e.target.setCustomValidity(
                        `Age must be between ${RED_ADD_MEMBERS.BABY_MIN_AGE} and ${RED_ADD_MEMBERS.BABY_MAX_AGE}`
                      ); //Baby
                    }
                  } else {
                    if (
                      newAge >= RED_ADD_MEMBERS.MIN_AGE &&
                      newAge <= RED_ADD_MEMBERS.MAX_AGE
                    ) {
                      e.target.setCustomValidity("");
                    } else {
                      e.target.setCustomValidity(
                        `Age must be between ${RED_ADD_MEMBERS.MIN_AGE} and ${RED_ADD_MEMBERS.MAX_AGE}`
                      );
                    }
                  }
                }}
                required
              />
            </div>
          </div>

          <div className={styles.fieldCont}>
            <p>Relation*</p>
            <CustomSelectV5
              direction={deviceType === "mobile" ? "up" : "down"}
              
              options={gender === 'Female' ? [
                // { value: "self", text: "Self" },
                // { value: "father_in_law", text: "Father/Father in Law" },
                // { value: "mother_in_law", text: "Mother/Mother in Law" },
                // { value: "son_in_law", text: "Son/Son in Law" },
                // {
                //   value: "daughter_in_law",
                //   text: "Daughter/Daughter in Law",
                // },
                // { value: "spouse", text: "Spouse" },
                // { value: "friend", text: "Friend" },
                // { value: "other", text: "Other" },
                { value: "self", text: "Self" },
                { value: "spouse", text: "Spouse" },
                { value: "mother", text: "Mother" },
                {
                  value: "daughter",
                  text: "Daughter",
                },
                { value: "grandparents", text: "GrandParents" },
                { value: "siblings", text: "Siblings" },
                { value: "in-laws", text: "In-laws" },
                { value: "other", text: "Other" },
              ] : [
                // { value: "self", text: "Self" },
                // { value: "father_in_law", text: "Father/Father in Law" },
                // { value: "mother_in_law", text: "Mother/Mother in Law" },
                // { value: "son_in_law", text: "Son/Son in Law" },
                // {
                //   value: "daughter_in_law",
                //   text: "Daughter/Daughter in Law",
                // },
                // { value: "spouse", text: "Spouse" },
                // { value: "friend", text: "Friend" },
                // { value: "other", text: "Other" },
                { value: "self", text: "Self" },
                { value: "spouse", text: "Spouse" },
                { value: "father", text: "Father" },
                { value: "son", text: "Son" },
                { value: "grandparents", text: "GrandParents" },
                { value: "siblings", text: "Siblings" },
                { value: "in-laws", text: "In-laws" },
                { value: "other", text: "Other" },
              ]}
              // setShowOptions={setShowRelationOptions}
              selectedValue={relation}
              setSelectedValue={relationChangeHandler}
              idSuffix={"relation-" + memberDetails?.id}
              borderRadius={"15px"}
              placeholder={"Select Relation"}
              gender={gender}
            />
            <p
              style={{
                color: relError ? "red" : "#fff",
              }}
              className={styles.rel_error}
            >
              Please select a relation
            </p>
          </div>

          <div className={styles.buttonsCont}>
            {memberDetails &&
              (showDelete ? (
                <div className={styles.deleteIcon} onClick={deleteHandler}>
                  <DeleteIcon />
                </div>
              ) : (
                <button type="button" onClick={closeHandler}>
                  Cancel
                </button>
              ))}

            <button
              onClick={submitClickHandler}
              type="submit"
              className={styles.add__patient__submit__btn}
              style={{
                width: memberDetails ? (showDelete ? "80%" : "48%") : "100%",
              }}
            >
              {addEditMemberLoading ? (
                <CircularProgress
                  size={22}
                  thickness={6}
                  style={{ color: "white" }}
                />
              ) : memberDetails ? (
                "Save"
              ) : (
                "Add Member"
              )}
            </button>
          </div>
        </form>
      </div>

      <DeleteMemberDrawerV5
        openDelete={openDelete}
        setOpenDelete={setOpenDelete}
        setOpenAddEditMember={setOpen}
        memberDetails={memberDetails}
      />
    </>
  );
};

AddEditMemberV5.defaultProps = {
  head: "Enter Patient Details",
  submitButtonText: "Save And Continue",
  // memberDetails: {
  //   designation: 'Mr.',
  //   first_name: 'Loke',
  //   customer_age: '25',
  //   booking_for: 'Self'
  // },
  // setMemberDetails: () => { },
  // addPackagesForMember: true,
  // backButton,
  // showDelete: true,
};

export default AddEditMemberV5;
