import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { resetDeleteMemberReponse } from "../../src/slice/BookingSlice";
import Button from "../Button/Button";
import { CircularProgress } from "@mui/material";


import styles from "./familyMember.module.css";

interface IProps {
  closeModal: () => void;
  deleteFamilyMember: () => void;
}

const DeleteMember: React.FC<IProps> = ({ closeModal, deleteFamilyMember }) => {
  const dispatch = useDispatch<any>();

  const { deleteMemberResponse, deleteMemberPending } = useSelector(
    (state: any) => state.BookingSlice
  );

  const router = useRouter();

  // checking the response received from the API to check if the user was deleted or not
  // if successful resetting the "deleteMemberResponse" state and going back to "Family & Friends" page
  useEffect(() => {
    if(deleteMemberResponse?.status === "Deleted") {
        dispatch(resetDeleteMemberReponse());
       router.replace("/dashboard/familyfriends")
    }
  }, [deleteMemberResponse])



  return (
    <div className={styles.deleteMember}>
      <p>Are you sure you want to delete this member ?</p>
      <div className={styles.deleteMember__buttons}>
        <Button
          disabled={deleteMemberPending ? true : false}
          type="button"
          onClick={closeModal}
        >
          No
        </Button>
        <Button
          type="button"
          onClick={deleteFamilyMember}
          disabled={deleteMemberPending ? true : false}
        >
          {deleteMemberPending ? (
            <CircularProgress size={"15px"} thickness={7} />
          ) : (
            "Yes"
          )}
        </Button>
      </div>
    </div>
  );
};

export default DeleteMember;
