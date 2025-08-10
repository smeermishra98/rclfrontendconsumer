import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import AlertModal from "../../Prescription/alert-modal/alertModal";
import Header from "../../HeaderV5/Header";
import { useDeviceType } from "../../../customHooks";

// styles
import styles from "./addMorePrescription.module.css";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";

// External Assests
import CrossIcon from "../../../assets/svg/crossIcon.svg";
import MobileTitleBar from "../../MobileTitleBarV2/index";
import { createPrescription } from "../../../src/slice/uploadPrescriptionSlice-v2";
import { CircularProgress } from "@mui/material";
import { userStatus } from "../commonFunction";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import BackModal from "../../UploadPrescription/BackModal/BackModal";

// var fs = require("fs");

const AddMorePrescription = ({ files, setFiles, time }) => {
  const dispatch = useDispatch();
  const deviceType = useDeviceType();
  const router = useRouter();
  const [images, setImages] = useState([...files]);
  const [error, setError] = useState("");
  const [openAlertModal, setOpenAlertModal] = useState(null);
  const [backModal, setBackModal] = useState(false);

  const prescriptionId = useSelector(
    (state) => state?.uploadPrescriptionSliceV2?.prescriptionId
  );
  const stateToken = useSelector(
    (state) => state?.loginPageSlice?.userDetails?.user
  );
  const loading = useSelector(
    (state) => state?.uploadPrescriptionSliceV2?.pending
  );

  const userProfileDetials = useSelector(
    (state) => state.loginPageSlice?.useProfile?.profile
  );

  useEffect(() => {
    if (prescriptionId) {
      var form = new FormData();

      for (let i = 0; i < images.length; i++) {
        form.append("files", images[i]);
      }

      const _token = JSON.parse(localStorage.getItem("user")).token;

      axios
        .patch(
          `${PrefixApi}booking/prescription/upload-images/${prescriptionId}`,
          form,
          {
            headers: {
              Authorization: `Token ${_token}`,
            },
          }
        )
        .then((res) => {
          router.replace("/uploadprescription/select-member");
        });
    }
  }, [prescriptionId]);

  const removeHandler = (i) => {
    let data = images;

    data.splice(i, 1);
    setImages([...data]);
    setFiles([...data]);
  };

  function getExtension(filename) {
    let parts = filename.split(".");
    return parts[parts.length - 1];
  }

  const fileHandler = (e) => {
    let media = e.target.files;

    if (images?.length + media.length > 5) {
      setError("You can only select upto 5 files.");
      setOpenAlertModal(true);
    } else {
      const fileType = ["jpg", "jpeg", "png", "doc", "docx", "pdf"];

      const imagesInput = Array.prototype.slice.call(media);
      let newFiles = [];

      imagesInput?.map((img) => {
        let fileSize = img.size / 1024 / 1024;
        if (fileSize > 15) {
          setError("Please select files under 15 MB.");
          setOpenAlertModal(true);
        } else if (!fileType?.includes(getExtension(img.name?.toLowerCase()))) {
          setError("Please upload image, doc or pdf file.");
          setOpenAlertModal(true);
        } else {
          newFiles.push(img);
        }
      });

      setImages([...images, ...newFiles]);
    }
    e.target.value = "";
  };

  const submitHandler = async () => {
    if (images.length > 0) {
      // deprecated call remove it later
      // const data = {
      //   body: {
      //     name: userName,
      //     phone_no: userProfileDetials?.phonenumber ? userProfileDetials?.phonenumber : userProfileDetials?.username,
      //     city: userCity,
      //     message: "",
      //     source: "prescription",
      //     url: "https://redcliffelabs.com/uploadprescription",
      //   },
      // };

      //dispatch(generateLead(data));

      dispatch(
        createPrescription(
          userProfileDetials?.phonenumber
            ? userProfileDetials?.phonenumber
            : userProfileDetials?.username
        )
      );

      const user = (await userStatus(
        userProfileDetials?.phonenumber
          ? userProfileDetials?.phonenumber
          : userProfileDetials?.username
      ).already_exists)
        ? "new_user"
        : "repeat_user";
      gtag("event", "rx_continue_tap", {
        screen_name: "prescription",
        no_of_pages: images.length,
        file_type: getExtension(images[images.length - 1].name),
        user,
      });
      if (window.Moengage) {
        window.Moengage.track_event("rcl_upload_prescription", {
version: "v5",
          screen_name: "prescription",
          no_of_pages: images.length,
          file_type: getExtension(images[images.length - 1].name),
          user,
        });
      }
    } else {
      setOpenAlertModal(true);
      setError("Please select files first");
    }
  };

  const getPreview = (file) => {
    if (
      getExtension(file.name) === "doc" ||
      getExtension(file.name) === "docx"
    ) {
      return "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c02fcdb4-e0a6-490d-9554-e17b11e2b9f6.png";
    } else if (getExtension(file.name?.toLowerCase()) === "pdf") {
      return "https://staticcdn.redcliffelabs.com/media/gallary-file/None/8f1eaaf0-0c41-470d-a9bb-46ab475025b0.png";
    } else {
      return URL.createObjectURL(file);
    }
  };

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 1,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  const onBack = () => {
    setBackModal(true);
  };

  return (
    <>
      {deviceType === "mobile" ? null : (
        <>
          <Header />
        </>
      )}

      <div className={styles.addMorePrescription} id="addMorePresc">
        <MobileTitleBar
          title={"Upload Prescription"}
          showConfirmModal={true}
          onBack={onBack}
        />
        <div className={styles.addMorePrescription__yourPres}>
          <div className={styles.addMorePrescription__files}>
            <div className={styles.addMorePrescription_mono__file__wrapper}>
              {images?.map((file, index) => (
                <div
                  key={index}
                  className={styles.addMorePrescription__file__mono}
                >
                  <CrossIcon
                    className={styles.addMorePrescription__crossIcon}
                    onClick={() => removeHandler(index)}
                  />
                  <Image
                    src={getPreview(file)}
                    alt="file preview"
                    width={153}
                    height={131}
                    layout="responsive"
                    style={{
                      objectFit: "contain",
                    }}
                  />
                </div>
              ))}

              {images.length < 5 && (
                <div className={styles.addMorePrescription__addNewFile}>
                  <span className={styles.addMorePrescription__addNewFile_text}>
                    <input
                      type="file"
                      multiple
                      name=""
                      id=""
                      accept=".jpg,.jpeg,.png,.doc,.docx,.pdf"
                      onChange={(e) => fileHandler(e)}
                    />
                    + Add More
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          onClick={() => {
            !loading && submitHandler();
          }}
          className={styles.addMorePrescription__continueBtn}
        >
          {loading === true ? (
            <CircularProgress
              className={styles.addingToCart}
              style={{ cursor: "pointer" }}
              thickness={7}
              size="15px"
            />
          ) : (
            "Confirm"
          )}
        </div>
      </div>

      {openAlertModal && (
        <AlertModal
          iconSrc="https://staticcdn.redcliffelabs.com/media/gallary-file/None/1a8cd4b9-6085-4b45-8c10-e56a1d50075e.png"
          imgWidth={43}
          imgHeight={40}
          drawerDesc={error ? error : "Please select files first."}
          altText="Warn"
          btnText={
            error === "You can only select upto 5 files." ||
            error === "Please select files first"
              ? "OK"
              : "Upload Again"
          }
          setOpenAlertModal={setOpenAlertModal}
          openAlertModal={openAlertModal}
        />
      )}

      {backModal && (
        <BackModal
          open={backModal}
          setOpen={setBackModal}
          files={files}
          setFiles={setFiles}
        />
      )}
    </>
  );
};

export default AddMorePrescription;

const CustomLeftArrow = ({ onClick, ...rest }) => {
  return (
    <div className={styles.carousal__btn__left} onClick={() => onClick()}>
      <BsChevronLeft size={25} color={"#fff"} />
    </div>
  );
};

const CustomRightArrow = ({ onClick, ...rest }) => {
  return (
    <div className={styles.carousal__btn__right} onClick={() => onClick()}>
      <BsChevronRight size={25} color={"#fff"} />
    </div>
  );
};
