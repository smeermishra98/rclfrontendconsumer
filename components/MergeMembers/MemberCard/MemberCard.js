import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./MemberCard.module.css";
import { BsChevronDown } from "react-icons/bs";
import EditIcon from "../../../assets/svg/edit.svg";
import { CircularProgress } from "@mui/material";
import { getRelation } from "../../../shared/utils";
import Modal from "../../Modal/Modal";
import { useRouter } from "next/router";
import { getReports } from "../../../src/slice/BookingSlice";
import { unwrapResult } from "@reduxjs/toolkit";
import { reportDaysDifference } from "../../../helperFunctions/reportDaysDifference";

function MemberCard({ member, setOpen, setDrawerHead, setMemberDetails }) {
  const dispatch = useDispatch();

  const [expand, setExpand] = useState(false);
  const [openReportModal, setOpenReportModal] = useState(false);
  const [reportsLoading, setReportsLoading] = useState(false);
  const { userDetails } = useSelector(state => state.loginPageSlice);

  const editHandler = () => {
    setOpenReportModal(false);
    setOpen(true);
    setDrawerHead("Edit member");
    setMemberDetails(member);
  };

  const getMemberReports = async () => {
    setReportsLoading(true);
    const response = await dispatch(getReports({
      member_id: member?.id,
      token: userDetails?.user?.token
    }))

    const reports = unwrapResult(response)?.results;

    setReportsLoading(false);

    if(reports?.length === 0) {
      editHandler();
      return;
    }

    const latestReport = reports[0];

    const isReportPresentWithin3Days = reportDaysDifference(latestReport);

    if(isReportPresentWithin3Days) {
      setOpenReportModal(true);
    } else {
      editHandler();
    }
  }

  const router = useRouter();

  return (
    <>
    <div className={styles.member__card__container}>
      <div className={styles.upper__section} onClick={() => setExpand(!expand)}>
        <div className={styles.left}>
          <p>
            {member?.first_name} {member?.last_name ?? ""}
          </p>

          <div className={styles.vertical__line} />

          <p>{member?.customer_age}</p>

          <div className={styles.vertical__line} />

          <p>{member?.customer_gender}</p>
        </div>
        <div
          className={styles.right}
          style={{
            transform: expand && "rotate(180deg)",
          }}
        >
          <BsChevronDown color="#000" size={15} />
        </div>
      </div>

      <div
        className={styles.lower__section}
        style={{
          height: expand ? "212px" : "0px",
          border: expand ? "1px solid #d9d9d9" : "0px",
          marginBottom: expand ? "20px" : "0px",
        }}
      >
        {/* {!member?.is_synced && ( */}
          <div className={styles.edit__btn} onClick={getMemberReports}>
            {reportsLoading ? <CircularProgress size="20px" /> : <EditIcon className={styles.edit__icon} />}
          </div>
        {/* )} */}

        <div className={styles.inner__wrap}>
          <div className={styles.top}>
            <div className={styles.mono}>
              <p>Name</p>
              <p>
                {member?.first_name} {member?.last_name ?? ""}
              </p>
            </div>
          </div>

          <div className={styles.middle}>
            <div className={styles.mono}>
              <p>Gender</p>
              <p>{member?.customer_gender}</p>
            </div>
            <div className={styles.mono}>
              <p>Age</p>
              <p>{member?.customer_age}</p>
            </div>
          </div>

          <div className={styles.bottom}>
            <div className={styles.mono}>
              <p>How are you related</p>
              <p>{getRelation(member?.relation)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Modal open={openReportModal} setOpen={setOpenReportModal}>
      <div className={styles.report__modal}>
        <p>Do you want to edit details in your current booking/report?</p>
        <div className={styles.report__buttons}>
          <button type="button" onClick={() => router.push(`/dashboard/orders?tab=reports&member_id_highlight=${member?.id}`)}>Yes</button>
          <button type="button" onClick={() => editHandler()}>No</button>
        </div>
      </div>
    </Modal>
    </>
  );
}

export default MemberCard;
