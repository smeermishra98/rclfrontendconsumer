import React, { useEffect, useState } from "react";
import styles from "./Family.module.css";
import {
  addFamilyMember,
  updateFamilyMemberDetails,
  getFamilyMemberDetails,
} from "../../src/slice/CartPageSlice";
import { useDispatch } from "react-redux";
import { BiChevronDown } from "react-icons/bi";

function AddFamilyMember({
  setAddEdit,
  memberDetails,
  setMemberDetails,
  type,
  setHeading,
}) {
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState("");
  const [namePrefix, setNamePrefix] = useState("Mr");
  const [relation, setRelation] = useState("self");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [errorFirstNameMessage, setFirstNameErrorMessage] = useState("");
  const [errorLastNameMessage, setLastNameErrorMessage] = useState("");
  const [errorRelation, setErrorRelation] = useState("");
  const [image, setImage] = useState(null);
  const [ageValidation, setAgeValidation] = useState({
    age: true,
  });

  // Validation States -----
  const [nameError, setNameError] = useState("");

  useEffect(() => {
    if (
      namePrefix == "Mrs" ||
      namePrefix == "Miss" ||
      namePrefix == "Ms" ||
      namePrefix == "Baby Girl" ||
      namePrefix == "Smt"
    ) {
      setGender("Female");
    } else if (namePrefix == "Other") {
      setGender("Other");
    } else {
      setGender("Male");
    }
  }, [namePrefix]);

  //HANDEL USERNAME FUNCTON BELOW THIS COMMENT
  const handelUserName = (e) => {
    setFirstName(e.target.value);
    setNameError("");
    let characterRegex = /^[A-Za-z ]+$/;
    if (e.target.value == "") {
      setNameError("");
    } else if (!e.target.value.match(characterRegex)) {
      setNameError("Enter a valid name");
    } else {
      setNameError("");
    }
  };

  //HANDEL RELATION FUNCTON BELOW THIS COMMENT
  // const handelRelation = (e) => {
  //   setRelation(e.target.value);
  //   setRelationError("");
  //   let characterRegex = /^[A-Za-z ]+$/;
  //   if (e.target.value == "") {
  //     setRelationError("");
  //   } else if (!e.target.value.match(characterRegex)) {
  //     setRelationError("Enter a valid relation");
  //   } else {
  //     setRelationError("");
  //   }
  // };

  const [dob, setDob] = useState("");
  useEffect(() => {
    if (type === "add") {
      setNamePrefix("Mr");
      setFirstName("");
      setRelation("self");
      setDob("");
      setGender("Male");
    }
  }, []);

  useEffect(() => {
    if (type === "edit") {
      if (
        memberDetails?.designation === "Mrs" ||
        memberDetails?.designation === "Miss" ||
        memberDetails?.designation === "Ms" ||
        memberDetails?.designation === "Smt"
      ) {
        setNamePrefix("Ms");
      } else if (memberDetails?.designation === "Baby Boy") {
        setNamePrefix("Baby Boy");
      } else if (memberDetails?.designation === "Baby Girl") {
        setNamePrefix("Baby Girl");
      } else if (memberDetails?.designation === "Other") {
        setNamePrefix("Other");
      } else {
        setNamePrefix("Mr");
      }

      // setNamePrefix(
      //   memberDetails?.designation === null ? "Mr" : memberDetails?.designation
      // );

      setFirstName(memberDetails?.first_name);
      setRelation(
        memberDetails?.relation === null || memberDetails?.relation === ""
          ? "self"
          : memberDetails?.relation?.toLowerCase()
      );
      setAge(memberDetails?.customer_age);

      if (memberDetails?.customer_gender === "Female") {
        setGender("Female");
      } else {
        setGender("Male");
      }
    }
  }, [memberDetails]);

  const verifyAge = (type) => {
    if (type === "age") {
      if (parseInt(age) < 5 || parseInt(age) > 104) {
        setAgeValidation((prev) => ({
          ...prev,
          age: false,
        }));
      }
    }
  };

  const handleUpdateDetails = (e) => {
    setHeading("My Family & Friends");
    e.preventDefault();
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
      body: {
        designation: namePrefix,
        first_name: firstName,
        customer_gender: gender,
        customer_age: age,
        file: image,
        id: 287,
        relation: relation,
        customer_age: age,
      },
      id: memberDetails?.id,
    };
    if (firstName.replace(/\s/g, "").length === 0) {
      setFirstNameErrorMessage("Please Enter First Name");
      setLastNameErrorMessage("");
    } else {
      setFirstNameErrorMessage("");
      setLastNameErrorMessage("");
      setErrorRelation("");
      if (type === "add") {
        dispatch(addFamilyMember(data));
        window.Moengage?.track_event("rcl_add_family_member", data.body);
        setAddEdit(false);
        setNamePrefix("");
        setFirstName("");
        setRelation("self");
        setAge("");
        setGender("");
      } else {
        dispatch(updateFamilyMemberDetails(data));
        setMemberDetails({
          designation: namePrefix,
          first_name: firstName,
          relation: relation,
          customer_gender: gender,
          customer_age: age,
          id: memberDetails?.id,
          image: image,
        });
        setNamePrefix("");
        setFirstName("");
        setRelation("self");
        setAge("");
        setGender("");
        setAddEdit(false);
      }
      dispatch(getFamilyMemberDetails(data));
    }
  };

  const handleCancelClick = () => {
    setAddEdit(false);
    setHeading("My Family & Friends");
  };

  return (
    <form onSubmit={handleUpdateDetails} onAbort={() => setAddEdit(false)}>
      <div className={`${styles.addff_container} w_100`}>
        <div className={styles.addff_heading}>Enter Details</div>

        <div className={`${styles.detail_row} `}>
          <div className={`${styles.pInfo_textDivEditPrefix}`}>
            <label className={`font_bold font_2ren`}>Name* </label>
            <div className={styles.addff_selectCon}>
              <select
                className={`${styles.inputField} normal_text  font_bold`}
                required
                onChange={(e) => setNamePrefix(e.target.value)}
                name="salutation"
              >
                <option selected={namePrefix == "Mr"} value="Mr">
                  Mr.
                </option>
                {/* <option selected={namePrefix == "Mrs"} value="Mrs">
                  Mrs.
                </option> */}
                {/* <option selected={namePrefix == "Miss"} value="Miss">
                  Miss
                </option> */}
                <option selected={namePrefix == "Ms"} value="Ms">
                  Ms.(Mrs./Miss)
                </option>
                {/* <option selected={namePrefix == "Smt"} value="Smt">
                  Smt.
                </option> */}
                <option selected={namePrefix == "Baby Boy"} value="Baby Boy">
                  Baby Boy
                </option>
                <option selected={namePrefix == "Baby Girl"} value="Baby Girl">
                  Baby Girl
                </option>
                {type === 'edit' && namePrefix == "Other" && 
                  <option selected={namePrefix == "Other"} value="Other">
                    Other
                  </option>
                }
              </select>
              <BiChevronDown />
            </div>
          </div>

          <div
            className={`${styles.addff_textDivEdit} ${styles.pInfo_textDivEditName}`}
          >
            <input
              type="text"
              placeholder="Enter Name"
              value={firstName}
              onChange={handelUserName}
              required
              className={`${styles.inputField} normal_text   font_bold`}
            />
            <p className={styles.errorMsgName}>{nameError}</p>
          </div>
        </div>

        <div className={`${styles.detail_row}`}>
          <div
            className={`${styles.addff_textDivEdit} ${styles.pInfo_textDivEditGender}`}
          >
            <label className={`font_bold font_2ren`}>Gender</label>
            <input
              className={`${styles.inputField} normal_text   font_bold`}
              disabled
              defaultValue="Male"
              type="text"
              value={gender}
            />
          </div>

          <div
            className={`${styles.addff_textDivEdit} ${styles.pInfo_textDivEditAge}`}
          >
            <label className={`font_bold font_2ren`}>Age</label>
            <input
              type="number"
              placeholder="Enter Your Age"
              onWheel={(e) => e.target.blur()}
              onInput={(e) => {
                e.target.value = Math.max(0, parseInt(e.target.value))
                  .toString()
                  .slice(0, 3);
              }}
              value={age}
              min="5"
              max="110"
              required
              onChange={(e) => setAge(e.target.value)}
              className={`${styles.inputField} normal_text   font_bold`}
              onBlur={() => verifyAge("age")}
              onFocus={() => {
                setAgeValidation((prev) => ({
                  ...prev,
                  age: true,
                }));
              }}
            />
            <p className={styles.errorMsg}>
              {" "}
              {!ageValidation.age && "Please Enter Age Between 5 To 110"}
            </p>
          </div>
        </div>

        <div className={`${styles.detail_row}`}>
          <div className={`${styles.addff_textDivEditRelation}`}>
            <label htmlFor="relation">How Are You Related</label>
            <div className={styles.addff_selectCon}>
              <select
                required
                name="relation"
                id=""
                defaultValue="self"
                onChange={(e) => setRelation(e.target.value)}
              >
                <option selected={relation == "self"} value="self">
                  Self
                </option>
                <option selected={relation == "father_in_law"} value="father_in_law">
                  Father/Father in Law
                </option>
                <option selected={relation == "mother_in_law"} value="mother_in_law">
                  Mother/Mother in Law
                </option>
                <option selected={relation == "son_in_law"} value="son_in_law">
                  Son/Son in Law
                </option>
                <option selected={relation == "daughter_in_law"} value="daughter_in_law">
                  Daughter/Daughter in Law
                </option>
                <option selected={relation == "spouse"} value="spouse">
                  Spouse
                </option>
                {/* <option selected={relation == "Family"} value="Family">
                  Family
                </option> */}
                <option selected={relation == "friend"} value="friend">
                  Friend
                </option>
                <option selected={relation == "other"} value="other">
                  Other
                </option>
              </select>
              <BiChevronDown />
            </div>
          </div>
        </div>

        <div
          className={`${styles.editff_btnContainer} d_flex d_JSB w_100  font_2ren py-1`}
        >
          <button
            className={`btn normal_text ${styles.btn} ${styles.btnCancle}`}
            onClick={handleCancelClick}
          >
            Cancel
          </button>
          <button
            className={`btn text_white normal_text ${styles.btn} ${styles.btnSave}`}
            type="submit"
            disabled={nameError ? "disabled" : ""}
          >
            Save
          </button>
        </div>
      </div>
    </form>
  );
}

export default AddFamilyMember;
