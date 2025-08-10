import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RED_ADD_MEMBERS } from "../../../shared/variables";
import {
  isMobile,
  ripple,
  capitalizeString,
  getDrawerAnchor,
  getDrawerBorderRadius,
} from "../../../shared/utils";
import { selectUserDetails } from "../../../src/slice/LoginPageSlice";
import {
  updateMember,
  addMember,
  selectMemberLoading,
  selectAddedMember,
  selectUserError,
  resetAddedMember,
  resetError,
} from "../../../src/slice/userSlice";
import { SwipeableDrawer } from "@mui/material";

import { useCart } from "../../../src/providers/cart";
import { CircularProgress } from "@mui/material";
import styles from "./AddEditMember.module.css";
import Select from "../SelectComponent/SelectComponent";
import { RxCross2 } from "react-icons/rx";
import DeleteIcon from "../../../assets/svg/delete-icon.svg";
import DeleteMemberModal from "../../AddEditMemberV5/DeleteMemberV5";

const AddEditMember = ({
  head,
  submitButtonText,
  memberDetails,
  setOpen,
  product,
  backButton,
  setMemberDetails,
}) => {
  const dispatch = useDispatch();
  const { loading, setErrorMessage, setError } = useCart();

  const [salutation, setSalutation] = useState("Mr");
  const [name, setName] = useState("");
  const [gender, setGender] = useState("Male");
  const [age, setAge] = useState("");
  const [relation, setRelation] = useState("self");
  const [addEditMemberLoading, setAddEditMemberLoading] = useState(false);
  const [showRelationOptions, setShowRelationOptions] = useState(false);
  const [showGenderOptions, setShowGenderOptions] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const userDetails = useSelector(selectUserDetails);
  const memberLoading = useSelector(selectMemberLoading);
  const addedMember = useSelector(selectAddedMember);
  const userError = useSelector(selectUserError);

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
        if (window?.Moengage)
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
      //----------------End Track Event----------------

      dispatch(resetError());
      if (!product) {
        dispatch(resetAddedMember());
        setAddEditMemberLoading(false);
        if (setOpen) {
          setOpen(false);
        }
      }
    }
  }, [memberLoading, addedMember, userError]); //loading

  useEffect(() => {
    if (addEditMemberLoading && !loading && !product) {
      setAddEditMemberLoading(false);
      if (setOpen) {
        setOpen(false);
      }
    }
  }, [product, loading]);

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

  const relationChangeHandler = (newRelation) => {
    setRelation(newRelation);
  };

  const buttonClickHandler = (e) => {
    ripple(e, 250);
  };

  const addEditMemberHandler = (e) => {
    e.preventDefault();
    const token = userDetails?.user?.token;
    if (token) {
      const data = {
        body: {
          designation: salutation,
          first_name: capitalizeString(name),
          customer_gender: gender,
          customer_age: age,
          file: null,
          id: 287,
          relation: relation,
        },
      };
      if (memberDetails) {
        data.id = memberDetails.id;
        dispatch(updateMember(data));
      } else {
        // if (product) {
        //   data.productId = product?.package?.id;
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

  useEffect(() => {
    if (memberDetails) {
      // memberDetails.designation &&
      //   salutationChangeHandler(memberDetails.designation);
      memberDetails.first_name &&
        nameChangeHandler(null, memberDetails.first_name);
      memberDetails.customer_age &&
        ageChangeHandler(null, memberDetails.customer_age);
      memberDetails.booking_for &&
        relationChangeHandler(memberDetails?.booking_for?.toLowerCase());
    } else {
      // salutationChangeHandler("");
      setName("");
      setAge("");
      setRelation("self");
      setGender("Male");
    }
  }, [memberDetails]);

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

  const genderHandler = (newGender) => {
    setGender(newGender);
  };

  return (
    <>
      <div
        id="add-edit-member"
        className={styles.add__patient__form}
        style={{
          width: isMobile() ? (backButton ? "100%" : "90%") : "100%",
          // border: "2px solid",
          // borderColor: members.length ? "white" : "#f6f6f6"
          paddingBottom: !isMobile() ? "21px" : backButton ? "20px" : "20px",
          overflow: !isMobile()
            ? "visible"
            : showRelationOptions
              ? "visible"
              : "auto",
        }}
      >
        {isMobile() && backButton && <hr />}
        <div className={styles.add__patient__top}>
          <h2>{head}</h2>

          {backButton ? (
            <RxCross2
              onClick={() => {
                setOpen(false);
              }}
            />
          ) : null}
        </div>
        <div className={styles.seperation} />
        <form onSubmit={addEditMemberHandler}>
          <div className={styles.add__patient__mono__div}>
            <p>Full Name</p>

            <div className={styles.add_patient__input__wrapper}>
              {/* <div>
              <Select
                direction={"down"}
                options={getSalutationSelectOptions()}
                setShowOptions={setShowRelationOptions}
                selectedValue={salutation}
                setSelectedValue={salutationChangeHandler}
                idSuffix={"gender-" + memberDetails?.id}
              />
            </div> */}

              {/* <select name="" id="add-member-salutation" className={styles.select} onChange={(e) => salutationChangeHandler(e.target.value)} value={salutation}>
              <option value="Mr">Mr.</option>
              <option value="Ms">Ms.(Mrs./Miss)</option>
              <option value="Baby Boy">Baby Boy</option>
              <option value="Baby Girl">Baby Girl</option>
              <option value="Other">Other</option>
            </select> */}

              <input
                type="text"
                placeholder="Enter Name"
                className={styles.input}
                value={name}
                onChange={(e) => nameChangeHandler(e, e.target.value)}
                pattern="^([A-Za-z]+[ ]?)+$"
                onInvalid={(e) =>
                  e.target.setCustomValidity("Enter a Valid Name")
                }
                onInput={(e) => {
                  if (e.target.value.match(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)) {
                    e.target.setCustomValidity("");
                  } else {
                    e.target.setCustomValidity("Enter a Valid Name");
                  }
                }}
                required
                style={{
                  width: isMobile()
                    ? backButton
                      ? "calc(90vw - 155px)"
                      : "calc(90vw - 190px)"
                    : "300px",
                  textTransform: "capitalize",
                  // borderColor: name ? "#f6f6f6" : ""
                }}
              // autoFocus={backButton ? true : false}
              />
            </div>
          </div>
          <div className={styles.add_patient__input__wrapper_second}>
            <div className={styles.add__patient__mono__div}>
              <p>Gender</p>

              <Select
                direction={"down"}
                options={[
                  { value: "Male", text: "Male" },
                  { value: "Female", text: "Female" },
                  { value: "Others", text: "Others" },
                ]}
                selectedValue={gender}
                setSelectedValue={genderHandler}
                setShowOptions={setShowGenderOptions}
                idSuffix={"gender-" + memberDetails?.id}
              ></Select>
            </div>
            <div className={styles.add__patient__mono__div}>
              <p>Age </p>

              <input
                id="add-member-name-input"
                type="number"
                placeholder="Enter Age"
                className={styles.input}
                value={age}
                max={getMaxAge()}
                min={getMinAge()}
                onChange={(e) => ageChangeHandler(e, e.target.value)}
                onInvalid={(e) => {
                  if (salutation === "Baby Boy" || salutation === "Baby Girl")
                    e.target.setCustomValidity(
                      `Age must be between ${RED_ADD_MEMBERS.BABY_MIN_AGE} and ${RED_ADD_MEMBERS.BABY_MAX_AGE}`
                    );
                  //Baby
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
                style={{
                  width: isMobile()
                    ? backButton
                      ? "calc(90vw - 155px)"
                      : "calc(90vw - 190px)"
                    : "300px",
                  // borderColor: name ? "#f6f6f6" : ""
                }}
              />
            </div>
          </div>
          <div className={styles.add__patient__mono__div}>
            <p>How are you related</p>
            <div className={styles.add_patient__input__wrapper_last}>
              <div>
                <Select
                  direction={isMobile() ? (backButton ? "up" : "down") : "down"}
                  options={[
                    { value: "self", text: "Self" },
                    { value: "father_in_law", text: "Father/Father in Law" },
                    { value: "mother_in_law", text: "Mother/Mother in Law" },
                    { value: "son_in_law", text: "Son/Son in Law" },
                    {
                      value: "daughter_in_law",
                      text: "Daughter/Daughter in Law",
                    },
                    { value: "spouse", text: "Spouse" },
                    { value: "friend", text: "Friend" },
                    { value: "other", text: "Other" },
                  ]}
                  setShowOptions={setShowRelationOptions}
                  selectedValue={relation}
                  setSelectedValue={relationChangeHandler}
                  idSuffix={"relation-" + memberDetails?.id}
                />
              </div>
            </div>
          </div>

          <div className={styles.button__wrapper}>
            {memberDetails && (
              <div
                className={styles.delete__icon}
                onClick={() => {
                  setOpen(false);
                  setOpenDelete(true);
                }}
              >
                <DeleteIcon />
              </div>
            )}

            <button
              onClick={buttonClickHandler}
              type="submit"
              className={styles.add__patient__submit__btn}
              style={{
                width: memberDetails ? "80%" : "100%",
              }}
            >
              {addEditMemberLoading ? (
                <CircularProgress
                  size={22}
                  thickness={6}
                  style={{ color: "white" }}
                />
              ) : (
                submitButtonText
              )}
            </button>
          </div>
        </form>
      </div>

      <SwipeableDrawer
        anchor={getDrawerAnchor()}
        open={openDelete}
        onOpen={() => setOpenDelete(true)}
        onClose={() => {
          setOpenDelete(false);
        }}
        sx={{
          "& .MuiDrawer-paper": {
            // height: getDrawerHeight(),
            borderRadius: getDrawerBorderRadius(),
          },
          "&.MuiDrawer-modal": {
            zIndex: "2100",
          },
        }}
        keepMounted={false}
      >
        <DeleteMemberModal
          setOpenAddEditMember={() => { }}
          setOpenDelete={setOpenDelete}
          memberDetails={memberDetails}
        />
      </SwipeableDrawer>
    </>
  );
};

AddEditMember.defaultProps = {
  head: "Enter Patient Details",
  submitButtonText: "Save And Continue",
  // memberDetails: {
  //   designation: 'Mr.',
  //   first_name: 'Loke',
  //   customer_age: '25',
  //   booking_for: 'Self'
  // },
};

export default AddEditMember;
