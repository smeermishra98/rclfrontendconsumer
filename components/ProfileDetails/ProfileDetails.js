import React from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import styles from "./ProfileDetails.module.css";
import Link from "next/link";
import { useDeviceType } from "../../customHooks";
import MobileTitleBarV2 from "../MobileTitleBarV2";
import EditProfile from "../../assets/svg/editProfile.svg";

const ProfileDetails = () => {
  const router = useRouter();
  const deviceType = useDeviceType();
  const customerData = useSelector(
    (state) => state?.loginPageSlice?.useProfile?.profile
  );

  const backMyProfile = async () => {
    router.back();
  };

  return (
    <>
      <section className={styles.mydetails_section}>
        {deviceType !== "mobile" ? (
          <span className={styles.mydetails_desktop_heading}>My Profile</span>
        ) : (
          <MobileTitleBarV2
            title={"My Profile"}
            onBack={() => backMyProfile()}
          />
        )}
        <div className={styles.mydetails_container}>
          <div className={styles.mydetails_container_box}>
            <div className={styles.mydetails_container_value}>
              <span className={styles.mydetails_name}>Name</span>
              <p className={styles.mydetails__heading}>
                {customerData?.fullname ?? "Guest"}
              </p>
            </div>
            <div className={styles.mydetails_gender_box}>
              <div className={styles.mydetails_container_gender}>
                <span className={styles.mydetails_name}>Gender</span>
                <p className={styles.mydetails__heading}>
                  {customerData?.gender}
                </p>
              </div>
              <div className={styles.mydetails_container_gender}>
                <span className={styles.mydetails_name}>Age</span>
                <p className={styles.mydetails__heading}>{customerData?.age}</p>
              </div>
            </div>
            <div className={styles.mydetails_container_value}>
              <span className={styles.mydetails_name}>Mobile number</span>
              <p className={styles.mydetails__heading}>
                {customerData?.phonenumber}
              </p>
            </div>
            <div className={styles.mydetails_container_value}>
              <span className={styles.mydetails_name}>Email Id</span>
              <p className={styles.mydetails__heading}>{customerData?.email}</p>
            </div>
            <Link href="/dashboard/userprofile?edit=true">
              <button className={styles.mydetails_edit_btn}>
                <EditProfile />
                Edit Profile
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProfileDetails;
