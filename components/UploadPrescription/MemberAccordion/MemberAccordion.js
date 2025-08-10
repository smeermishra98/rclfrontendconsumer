import React from "react";
import styles from "./MemberAccordion.module.css";
import { BsChevronDown } from "react-icons/bs";
import { useSelector, useDispatch } from "react-redux";
import { getUploadedPrescriptions } from "../../../src/slice/uploadPrescriptionSlice-v2";
import MemberPrescriptionCard from "../MemberPrescriptionCard/MemberPrescriptionCard";
import NoPrescription from "../../../assets/svg/NoPres.svg";
import { CircularProgress } from "@mui/material";
import Link from "next/link";

function MemberAccordion({ memberDetails, index, expand, setExpand }) {
  const dispatch = useDispatch();

  const userDetails = useSelector(
    (state) => state.loginPageSlice.userDetails?.user
  );

  const memberPrescription = useSelector(
    (state) => state.uploadPrescriptionSliceV2?.uploadedPrescriptions
  );

  const loading = useSelector(
    (state) => state.uploadPrescriptionSliceV2?.familyMemberPrescriptionLoading
  );

  const expandHandler = (id) => {
    if (expand === index) {
      setExpand(null);
    } else {
      setExpand(index);
    }

    const data = { token: userDetails?.token, activeMemberId: id };
    dispatch(getUploadedPrescriptions(data));
  };

  return (
    <div className={styles.member__card__container}>
      <div
        className={styles.upper__section}
        onClick={() => expandHandler(memberDetails?.id)}
      >
        <div className={styles.left}>
          <p>
            {memberDetails.first_name} {memberDetails.last_name ?? ""}
          </p>

          <div className={styles.vertical__line} />

          <p>{memberDetails.customer_age}</p>

          <div className={styles.vertical__line} />

          <p>{memberDetails.customer_gender}</p>
        </div>
        <div
          className={styles.right}
          style={{
            transform: expand === index && "rotate(180deg)",
          }}
        >
          <BsChevronDown color="#000" size={15} />
        </div>
      </div>

      {expand === index ? (
        <>
          <div className={styles.lower__section}>
            <div className={styles.inner__wrap}>
              {loading ? (
                <div className={styles.member__accordion__loader}>
                  <CircularProgress
                    style={{ color: "#659ac9" }}
                    size={50}
                    thickness={5}
                  />
                </div>
              ) : (
                <>
                  {memberPrescription.results.length > 0 ? (
                    <>
                      {memberPrescription?.results?.map((pres, index) => {
                        return (
                          <MemberPrescriptionCard
                            key={index}
                            prescription={pres}
                            index={index}
                          />
                        );
                      })}
                    </>
                  ) : (
                    <div className={styles.empty_pres__wrapper}>
                      <NoPrescription />

                      <p>
                        To upload prescription, <Link href='/uploadprescription'> start here </Link>
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

export default MemberAccordion;
