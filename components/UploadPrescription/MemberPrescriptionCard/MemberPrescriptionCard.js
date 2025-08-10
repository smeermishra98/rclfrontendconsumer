import React, { useState, useEffect } from "react";
import styles from "./MemberPrescription.module.css";
import moment from "moment";
import DeleteIcon from "../../../assets/svg/DeleteMem.svg";
import ViewIcon from "../../../assets/svg/View.svg";
import HelpIcon from "../../../assets/svg/Help_pres.svg";
import { useRouter } from "next/router";
import DeleteModal from "../DeleteModal/DeleteModal";
import ViewPrescription from "../ViewPrescription/ViewPrescription";

function MemberPrescriptionCard({ prescription, index }) {
  const [open, setOpen] = useState(false);
  const [prescriptionStatus, setPrescriptionStatus] = useState();
  const [openViewModal, setOpenViewModal] = useState(false);
  const router = useRouter();

  const handleNeedHelpGtag = () => {
    window.gtag("event", "rx_need_help_btn", {
      page_title: "Upload Prescription",
    });
  };

  function getExtension(filename) {
    let parts = filename.split(".");
    return parts[parts.length - 1];
  }

  useEffect(() => {
    if (prescription?.gudmed_status !== "Recieved from vendor") {
      setPrescriptionStatus("Awaited");
    } else {
      if (
        prescription?.prescription_test?.length > 0 &&
        prescription?.prescription_test.filter((tests) => {
          return (
            tests?.test_name !== "Not available" &&
            tests?.test_name !== "N/A" &&
            tests?.test_name !== "(N/A)"
          );
        }).length > 0
      ) {
        setPrescriptionStatus("Success");
      } else {
        if (prescription?.error_msg) {
          setPrescriptionStatus("Error");
        } else {
          setPrescriptionStatus("No Test");
          // setPrescriptionStatus("Error");
        }
      }
    }
  }, []);

  const viewPrescriptionHandler = () => {
    let file = getExtension(prescription?.prescription_images[0]);

    // if (file === "pdf") {
    //   window.open(prescription?.prescription_images[0]);
    // } else {
    setOpenViewModal(true);
    // }
  };

  return (
    <div className={styles.memberPrescription__card}>
      {/* {prescriptionStatus != "Awaited" && (
        <>
          <div className={styles.top}>
            <div>
              <p>Prescribed on </p>
              <span>
                {moment(prescription?.created_at)
                  .format("DD/MMM/YYYY")
                  .replaceAll("/", " ")}
              </span>
            </div>
            <div>
              <p>Pages </p>
              <span>{prescription?.prescription_images?.length ?? "N/A"}</span>
            </div>
          </div>

          {prescriptionStatus === "Error" && (
            <div className={styles.middle}>Prescription not readable!</div>
          )}
          {prescriptionStatus === "No Test" && (
            <div className={styles.middle}>No tests found!</div>
          )}
          {prescriptionStatus === "Success" && (
            <div className={styles.middle}>Prescription {index + 1}</div>
          )}
        </>
      )}

      {prescriptionStatus === "Error" || prescriptionStatus === "No Test" ? (
        <>
          <div className={styles.bottom}>
            <a href="tel:+918988988787" className={styles.help} onClick={handleNeedHelpGtag}>
              <div className={styles.icon}>
                <HelpIcon />
              </div>
              <p>Need Help?</p>
            </a>

            <div className={styles.right}>
              <button onClick={() => router.push("/uploadprescription")}>
                Upload Again
              </button>
            </div>
          </div>
        </>
      ) : null}

      {prescriptionStatus === "Success" ? (
        <>
          <div className={styles.bottom}>
            <div className={styles.del_icon} onClick={() => setOpen(true)}>
              <DeleteIcon />
            </div>

            <div className={styles.right}>
              <div
                className={styles.del_icon}
                onClick={() => setOpenViewModal(true)}
              >
                <ViewIcon />
              </div>

              <button
                onClick={() =>
                  router.push(
                    `/uploadprescription/prescribed-tests/?prescription_id=${prescription?.id}`
                  )
                }
              >
                Check Tests
              </button>
            </div>
          </div>
        </>
      ) : null}

      {prescriptionStatus === "Awaited" ? (
        <>
          <InProgressCard />
        </>
      ) : null} */}

      <>
        <div className={styles.top}>
          <div>
            <p>Prescribed on </p>
            <span>
              {moment(prescription?.created_at)
                .format("DD/MMM/YYYY")
                .replaceAll("/", " ")}
            </span>
          </div>
          <div className={styles.pages}>
            <p>{prescription?.prescription_images?.length == 1 ? "Page" : "Pages"}</p>
            <span>{prescription?.prescription_images?.length ?? "N/A"}</span>
          </div>
        </div>

        <div className={styles.middle}>
          Tap &#39;Call Now&#39; to receive your tests{" "}
        </div>

        <div className={styles.bottom}>
          <div className={styles.left}>
            <div className={styles.del_icon} onClick={() => setOpen(true)}>
              <DeleteIcon />
            </div>

            <div
              className={styles.del_icon}
              onClick={() => {
                viewPrescriptionHandler();
              }}
            >
              <ViewIcon />
            </div>
          </div>
          <div className={styles.right}>
            <a href="tel:+918988988787" className={styles.help}>
              <div className={styles.icon}>
                <HelpIcon />
              </div>
              <p>Call Now</p>
            </a>
          </div>
        </div>
      </>

      <DeleteModal
        open={open}
        setOpen={setOpen}
        presId={prescription?.id}
        memberId={prescription?.family_member}
      />

      <ViewPrescription
        open={openViewModal}
        setOpen={setOpenViewModal}
        images={prescription?.prescription_images}
      />
    </div>
  );
}

export default MemberPrescriptionCard;

function InProgressCard() {
  return (
    <div className={styles.progress__card__container}>
      <h4>We’re working on your recent prescription(s)</h4>
      <p>
        we'll notify you within 15 mins when the test are ready. You can book
        the test and get reports only.
      </p>
    </div>
  );
}
