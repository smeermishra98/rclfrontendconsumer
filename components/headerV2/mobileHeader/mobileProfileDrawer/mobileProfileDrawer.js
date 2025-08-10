import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";
import Image from "next/legacy/image";
import { Drawer } from "@mui/material";

import { logout } from "../../../../src/slice/loginSlice";
import { getUserProfile } from "../../../../src/slice/LoginPageSlice";
import { useCart } from "../../../../src/providers/cart";
import { getVIP_Status } from "../../../../src/slice/userSlice";
import { useDeviceType } from "../../../../customHooks";
// import { setloginSliderstate } from "../../src/slice/LoginPageSlice";
// import Image from "next/legacy/image";

// COMPONENTS IMPORTS
import PrimaryMemberSection from "./primary-member-section/primaryMemberSection";
import DetailsSection from "./details-section/detailsSection";

// SVG IMPORTS
import FamilyFriendsIcon from "../../../../assets/svg/familyFIcon.svg";
import LogoutIcon from "../../../../assets/svg/logout.svg";
import PrescriptionIcon from "../../../../assets/svg/prescrip.svg";
import LocationIcon from "../../../../assets/svg/location.svg";
import HealthTrackerIcon from "../../../../assets/svg/healthtracker.svg";
import RedCashIcon from "../../../../assets/svg/redcashIcon.svg";
import GiftCardIcon from "../../../../assets/svg/giftCardIcon.svg";
import VIPMemIcon from "../../../../assets/svg/vipMem.svg";
import ReferEarn from "../../../../assets/svg/referEarnIcon.svg";
import HelpSupportIcon from "../../../../assets/svg/helpSupportIcon.svg";
// END SVG IMPORTS

import * as styles from "./mobileProfileDrawer.module.css";

// For Changing the background color of Drawer
// const useStyles = makeStyles({
//   paper: {
//     background: "#E5E5E5"
//   }
// });

const MobileProfileDrawer = ({ openProfileDrawer, setOpenProfileDrawer }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const deviceType = useDeviceType();

  // getting user's VIP status
  const VIP_Status = useSelector(getVIP_Status);

  // Data for My Details Items
  const myDetailsMenuItems = [
    {
      name: "My Family & Friends",
      href: "/dashboard/familyfriends",
      Icon: FamilyFriendsIcon,
    },
    {
      name: "Prescription",
      href: "/uploadprescription",
      Icon: PrescriptionIcon,
    },
    {
      name: "Address book",
      href: "/dashboard/myaddress",
      Icon: LocationIcon,
    },
    {
      name: "Health Trackers",
      href: "/activity",
      Icon: HealthTrackerIcon,
    },
  ];

  // Data for My Benefits Items
  const myBenefitsMenuItems = [
    {
      name: "Redcash",
      href: "/dashboard/myredcash",
      Icon: RedCashIcon,
    },
    {
      name: "Gift Cards",
      href: "/dashboard/subscription",
      Icon: GiftCardIcon,
    },
    {
      name: VIP_Status ? "VIP Membership" : "Become a VIP",
      href: "/subscription",
      Icon: VIPMemIcon,
    },
    {
      name: "Refer & Earn",
      href: "/referral-programme",
      Icon: ReferEarn,
    },
    {
      name: "Help & Support",
      href: "/dashboard/helpandsupport",
      Icon: HelpSupportIcon,
    },
  ];

  const customerData = useSelector(
    (state) => state?.loginPageSlice?.useProfile?.profile
  );

  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const { resetCart } = useCart();

  useEffect(() => {
    if (!customerData) {
      const token = userDetails?.user?.token;
      !customerData && dispatch(getUserProfile({ token: token }));
    }
  }, []);

  const handleProfileDrawerClose = () => {
    setOpenProfileDrawer(false);
    if (deviceType === "mobile") {
      router.back();
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    resetCart();
    setOpenProfileDrawer(false);
    router.push("/");
  };

  // const classes = useStyles();

  return (
    <Drawer
      open={openProfileDrawer}
      onClose={handleProfileDrawerClose}
      anchor="right"
      // classes={{ paper: classes.paper }}
    >
      <div className={styles.mobileMenu} id="mobile-profile-menu">
        <div className={styles.topHeaderToggle}>
          <div
            className={styles.iconContainer}
            onClick={handleProfileDrawerClose}
          >
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c90e7755-8d47-4b92-94fb-63139cad7994.svg"
              width={24}
              height={24}
              alt="Arrow Icon"
            />
          </div>
          <span className={styles.toggleHeadingMoble}>My Profile</span>
        </div>
        <div className={styles.mobileMenu__body}>
          <PrimaryMemberSection
            customerData={customerData}
            setOpenProfileDrawer={setOpenProfileDrawer}
          />
          <DetailsSection
            heading={"My Details"}
            menuItems={myDetailsMenuItems}
            setOpenProfileDrawer={setOpenProfileDrawer}
          />
          <DetailsSection
            heading={"My Benefits"}
            menuItems={myBenefitsMenuItems}
            setOpenProfileDrawer={setOpenProfileDrawer}
          />
          <div className={styles.mobileMenu__logout} onClick={handleLogout}>
            <LogoutIcon />
            <span className={styles.mobileMenu__logoutText}>Logout</span>
          </div>
        </div>
      </div>
    </Drawer>
  );
};

export default MobileProfileDrawer;
