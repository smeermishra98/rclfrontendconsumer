import React, { useState } from "react";
import { SwipeableDrawer } from "@mui/material";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  isMobile,
} from "../../../shared/utils";
import { RxCross2 } from "react-icons/rx";
import styles from "./ConfirmMerge.module.css";
import axios from "axios";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import { useSelector } from "react-redux";
import { CircularProgress } from "@mui/material";
import { useDispatch } from "react-redux";
import { getMembers } from "../../../src/slice/userSlice";

function ConfirmMerge({
  open,
  setOpen,
  primaryMember,
  members,
  setCheckedState,
  setSelectMember,
  setMessage,
}) {
  const token = useSelector(
    (state) => state.loginPageSlice?.userDetails?.user?.token
  );
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const submitHandler = async () => {
    setLoading(true);
    const duplicateMem = members?.filter((m) => m.id !== primaryMember?.id);

    for (let index = 0; index < duplicateMem.length; index++) {
      const element = duplicateMem[index]?.id;

      await axios
        .post(
          `${PrefixApi}lead/merge-member/`,
          {
            main_member_id: primaryMember?.id,
            duplicate_member_id: element,
          },
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        )
        .then(() => {})
        .catch((err) => {
          setMessage(
            err?.response?.message ?? "Something went wrong. Please try again."
          );
        });
    }

    setLoading(false);
    setOpen(false);
    setCheckedState([]);
    setSelectMember();
    setMessage("Members successfully merged");
    dispatch(getMembers({ token: token }));
  };

  const closeHandler = () => {
    setOpen(false);
    setLoading(false);
    setCheckedState([]);
    setSelectMember();
  };

  return (
    <div>
      <SwipeableDrawer
        anchor={getDrawerAnchor()}
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => {
          closeHandler();
        }}
        sx={{
          "& .MuiDrawer-paper": {
            // height: getDrawerHeight(),
            borderRadius: getDrawerBorderRadius(),
            overflowY: isMobile() ? "visible" : "scroll",
          },
          "&.MuiDrawer-modal": {
            zIndex: "2100",
          },
        }}
      >
        <div className={styles.confirm__merge__wrapper}>
          <div className={styles.top}>
            <h2>Merge These Patients?</h2>

            <div>
              <RxCross2
                size={18}
                onClick={() => {
                  closeHandler();
                }}
              />
            </div>
          </div>
          <div className={styles.seperate}></div>

          <div className={styles.bottom}>
            <p>
              The action cannot be reversed. Are you sure you want to proceed?
            </p>

            <div className={styles.btn__wrapper}>
              <button
                disabled={loading}
                onClick={() => {
                  submitHandler();
                }}
              >
                {loading ? (
                  <CircularProgress
                    size={22}
                    thickness={6}
                    style={{ color: "#000" }}
                  />
                ) : (
                  "Yes"
                )}
              </button>
              <button
                onClick={() => {
                  closeHandler();
                }}
              >
                No
              </button>
            </div>
          </div>
        </div>
      </SwipeableDrawer>
    </div>
  );
}

export default ConfirmMerge;
