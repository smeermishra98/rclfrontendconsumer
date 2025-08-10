import React, { useEffect, useState } from "react";
import Image from "next/legacy/image";
import { useRouter } from "next/router";

// styles
import styles from "./uploadedPrescriptions.module.css";

// External Assets
import DeleteIcon from "../../../assets/svg/deleteIconUP.svg";
import { getFormattedDate } from "../../../shared/utils";
import {
  deletePrescription,
  getUploadedPrescriptions,
} from "../../../src/slice/uploadPrescriptionSlice-v2";
import { useDispatch, useSelector } from "react-redux";
import ConfirmModal from "../confirm-modal/confirmModal";
import PrescriptionImgPreview from "../prescription-image-preview/prescriptionImgPreview";
import { getPrescriptionData } from "../commonFunction";

const UploadedPrescription = ({
  activeMemberId,
  uploadedPrescriptionsDetails,
  page = "uploadPrescription"
}) => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  const [confirmModalRes, setConfirmModalRes] = useState(false);
  const [openPreviewModal, setOpenPreviewModal] = useState(false);
  const [previewPresIdx, setPreviewPresIdx] = useState("");
  const [id, setId] = useState();

  const prescriptionId = useSelector(
    (state) => state?.uploadPrescriptionSliceV2?.prescriptionId
  );

  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const { members } = useSelector((state) => state.uploadPrescriptionSliceV2);

  let filePreviewImg = {
    pdf: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/e225ded4-1080-40dd-9310-b913cc6f1f0d.svg",
    docx: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a07aa792-ebe7-4ee5-8d53-db13f12a5d4c.svg",
    doc: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a07aa792-ebe7-4ee5-8d53-db13f12a5d4c.svg",
  };

  let imagePreview =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c8699c0f-8246-436b-9889-d519bc2384bb.png";

  const checkFileType = (fileName) => {
    let extension = fileName?.slice(fileName.lastIndexOf(".") + 1);
    return extension;
  };

  let fileTypeRegex = /^((pdf)|(docx)|doc)$/;

  const deleteHandler = () => {
    const data = {
      token: userDetails?.user?.token,
      id: id,
      activeMemberId: activeMemberId,
    };
    if (userDetails?.user?.token) {
      dispatch(deletePrescription(data));
    }
  };

  useEffect(() => {
    if (!prescriptionId && page === "uploadedPrescription") {
      const data2 = {
        token: userDetails?.user?.token,
        activeMemberId: activeMemberId,
      };
      if (userDetails?.user?.token && activeMemberId) {
        dispatch(getUploadedPrescriptions(data2));
      }
    }
  }, [prescriptionId]);

  useEffect(() => {
    if (confirmModalRes) {
      deleteHandler();
      setOpenConfirmModal(false);
      setConfirmModalRes(false);
    }
  }, [confirmModalRes]);

  const gaEvent = async (value) => {
    let data = await getPrescriptionData(members, userDetails?.user?.token);

    gtag("event", "rx_delete_prescription_tap", {
      screen_name: "prescription",
      no_of_members: members.length,
      no_of_member_with_prescription: data?.unique_member,
      no_of_prescriptions: data?.prescription_count.length,
      tests_present: value.length > 0 ? true : false,
    });
    // Add Moengage event
    window.Moengage.track_event("rcl_rx_delete_prescription_tap", {
version: "v5",
      no_of_members: members.length,
      no_of_member_with_prescription: data?.unique_member,
      no_of_prescriptions: data?.prescription_count.length,
      tests_present: value.length > 0 ? true : false,
    });
  };

  return (
    <>
      {uploadedPrescriptionsDetails.map((data, index) => {
        return (
          <div
            className={styles.uploadedPrescription}
            key={data.id + "-" + index}
            id={`presciptionCard${index}`}
          >
            <div className={styles.uploadedPrescription__filePreview}>
              {fileTypeRegex.test(
                checkFileType(data?.prescription_images[0])
              ) ? (
                data?.prescription_images.length === 1 ? (
                  <a
                    target="_blank"
                    href={data?.prescription_images[0]}
                    rel="noopener noreferrer"
                  >
                    <div className={styles.uploadedPrescription__preview}>
                      <Image
                        src={
                          filePreviewImg[
                            checkFileType(data?.prescription_images[0])
                          ]
                        }
                        alt="file preview"
                        width={60}
                        height={114}
                        layout="responsive"
                      />
                    </div>
                  </a>
                ) : (
                  <div
                    className={styles.uploadedPrescription__preview}
                    onClick={() => {
                      setPreviewPresIdx(index);
                      setOpenPreviewModal(true);
                    }}
                  >
                    <Image
                      src={
                        filePreviewImg[
                          checkFileType(data?.prescription_images[0])
                        ]
                      }
                      alt="file preview"
                      width={60}
                      height={114}
                      layout="responsive"
                    />
                  </div>
                )
              ) : (
                <div
                  className={styles.uploadedPrescription__preview}
                  onClick={() => {
                    setPreviewPresIdx(index);
                    setOpenPreviewModal(true);
                  }}
                >
                  <Image
                    src={data?.prescription_images[0] ?? imagePreview}
                    alt="file preview"
                    width={60}
                    height={114}
                    layout="responsive"
                    objectFit="contain"
                  />
                </div>
              )}
              {data?.prescription_images.length === 1 ? null : (
                <span className={styles.uploadedPrescription__fileCount}>
                  +{data?.prescription_images.length - 1}
                </span>
              )}
            </div>
            <div className={styles.uploadedPrescription__file}>
              <div className={styles.uploadedPrescription__fileDetails}>
                <div className={styles.uploadedPrescription__fileNameDiv}>
                  <span className={styles.uploadedPrescription__fileName}>
                    {`Prescription ${index + 1}`}
                  </span>
                  <span className={styles.uploadedPrescription__uploadTime}>
                    Uploaded on {getFormattedDate(new Date(data?.created_at))}
                  </span>
                </div>
                <DeleteIcon
                  onClick={() => {
                    // deleteHandler(data?.id);
                    setId(data?.id);
                    setOpenConfirmModal(true);
                    gaEvent(data?.prescription_test.length);
                  }}
                  className={styles.uploadedPrescription__deleteIcon}
                />
              </div>
              <div
                onClick={() => {
                  router.push(
                    `/uploadprescription/prescribed-tests?prescription_id=${data?.id}`
                  );
                }}
                style={{
                  pointerEvents:
                    data?.prescription_test.length > 0 ? "all" : "none",
                }}
                className={styles.uploadedPrescription__viewTests}
              >
                {data?.gudmed_status !== "Recieved from vendor" ? (
                    "We're Finding Your Tests"
                  ) : data?.prescription_test?.length > 0 ? (
                    "View Tests For This"
                  ) : data?.error_msg ? (
                    <q>{data?.error_msg}</q>
                  ) : (
                    "“There were no tests in your prescription.”"
                  )}
              </div>
            </div>
          </div>
        );
      })}

      {openConfirmModal && (
        <ConfirmModal
          confirmMsg={"Are you sure you want to delete this prescription?"}
          setOpenConfirmModal={setOpenConfirmModal}
          openConfirmModal={openConfirmModal}
          setConfirmModalRes={setConfirmModalRes}
        />
      )}

      {openPreviewModal &&
        previewPresIdx !== "" &&
        (uploadedPrescriptionsDetails[previewPresIdx]?.prescription_images
          .length > 1 ||
          !fileTypeRegex.test(
            checkFileType(
              uploadedPrescriptionsDetails[previewPresIdx]
                ?.prescription_images[0]
            )
          )) && (
          <PrescriptionImgPreview
            setOpenPreviewModal={setOpenPreviewModal}
            openPreviewModal={openPreviewModal}
            prescriptioinImages={
              uploadedPrescriptionsDetails[previewPresIdx]?.prescription_images
            }
          />
        )}
    </>
  );
};

export default UploadedPrescription;
