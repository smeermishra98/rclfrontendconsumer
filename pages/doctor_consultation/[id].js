import { useRouter } from "next/router";
import Image from "next/legacy/image";
import CircularProgress from "@mui/material/CircularProgress";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import AppLayout from "../../layout/appLayout";
import { openDoctorCunsultation } from "../../src/slice/doctorCon";
import drConfrim from "../../assets/images/dr_confirm.png";
import thanskMsg from "../../assets/images/thanks_msg.png";
import { store } from "../../src/store";
import styles from "./doc.module.css";

function DoctorConsultation() {
  const [searchBookingId, setSearchBookingId] = useState(false);
  const [isNoClicked, setIsNoClicked] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const data = {
    id: router?.query?.id,
    add: router?.query?.add ?? false,
  };
  useEffect(() => {
    if (router?.query?.id && searchBookingId) {
      setLoading(true);
      store.dispatch(openDoctorCunsultation(data));
    }
  }, [searchBookingId]);

  const docCunsulErrorRes = useSelector(
    (state) => state.DoctorCunsultationSlice
  );

  useEffect(() => {
    if (
      docCunsulErrorRes &&
      docCunsulErrorRes.DoctorCunsultation &&
      Object.keys(docCunsulErrorRes.DoctorCunsultation).length > 0
    ) {
      setLoading(false);
    }
  }, [docCunsulErrorRes]);

  return (
    <AppLayout>
      <div
        className={styles.container}
        style={{
          backgroundColor:
            !searchBookingId && !isNoClicked
              ? "rgba(162, 162, 162, 0.5)"
              : isNoClicked
              ? "#fff"
              : searchBookingId
              ? "#fff"
              : "rgba(162, 162, 162, 0.5)",
        }}
      >
        {!searchBookingId ? (
          <>
            {!isNoClicked && (
              <div className={styles.drContainer}>
                <p>Do you want a report consultation for your booking?</p>
                <div className={styles.drContainer__btns}>
                  <button type="button" onClick={() => setIsNoClicked(true)}>
                    No
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchBookingId(true)}
                  >
                    Yes
                  </button>
                </div>
              </div>
            )}
            {isNoClicked && (
              <div className={styles.drThanks}>
                <div className={styles.dr__thanks}>
                  <Image layout="fill" src={thanskMsg} alt="thanks msg" />
                </div>
                <div className={styles.dr__message}>
                  <p>&ldquo;Thank you for choosing Redcliffe&rdquo;</p>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className={styles.dr__confirm}>
            {loading && (
              <div className={styles.dr__loading}>
                <CircularProgress />
              </div>
            )}
            {Object.keys(docCunsulErrorRes.DoctorCunsultation).length > 0 && (
              <>
                <div className={styles["dr__confirm-img"]}>
                  <Image
                    layout="fill"
                    src={drConfrim}
                    alt="confirmation image"
                  />
                </div>
                <div className={styles.dr__message}>
                  <p>&ldquo;Thank you for choosing Redcliffe&rdquo;</p>
                  {docCunsulErrorRes.DoctorCunsultation.errors && (
                    <p
                      style={{
                        color: docCunsulErrorRes?.DoctorCunsultation?.errors
                          ? "#e00646"
                          : "",
                      }}
                    >
                       {`"${docCunsulErrorRes?.DoctorCunsultation?.errors?.replace("doctor", "report")}"`}
                    </p>
                  )}
                  {!docCunsulErrorRes.DoctorCunsultation.errors && (
                    <p>{`"One of our health advisors will get in touch with you within 72 hours"`}</p>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
export default DoctorConsultation;
