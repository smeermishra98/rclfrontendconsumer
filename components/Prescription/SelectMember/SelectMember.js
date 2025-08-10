import React, { useEffect, useState } from "react";
import styles from "./SelectMember.module.css";
import { getMembers } from "../../../src/slice/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineRight } from "react-icons/ai";
import AddEditMember from "../../AddEditMemberV5/AddEditMemberDrawerV5";
import axios from "axios";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import { useRouter } from "next/router";
import CircularProgress from "@mui/material/CircularProgress";
import { clearPrescriptionId } from "../../../src/slice/uploadPrescriptionSlice-v2";

function SelectMember() {
  const router = useRouter();

  const [open, setOpen] = useState(false);

  const dispatch = useDispatch();
  const userDetails = useSelector(
    (state) => state.loginPageSlice.userDetails?.user
  );
  const members = useSelector((state) => state?.user?.members);
  const loading = useSelector((state) => state.user?.memberLoading);
  // const loading = true;
  const prescriptionId = useSelector(
    (state) => state.uploadPrescriptionSliceV2?.prescriptionId
  );

  useEffect(() => {
    if (userDetails) {
      const data = { token: userDetails?.token };

      dispatch(getMembers(data));
    }
  }, [userDetails]);

  const mapFamilyMemberToPrescription = (id) => {
    const _token = JSON.parse(localStorage.getItem("user")).token;

    axios
      .patch(
        `${PrefixApi}booking/prescription/edit/${prescriptionId}`,

        { family_member: id },
        {
          headers: {
            Authorization: `Token ${_token}`,
          },
        }
      )
      .then((res) => {
        router.replace({
          pathname: "/uploadprescription/success",
        });
        window.loadingRes = false;
        dispatch(clearPrescriptionId());
      });
  };

  const handleMemSelectGtag = () => {
    window.gtag("event", "rx_member_select", {
      page_title: "Upload Prescription",
    });
  };

  return (
    <div className={styles.select__member__wrapper}>
      {members?.length > 0 && <h2>Select an existing member</h2>}

      {loading ? (
        <div className={styles.loader_div}>
          <CircularProgress size={40} thickness={6} />
        </div>
      ) : (
        <>
          <div
            className={styles.member__card__wrapper}
            onClick={handleMemSelectGtag}
          >
            {members?.map((member) => (
              <div
                className={styles.member__card}
                onClick={() => mapFamilyMemberToPrescription(member?.id)}
              >
                <div>
                  <p>
                    {member?.first_name} {member?.last_name ?? ""}
                  </p>
                  <div></div>
                  <p> {member?.customer_age} </p>
                  <div></div>
                  <p>{member?.customer_gender}</p>
                </div>

                <AiOutlineRight size={15} />
              </div>
            ))}
          </div>

          <button onClick={() => setOpen(true)} className={styles.add_btn}>
            + Add Member
          </button>

          <AddEditMember
            open={open}
            setOpen={setOpen}
            submitButtonText={"Save"}
          />
        </>
      )}
    </div>
  );
}

export default SelectMember;
