import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { FiUpload } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import {
  setloginSliderstate,
} from "../../../src/slice/LoginPageSlice";
import { useCart } from "../../../src/providers/cart";
import { userStatus } from "../commonFunction";
import ErrorSlider from "../ErrorSlider/ErrorSlider";
import { useDeviceType } from "../../../customHooks";
import Header from "../../Header";
import { clearPrescriptionId } from "../../../src/slice/uploadPrescriptionSlice-v2";
import { getMembers, selectMembers } from "../../../src/slice/userSlice";

// styles
import styles from "./chooseFrom.module.css";
import styles1 from "../../../pages/uploadprescription/uploadprescription.module.css";
import MobileTitleBar from "../../MobileTitleBarV2/index";

// External Assests
import CameraIcon from "../../../assets/svg/Camera.svg";
import GalleryIcon from "../../../assets/svg/Gallery.svg";

const ChooseFrom = ({ files, setFiles, filtteredPrescriptions, time }) => {
  const router = useRouter();
  const deviceType = useDeviceType();
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const [openAlertModal, setOpenAlertModal] = useState(null);
  const [screenwidth, setScreenwidth] = useState("");
  const members = useSelector(selectMembers);

  useEffect(() => {
    setScreenwidth(screen.width);
    dispatch(getMembers());
    dispatch(clearPrescriptionId());
  }, []);

  const stateToken = useSelector(
    (state) => state?.loginPageSlice?.userDetails?.user
  );

  const { cart } = useCart();

  const userProfileDetials = useSelector(
    (state) => state.loginPageSlice?.useProfile?.profile
  );

  useEffect(() => {
    if (openAlertModal === false) {
      async function gTag() {
        const user = (await userStatus(
          userProfileDetials?.phonenumber
            ? userProfileDetials?.phonenumber
            : userProfileDetials?.username
        ).already_exists)
          ? "new_user"
          : "repeat_user";
        gtag("event", "rx_upload_again_tap", {
          screen_name: "prescription",
          items_in_cart: cart.length,
          cart_value: getCartValue(),
          user,
          time_spent: (new Date() - time) / 1000,
        });
        // Add moengage event
        window.Moengage?.track_event("rx_upload_again_tap", {
          version: "v5",
          screen_name: "prescription",
          items_in_cart: cart.length,
          cart_value: getCartValue(),
          user,
          time_spent: (new Date() - time) / 1000,
        });
      }
      gTag();
    }
  }, [openAlertModal]);

  useEffect(() => {
    if (typeof window !== undefined) {
      if (!localStorage.getItem("user")) {
        dispatch(setloginSliderstate(true));
      }
    }
  }, []);

  function getExtension(filename) {
    let parts = filename.split(".");
    return parts[parts.length - 1];
  }

  const fileHandler = (e) => {
    let media = e.target.files;

    if (media.length < 6) {
      const fileType = ["jpg", "jpeg", "png", "doc", "docx", "pdf"];

      const images = Array.prototype.slice.call(media);

      let newFiles = [];
      let isFileValid = true;

      for (let i = 0; i < images.length; i++) {
        let fileSize = images[i].size / 1024 / 1024;
        if (fileSize > 15) {
          setError(`<strong>Please select files under 15 MB.</strong>`);
          setOpenAlertModal(true);
          isFileValid = false;
        } else if (
          !fileType?.includes(getExtension(images[i].name.toLowerCase()))
        ) {
          setError(`<strong>Please upload an image, doc or pdf</strong>`);
          setOpenAlertModal(true);
          isFileValid = false;
        } else {
          newFiles.push(images[i]);
        }
      }
      isFileValid && setFiles([...newFiles]);
    } else {
      setOpenAlertModal(true);
      setError(`<strong>You can only select upto 5 files.</strong>`);
    }

    e.target.value = "";
  };

  const getCartValue = () => {
    let value = 0;

    cart.forEach((c) => {
      if (c?.product?.package?.package_city_prices) {
        value = value + c?.product?.package?.package_city_prices.offer_price;
      } else {
        value = value + c?.product?.package?.offer_price;
      }
    });
    return value;
  };

  const backGa = async () => {
    gtag("event", "back_tap", {
      screen_name: "prescription",
      items_in_cart: cart.length,
      cart_value: getCartValue(),
      user: stateToken ? "loggedIn" : "notLoggedIn",
      time_spent: (new Date() - time) / 1000,
    });
    // Add moengage event
    window.Moengage?.track_event("back_tap", {
      version: "v5",
      screen_name: "prescription",
      items_in_cart: cart.length,
      cart_value: getCartValue(),
      user: stateToken ? "loggedIn" : "notLoggedIn",
      time_spent: (new Date() - time) / 1000,
    });

    // if (router.query.source === "profile") {
    //   router.push("/uploadprescription/listing");
    // } else {
    //   router.push("/");
    // }

    router.back();

    if (screenwidth < 480 && router.query.from === "profileDrawer") {
      window.showProfileDrawer = true;
    }
  };

  return (
    <>
      {deviceType === "mobile" ? null : (
        <>
          <Header />
        </>
      )}

      <div className={styles.title__bar__wrap}>
        <MobileTitleBar title={"Upload Prescription"} onBack={() => backGa()} />
      </div>

      {/* {filtteredPrescriptions?.length > 0 && (
        <PersonaliseProductCard
          filtteredPrescriptions={filtteredPrescriptions}
        />
      )} */}
      <div
        // onClick={() => createPrescriptionHandler()}
        className={styles.chooseFrom__container}
        id="choose_form"
      >
        <div className={styles.chooseFrom} id="choose_form__mobile">
          <p className={styles.chooseFrom__heading}>
            Upload prescription using
          </p>
          <div className={styles.chooseFrom__upload}>
            <div
              className={styles.chooseFrom__upload_camera}
              onClick={() => {
                gtag("event", "rx_camera", {
                  page_title: "Upload Prescription",
                });
                // Add moengage event
                window.Moengage?.track_event("rx_camera_tap", {
                  version: "v5",
                  screen_name: "prescription",
                  items_in_cart: cart.length,
                  cart_value: getCartValue(),
                  user: "logged-in",
                });
              }}
            >
              <div className={styles.chooseFrom__camera_image}>
                <CameraIcon />
              </div>
              <span className={styles.chooseFrom__camera_text}>Camera</span>
              <input
                accept="image/*"
                id="icon-button-file"
                type="file"
                capture="environment"
                onChange={(e) => fileHandler(e)}
                multiple
                disabled={!stateToken ? true : false}
              />
            </div>

            <p>Or</p>

            <div
              className={styles.chooseFrom__upload_gallery}
              onClick={() => {
                gtag("event", "rx_gallery", {
                  page_title: "Upload Prescription",
                });
                // Add moengage event
                window.Moengage?.track_event("rx_gallery_tap", {
                  version: "v5",
                  screen_name: "prescription",
                  items_in_cart: cart.length,
                  cart_value: getCartValue(),
                  user: "logged-in",
                });
              }}
            >
              <div className={styles.chooseFrom__gallery_image}>
                <GalleryIcon />
              </div>
              <span className={styles.chooseFrom__gallery_text}>Gallery</span>
              <input
                type="file"
                name=""
                id=""
                onChange={(e) => fileHandler(e)}
                multiple
                accept=".jpg,.jpeg,.png,.doc,.docx,.pdf"
                disabled={!stateToken ? true : false}
              />
            </div>
          </div>
          {!stateToken && (
            <div
              onClick={() => {
                dispatch(setloginSliderstate(true));

                gtag("event", "rx_gallery_tap", {
                  screen_name: "prescription",
                  items_in_cart: cart.length,
                  cart_value: getCartValue(),
                  user: "notLoggedIn",
                });
                // Add moengage event
                window.Moengage?.track_event("rx_gallery_tap", {
                  version: "v5",
                  screen_name: "prescription",
                  items_in_cart: cart.length,
                  cart_value: getCartValue(),
                  user: "notLoggedIn",
                });
              }}
              className={styles.chooseFrom__overlay}
            ></div>
          )}
        </div>

        <div className={styles.chooseFrom__desktop} id="choose_form__desktop">
          <div className={styles.chooseFrom__desktop__input}>
            <div className={styles.chooseFrom__text}>
              <FiUpload size={22} />

              <h5>Drag and Drop here</h5>
              <span>or</span>
              <p>Browse Files</p>
            </div>

            <input
              multiple
              type="file"
              name=""
              id=""
              onChange={(e) => fileHandler(e)}
              accept=".jpg,.jpeg,.png,.doc,.docx,.pdf,.heic"
            />
            {!stateToken && (
              <div
                onClick={() => dispatch(setloginSliderstate(true))}
                className={styles.chooseFrom__overlay}
              ></div>
            )}
          </div>
        </div>
      </div>

      {/* <HowItWorks /> */}

      {filtteredPrescriptions && members?.length > 0 && (
        <section className={styles1.section_toMyPrescriptions}>
          <div
            className={styles1.toMyPresciptions__link}
            onClick={() => {
              router.push("/uploadprescription/listing");
            }}
          >
            <span className={styles1.toMyPresciptions__link_text}>
              Please check your uploaded prescriptions in your{" "}
              <strong>{"profile > prescriptions"}</strong>
            </span>

            <button>Show my prescriptions</button>
          </div>
        </section>
      )}

      {/* {openAlertModal && (
        <AlertModal
          iconSrc="https://staticcdn.redcliffelabs.com/media/gallary-file/None/9f6e9efe-bf3f-4f01-8677-52c94086ba64.png"
          imgWidth={43}
          imgHeight={40}
          drawerDesc={error}
          altText="Warn"
          btnText="Upload Again"
          setOpenAlertModal={setOpenAlertModal}
          openAlertModal={openAlertModal}
        />
      )} */}

      <ErrorSlider
        open={openAlertModal}
        setOpen={setOpenAlertModal}
        error={error}
        iconSrc="https://staticcdn.redcliffelabs.com/media/gallary-file/None/9f6e9efe-bf3f-4f01-8677-52c94086ba64.png"
      />
    </>
  );
};

export default ChooseFrom;
