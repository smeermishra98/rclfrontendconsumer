import React, { useState, useEffect } from "react";
import styles from "./SelfRelation.module.css";
import { RxCross2 } from "react-icons/rx";
import {
  selectMembers,
  updateMember,
  selectMemberLoading,
} from "../../../src/slice/userSlice";
import { useSelector, useDispatch } from "react-redux";
import { CircularProgress } from "@mui/material";

function SelfRelation({
  setOpen,
  setFormOpen,
  open,
  setMemberDetails,
  memberDetails,

  setMainRelation,
}) {
  const [selfMember, setSelfMember] = useState("");
  const [relation, setRelation] = useState("");
  const members = useSelector(selectMembers);
  const dispatch = useDispatch();
  const loading = useSelector(selectMemberLoading);

  useEffect(() => {
    for (let i = 0; i < members?.length; i++) {
      const element = members[i];
      if (element?.relation === "self") {
        setSelfMember(element);
        setRelation(element?.relation);
      }
    }
  }, [members]);

  useEffect(() => {
    if (!loading && open) {
      setOpen(!open);
      setFormOpen(true);
    }
  }, [loading]);

  const relationOptions = [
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
  ];

  const handleSubmit = () => {
    const data = {
      id: selfMember?.id,
      body: {
        relation: relation,
      },
    };

    dispatch(updateMember(data));
    if (relation !== "self")
      if (memberDetails) {
        let updatedMember = { ...memberDetails, relation: "self" };
        setMemberDetails(updatedMember);
      } else {
        setMainRelation("self");
      }
  };

  const closeHandler = () => {
    setOpen(false);
    setFormOpen(true);
    setMemberDetails(memberDetails);
  };

  return (
    <div className={styles.self__relation__container}>
      <div className={styles.top}>
        <h2>You can only have one patient as Self</h2>

        <RxCross2 onClick={() => closeHandler()} />
      </div>
      <div className={styles.middle}>
        <p>
          You might change the relation of
          <strong> {selfMember?.first_name} (self) </strong> from below or
          select a different relation for the new patient
        </p>

        <div className={styles.input__wrapper}>
          {relationOptions?.map((rel, index) => (
            <div className={styles.mono__input} key={index}>
              <label htmlFor={`relation_${index}`}> {rel?.text} </label>
              <input
                type="radio"
                name="relation"
                id={`relation_${index}`}
                value={rel?.value}
                checked={rel?.value === relation}
                onChange={() => setRelation(rel?.value)}
              />
            </div>
          ))}
        </div>
      </div>
      <div className={styles.bottom}>
        <button onClick={() => closeHandler()}>Cancel</button>
        <button disabled={loading} onClick={() => handleSubmit()}>
          {loading ? (
            <CircularProgress
              size={22}
              thickness={6}
              style={{ color: "white" }}
            />
          ) : (
            "Confirm"
          )}
        </button>
      </div>
    </div>
  );
}

export default SelfRelation;
