import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";
import ShimmerCard from "../../components/shimmerCard/shimmerCard";
import Loader from "../../components/Loader/Loader"

// components
// import Footer from "../../components/Footer";
import Header from "../../components/Header";
import MobileTitleBar from "../../components/mobileTitleBar/mobileTitleBar";
import MemberCard from "../../components/Prescription/members-drawer/member-card/memberCard";
import ReportCard from "../../components/my-reports/report-card/reportCard";
import NoReports from "../../components/Prescription/no-prescription/noPrescription";

// styles
import styles from "./myReports.module.css";

// slices
import { getUniqueMembers } from "../../src/slice/uploadPrescriptionSlice-v2";
import { getReports } from "../../src/slice/BookingSlice";

const Reports = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [activeMemberId, setActiveMemberId] = useState("");
  const [windowWidth, setWindowWidth] = useState();

  // gettting loggedIn user's detail
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);

  const userProfileDetials = useSelector(
    (state) => state.loginPageSlice?.useProfile?.profile
  );

  useEffect(() => {
    const data = {
      token: userDetails?.user?.token,
      number: userProfileDetials?.phonenumber
        ? userProfileDetials?.phonenumber
        : userProfileDetials?.username,
    };
    if (userDetails?.user?.token && members.length < 1 && data.number) {
      dispatch(getUniqueMembers(data));
      // dispatch(getMembers(data));
    }
  }, [userDetails?.user?.token, userProfileDetials?.phonenumber]);

  useEffect(() => {
    const data = {
      token: userDetails?.user?.token,
      member_id: activeMemberId,
    };
    if (userDetails?.user?.token && data?.member_id) {
      dispatch(getReports(data));
    }
  }, [userDetails?.user?.token, activeMemberId]);

  // getting family members list
  const { members, pending } = useSelector((state) => state.uploadPrescriptionSliceV2);

  // getting family members list
  const { reports } = useSelector((state) => state.BookingSlice);

  // window width
  useEffect(() => {
    if (window.screen) {
      setWindowWidth(window.screen.width);
    }
  }, []);

  const handleBack = async () => {
    router.back();
    if (windowWidth < 480 && !(router.query.from === "homePage")) {
      window.showProfileDrawer = true;
    }
  };

  return (
    <>
      {windowWidth > 480 && <Header />}
      <div className="mobileOnDesk_background">
        <div
          className="mobileOnDesk"
          style={windowWidth > 480 ? { height: "auto" } : { height: "100vh" }}
        >
          <MobileTitleBar title={"Reports"} onBack={() => handleBack()} />
          {pending && <ShimmerCard forceShimmer cardBorderRadius={"5px"} cardHeight={"190px"} cardWidth={"100%"} />}
          {!pending && members.length > 0 && (
            <section className={styles.reports__familyMembers__sec}>
              <MemberCard
                familyMemberDetails={members}
                showBottomArrow={true}
                setActiveMemberId={setActiveMemberId}
              />
            </section>
          )}

          <section
            className={styles.reports__sec}
            style={
              members.length < 1
                ? {
                    marginTop: "-24px",
                  }
                : //     : reports?.results?.length < 1
                  //     ? { minHeight: "100vh" }
                  {}
            }
          >
            {reports?.results?.length > 0 && (
              <p className={styles.reports__secHeading}>
                Check Out Your Reports!
              </p>
            )}
            <ReportCard reports={reports} activeMemberId={activeMemberId} />
            {(pending || reports === "loading") && <Loader />}
            {!pending && (reports?.results?.length < 1 || members.length < 1) && (
              <>
                <NoReports
                  heading={"There are no reports!"}
                  subHeading={
                    "You can book a test with us and take charge of your health"
                  }
                  imgSrc={
                    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/3b8f80b2-7adb-4911-ae67-5b0ffc586d98.png"
                  }
                />
                <div
                  className={styles.reports__CTA_btn}
                  onClick={() => {
                    router.push("/search");
                  }}
                >
                  Book Test Now
                </div>
              </>
            )}
          </section>
        </div>
      </div>
      {/* {windowWidth > 480 && <Footer />} */}
    </>
  );
};

export default Reports;
