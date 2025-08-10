import React, { useEffect, useState } from "react";
import ProfileEdit from "../../components/Dashboard/ProfileEdit";
import Footer from "../../components/Footer";
import DashboardMenu from "../../components/Dashboard/DashboardMenu";
import Header from "../../components/Header";
import styles from "../../components/Imaging/ImagingHeader/HeaderStyles.module.css";
import { useRouter } from "next/router";
import ProfileDetails from "../../components/ProfileDetails/ProfileDetails";

function Userprofile() {
  const router = useRouter();
  const [editProfile, setEditProfile] = useState(false);

  useEffect(() => {
    if (router?.query?.edit === "true") {
      setEditProfile(true);
    } else {
      setEditProfile(false);
    }
  }, [router.query]);

  return (
    <>
      <div className={`${styles.up_outerDiv}`}>
        <Header />
      </div>
      <div className={styles.desktopView}>
        <DashboardMenu name = {"userprofile"}>
          {editProfile ? <ProfileEdit /> : <ProfileDetails />}
        </DashboardMenu>
      </div>
      <div className={`${styles.up_outerDiv}`}>
        <Footer />
      </div>
    </>
  );
}

export default Userprofile;
