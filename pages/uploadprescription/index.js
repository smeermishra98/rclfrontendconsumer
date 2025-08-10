import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import dynamic from "next/dynamic";
import Loader from "../../components/Loader/Loader";

// styles
import styles from "./uploadprescription.module.css";

// Reusable Components

// slices
import { getAllPrescriptions } from "../../src/slice/uploadPrescriptionSlice-v2";
import useLogin from "../../shared/utils/useLogin";

const UploadFile = dynamic(
  () => import("../../components/Prescription/UploadFile/UploadFile"),
  { ssr: false }
);

const Prescription = () => {
  const dispatch = useDispatch();
  const [windowWidth, setWindowWidth] = useState(480);
  const [filtteredPrescriptions, setFiltteredPrescriptions] = useState([]);

  const { prescriptionPageLoading } = useSelector(
    (state) => state.uploadPrescriptionSliceV2
  );

  // Handling Screen Size Change
  useEffect(() => {
    if (window.screen) {
      setWindowWidth(window.screen.width);
    }
  }, []);

  // gettting loggedIn user details
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);

  const showLoginScreen = useLogin();

  useEffect(() => {
    const data = {
      token: userDetails?.user?.token,
    };
    if (data.token) {
      dispatch(getAllPrescriptions(data));
    }
  }, [userDetails?.user?.token]);

  const allPrescriptions = useSelector(
    (state) => state.uploadPrescriptionSliceV2.allPrescriptions
  );

  useEffect(() => {
    setFiltteredPrescriptions(
      allPrescriptions?.results?.length > 0 ? true : false
    );
  }, [allPrescriptions.results]);

  return (
    <>
      <div className="mobileOnDesk_background">
        <div className="mobileOnDesk">
          {!showLoginScreen && prescriptionPageLoading ? (
            <Loader />
          ) : (
            <section
              className={styles.section_chooseFrom}
              style={{ width: "100%" }}
            >
              <UploadFile filtteredPrescriptions={filtteredPrescriptions} />
            </section>
          )}
        </div>
      </div>
    </>
  );
};

export default Prescription;
