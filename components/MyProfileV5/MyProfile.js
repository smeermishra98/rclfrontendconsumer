import React, { useEffect } from "react";
import { useRouter } from "next/router";
import styles from "./MyProfile.module.css";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../src/slice/loginSlice";
import { getVIP_Status } from "../../src/slice/userSlice";
import { getUserProfile } from "../../src/slice/LoginPageSlice";
import { useCart } from "../../src/providers/cart";
import MemberSection from "./MemberSection/MemberSection";
import MyDetails from "./MyDetails/MyDetails";
import { useDeviceType } from "../../customHooks";

import Familyimg from "../../assets/svg/familyimg.svg";
import Prescriptionimg from "../../assets/svg/prescriptionimg.svg";
import Addressimg from "../../assets/svg/addressimg.svg";
import Bookings from "../../assets/svg/bookings.svg";
import Redcashimg from "../../assets/svg/redcashimg.svg";
import Vipmembership from "../../assets/svg/vipmembership.svg";
import { CiLogout } from "react-icons/ci";

const MyProfile = () => {
  const router = useRouter();
  const deviceType = useDeviceType();
  const dispatch = useDispatch();
  const VIP_Status = useSelector(getVIP_Status);

  const customerData = useSelector(
    (state) => state?.loginPageSlice?.useProfile?.profile
  );

  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const { resetCart, subscriptionInCart, deleteCart } = useCart();

  const handleMyProfile = () => {
    if (deviceType === "mobile") {
      router.back();
    }
  };

  const myDetailsMenuItems = [
    {
      name: "Family Members",
      href: "/dashboard/familyfriends",
      Icon: Familyimg,
    },
    {
      name: "Prescription",
      href: "/uploadprescription/listing",
      Icon: Prescriptionimg,
    },
    {
      name: "Address book",
      href: "/dashboard/myaddress",
      Icon: Addressimg,
    },
    {
      name: "Bookings & Reports",
      href: "/dashboard/orders",
      Icon: Bookings,
    },
  ];

  const myBenefitsMenuItems = [
    {
      name: "Redcash",
      amount: "Available Balance:",
      href: "/dashboard/myredcash",
      Icon: Redcashimg,
    },
    {
      name:
        !subscriptionInCart.subscription && VIP_Status
          ? "VIP Membership"
          : "Become a VIP",
      href: "/subscription",
      Icon: Vipmembership,
    },
  ];

  useEffect(() => {
    if (!customerData) {
      const token = userDetails?.user?.token;
      !customerData && dispatch(getUserProfile({ token: token }));
    }
  }, []);

  useEffect(() => {
    if (deviceType === "mobile")
      document.body.style.overflow = "hidden"
    else
      document.body.style.overflow = "auto"
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [deviceType])

  const handleLogout = () => {
    //----------------------GA--------------------------------
    window.gtag("event", "logout", {
      page_title: "Profile Page",
    });

    dispatch(logout());
    resetCart();
    if (sessionStorage.getItem('booking-edit')) {
      sessionStorage.removeItem('booking-edit');
      deleteCart();
    }
    router.push("/");
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  return (
    <div className={styles.myprofile_container} id="mobile-profile-menu">
      {deviceType === "mobile" ? (
        <div className={styles.myprofile_header}>
          <div className={styles.myprofile_header_container}>
            <div className={styles.myprofileicon} onClick={handleMyProfile}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0180172e-17bb-4fdf-985d-814c3ab995ee.png"
                width={25}
                height={25}
                alt="Arrow Icon"
                quality={100}
              />
            </div>
            <span className={styles.myprofile_text}>My Profile</span>
          </div>
          <div className={styles.myprofile_logout} onClick={handleLogout}>
            Logout
          </div>
        </div>
      ) : null}

      <div className={styles.mobileMenu__body}>
        <MemberSection customerData={customerData} />
        <MyDetails heading={"My Details"} menuItems={myDetailsMenuItems} />
        <MyDetails
          heading={"My Benefits"}
          menuItems={myBenefitsMenuItems}
          customerData={customerData}
        />
        {deviceType === "desktop" ? (
          <div className={styles.myprofile_logout} onClick={handleLogout}>
            <CiLogout color={"#838587"} size={20} /> Logout
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default MyProfile;
