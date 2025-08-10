import React, { useEffect } from "react";
import { useRouter } from "next/router";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Typography,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";


import Image from "next/legacy/image";
import {
  clearUserDetails,
  clearUserProfile,
  getUserProfile,
} from "../../../../src/slice/LoginPageSlice";
import { clearFamilyCartData } from "../../../../src/slice/CartPageSlice";
import { clearCartData } from "../../../../src/slice/BookingSlice";
// import { setloginSliderstate } from "../../src/slice/LoginPageSlice";

// SVG IMPORTS
import AddressIcon from "../../../../assets/svg/address-active.svg";
import CardIcon from "../../../../assets/svg/credit-card-active.svg";
import HelpIcon from "../../../../assets/svg/help-active.svg";
import OrdersIcon from "../../../../assets/svg/orders-active.svg";
import PresIcon from "../../../../assets/svg/prescription-profile-menu-active.svg";
import WalletIcon from "../../../../assets/svg/wallet-active.svg";
import FamilyFriendsIcon from "../../../../assets/svg/family-friends-active.svg";
import GiftCardIcon from "../../../../assets/svg/gift-card-active.svg";

import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { setCart } from "../../../../src/slice/localcartSlice"
import { RiLogoutBoxLine } from "react-icons/ri";
// END SVG IMPORTS

import * as mobileProfileStyles from "./MobileProfileDrawer.module.css";

const MobileProfileDrawer = ({ setOpenProfileDrawer }) => {
  const menuItems = [
    {
      name: "Personal Information",
      href: "/dashboard/userprofile",
      Icon: CardIcon,
    },
    {
      name: "My Orders",
      href: "/dashboard/orders",
      Icon: OrdersIcon,
    },
    // {
    //   name: "Historical Trend",
    //   href: "/patient-history",
    //   Icon: BarGraphIcon,
    // },
    {
      name: "My Family & Friends",
      href: "/dashboard/familyfriends",
      Icon: FamilyFriendsIcon,
    },
    {
      name: "My Addresses",
      href: "/dashboard/myaddress",
      Icon: AddressIcon,
    },
    {
      name: "My Prescription",
      href: "/uploadprescription/my-prescriptions",
      Icon: PresIcon,
    },
    {
      name: "My RedCash",
      href: "/dashboard/myredcash",
      Icon: WalletIcon,
    },
    {
      name: "My Gift Card",
      href: "/dashboard/subscription",
      Icon: GiftCardIcon,
    },
    {
      name: "Help & Support",
      href: "/dashboard/helpandsupport",
      Icon: HelpIcon,
    },
  ];

  const router = useRouter();
  const dispatch = useDispatch();
  const customerData = useSelector(
    (state) => state?.loginPageSlice?.useProfile?.profile
  );

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const data = {
        token: user?.token,
      };
      if (user && !customerData) {
        !customerData && dispatch(getUserProfile(data));
      }
    } catch {

    }
    if (window && window.showProfileDrawer === true) {
      setTimeout(() => {
        window.showProfileDrawer = false;
        document.body.style.pointerEvents = "all"
      }, 1000)
    }
  }, []);

  const handleItemClick = (href) => {
    setOpenProfileDrawer(false);
    router.push(`${href}`);
  };

  const handleProfileDrawerClose = () => {
    document
      .getElementById("mobile-profile-menu")
      .classList.add(mobileProfileStyles.slideOutRight);

    setTimeout(() => {
      setOpenProfileDrawer(false);
    }, [250])
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("localCart");

    if(window.Moengage){
      Moengage.destroy_session();
    }

    dispatch(clearUserDetails());
    dispatch(clearUserProfile());
    dispatch(clearFamilyCartData());
    dispatch(clearCartData());
    dispatch(setCart([]))

    setOpenProfileDrawer(false);
    
    router.push("/");
    // window.location.href=process.env.BASE_URL;
  };

  return (
    <>
      <div
        className={`${mobileProfileStyles.slideInRight} ${mobileProfileStyles.mobileMenu}`}
        id="mobile-profile-menu"
      >
        <div className={mobileProfileStyles.topHeaderToggle}>
          <div
            className={mobileProfileStyles.iconContainer}
            onClick={handleProfileDrawerClose}
          >
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c90e7755-8d47-4b92-94fb-63139cad7994.svg"
              width={24}
              height={24}
            />
          </div>
          <span className={mobileProfileStyles.toggleHeadingMoble}>
            My Dashboard
          </span>
        </div>
        <div className={mobileProfileStyles.bottomHeaderToggle}>
          <div className={mobileProfileStyles.profileIconName}>
            {/* <div className={mobileProfileStyles.iconContainer}> */}
            {/* <Image
              src={
                customerData?.image
                  ? customerData?.image
                  : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/9dd91547-c9ff-46ef-96d1-1a4872969353.png"
              }
              alt="Image of User"
              width={50}
              height={40}
              style={{ borderRadius: "50%" }}
            /> */}
            {/* </div> */}
            <Typography
              variant="h4"
              component="h2"
              color="#fff"
              style={{
                fontFamily: "Jost",
                fontWeight: "500",
                textTransform: "capitalize",
              }}
            >
              {customerData?.fullname ?? "Guest"}
            </Typography>
            <p>+91 {customerData?.phonenumber}</p>
          </div>
          <div>
            <List
              style={{
                marginTop: "1rem",
                border: "1px solid #ccc",
                borderRadius: "5px",
                padding: "0",
                marginBottom: "6rem"
              }}
            >
              {menuItems?.map(({ name, href, Icon }, index) => {
                return (
                  <ListItem
                    key={index}
                    style={{
                      borderBottom: "1px solid #ccc",
                      padding: "2rem 1.5rem",
                    }}
                    onClick={() => handleItemClick(href)}
                  >
                    <ListItemButton className={mobileProfileStyles.listButton}>
                      <ListItemIcon
                        style={{ minWidth: "unset", marginRight: "1.5rem" }}
                      >
                        <Icon style={{ fontSize: "3rem", height: "23px", width: "23px" }} />
                      </ListItemIcon>
                      <ListItemText
                        sx={{
                          "& .MuiTypography-root": {
                            fontSize: "2rem",
                            fontFamily: "Jost",
                            color: "#707070",
                          },
                        }}
                      >
                        {name}
                      </ListItemText>
                      <ListItemIcon
                        sx={{
                          alignSelf: "center",
                          display: "flex",
                          justifyContent: "flex-end",
                          minWidth: "unset",
                        }}
                      >
                        <ArrowForwardIosIcon
                          className={mobileProfileStyles.forwardIcon}
                        />
                      </ListItemIcon>
                    </ListItemButton>
                  </ListItem>
                );
              })}

              <ListItem
                style={{ padding: "2rem 1.5rem" }}
                onClick={handleLogout}
              >
                <ListItemButton className={mobileProfileStyles.listButton}>
                  <ListItemIcon
                    style={{ minWidth: "unset", marginRight: "1.5rem" }}
                  >
                    <RiLogoutBoxLine
                      style={{ fontSize: "3rem", color: "#e5184e" }}
                    />
                  </ListItemIcon>
                  <ListItemText
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: "2rem",
                        fontFamily: "Jost",
                        color: "#707070",
                      },
                    }}
                  >
                    Logout
                  </ListItemText>
                  <ListItemIcon
                    sx={{
                      alignSelf: "center",
                      display: "flex",
                      justifyContent: "flex-end",
                      minWidth: "unset",
                    }}
                  >
                    <ArrowForwardIosIcon
                      className={mobileProfileStyles.forwardIcon}
                    />
                  </ListItemIcon>
                </ListItemButton>
              </ListItem>

            </List>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileProfileDrawer;
