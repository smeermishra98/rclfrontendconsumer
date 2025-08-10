import React, { useState, useEffect } from "react";
import {
  getMembers,
  selectMembers,
  selectMemberLoading,
} from "../../../src/slice/userSlice";
import { useSelector, useDispatch } from "react-redux";
import styles from "./PrescriptionListing.module.css";
import MemberAccordion from "../MemberAccordion/MemberAccordion";
import EmptyScreen from "../EmptyScreen/EmptyScreen";
import { CircularProgress } from "@mui/material";

function PrescriptionListing() {
  const dispatch = useDispatch();
  const userDetails = useSelector(
    (state) => state.loginPageSlice.userDetails?.user
  );
  const members = useSelector(selectMembers);
  // const members = [];
  const loading = useSelector(selectMemberLoading);
  const [expand, setExpand] = useState();

  useEffect(() => {
    if (userDetails) {
      const data = { token: userDetails?.token };

      if (!members) dispatch(getMembers(data));
    }
  }, [userDetails]);

  return (
    <div className={styles.prescription__listing__container}>
      <h4>My Prescription</h4>

      {loading ? (
        <>
          <div className={styles.loading}>
            <CircularProgress
              style={{ color: "#659ac9" }}
              size={50}
              thickness={5}
            />
          </div>
        </>
      ) : (
        <>
          {members?.length > 0 ? (
            <div className={styles.prescription__list__wrapper} >
              {members?.map((m, index) => (
                <div key={index}>
                  <MemberAccordion
                    memberDetails={m}
                    index={index}
                    expand={expand}
                    setExpand={setExpand}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.empty__screen__wrpper}>
              <EmptyScreen
                height={128}
                width={128}
                head={"Your uploaded prescription will appear here"}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default PrescriptionListing;
