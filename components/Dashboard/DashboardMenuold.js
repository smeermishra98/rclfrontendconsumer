import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ListItemIcon,
  List,
  ListItemText,
  ListItem,
  Typography,
  Divider,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import * as dashboardMenuStyles from "./DashboardMenu.module.css";

// SVG IMPORTS
import AddressIcon from "../../assets/svg/address.svg";
import AddressIconActive from "../../assets/svg/address-active.svg";
import CardIcon from "../../assets/svg/credit-card.svg";
import CardIconActive from "../../assets/svg/credit-card-active.svg";
import HelpIcon from "../../assets/svg/help.svg";
import HelpIconActive from "../../assets/svg/help-active.svg";
import OrdersIcon from "../../assets/svg/orders.svg";
import OrdersIconActive from "../../assets/svg/orders-active.svg";
import PresIcon from "../../assets/svg/prescription-profile-menu.svg";
import PresIconActive from "../../assets/svg/prescription-profile-menu-active.svg";
import WalletIcon from "../../assets/svg/wallet.svg";
import WalletIconActive from "../../assets/svg/wallet-active.svg";
import FamilyFriendsIcon from "../../assets/svg/family-friends.svg";
import FamilyFriendsIconActive from "../../assets/svg/family-friends-active.svg";
import GiftCardIcon from "../../assets/svg/gift-card.svg";
import GiftCardIconActive from "../../assets/svg/gift-card-active.svg";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { RiLogoutBoxLine } from "react-icons/ri";
// END SVG IMPORTS

import { useRouter } from "next/router";
import {
  setUserDetails,
  getUserProfile,
} from "../../src/slice/LoginPageSlice";
import { logout } from "../../src/slice/loginSlice";
import { useCart } from "../../src/providers/cart";

const DashboardMenu = () => {
  const menuItems = [
    {
      name: "Personal Information",
      href: "/dashboard/userprofile",
      Icon: CardIcon,
      IconActive: CardIconActive,
    },
    {
      name: "My Orders",
      href: "/dashboard/orders",
      Icon: OrdersIcon,
      IconActive: OrdersIconActive,
    },
    // {
    //   name: "Historical Trend",
    //   href: "/patient-history",
    //   Icon: BarGraphIcon,
    //   IconActive: BarGraphIcon,
    // },
    {
      name: "My Family & Friends",
      href: "/dashboard/familyfriends",
      Icon: FamilyFriendsIcon,
      IconActive: FamilyFriendsIconActive,
    },
    {
      name: "My Addresses",
      href: "/dashboard/myaddress",
      Icon: AddressIcon,
      IconActive: AddressIconActive,
    },
    {
      name: "My Prescription",
      href: "/uploadprescription/my-prescriptions",
      Icon: PresIcon,
      IconActive: PresIconActive,
    },
    {
      name: "My RedCash",
      href: "/dashboard/myredcash",
      Icon: WalletIcon,
      IconActive: WalletIconActive,
    },
    {
      name: "My Gift Card",
      href: "/dashboard/subscription",
      Icon: GiftCardIcon,
      IconActive: GiftCardIconActive,
    },
    {
      name: "Help & Support",
      href: "/dashboard/helpandsupport",
      Icon: HelpIcon,
      IconActive: HelpIconActive,
    },
  ];
  const router = useRouter();
  const dispatch = useDispatch();
  // const [login, setLogin] = useState(false);
  const { resetCart } = useCart()
  const [activeMenuItem, setActiveMenuItem] = useState(NaN);
  const customerData = useSelector(
    (state) => state?.loginPageSlice?.useProfile?.profile
  );
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);

  useEffect(() => {
    let pathname = router.pathname;

    // FOR DEVELOPMENT
    for (let i = 0; i < menuItems.length; i++) {
      if (`${menuItems[i].href}` === pathname) {
        setActiveMenuItem(i);
        break;
      }
    }
    const user = JSON.parse(localStorage.getItem("user"));
    const data = {
      token: user?.token,
    };
    if (user?.token) {
      userDetails?.user ?? dispatch(setUserDetails(user));
      customerData ?? dispatch(getUserProfile(data));
    } else {
      // window.location.href = process.env.BASE_URL;
    }
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    resetCart();

    if (window.Moengage) {
      Moengage.destroy_session();
    }

    // dispatch(setDocToggle(""));

    router.push("/");
  };

  return (
    <div className={dashboardMenuStyles.menuContainer}>
      <Typography
        variant="h4"
        component="h2"
        className={dashboardMenuStyles.menuName}
      >
        Hi,&nbsp;{customerData?.fullname ?? "Guest"}
      </Typography>
      <List
        id="dashboard-menu"
        sx={{
          border: "none",
          paddingBottom: 0,
        }}
      >
        {menuItems.map(({ name, href, Icon, IconActive }, index) => {

          return (
            <Link key={index} href={`${href}`} legacyBehavior>
              <a>
                <ListItem className={dashboardMenuStyles.menuItem}>
                  <ListItemIcon sx={{ fontSize: "2.7rem" }}>
                    {activeMenuItem === index ? (
                      <IconActive
                        sx={{
                          fontSize: "2.7rem",
                        }}
                      />
                    ) : (
                      <Icon />
                    )}
                  </ListItemIcon>
                  <ListItemText
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: "1.8rem",
                        fontFamily: "Jost",
                        color: activeMenuItem === index ? "#0e3f6c" : "#696969",
                        fontWeight: activeMenuItem === index ? "600" : "400",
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
                    }}
                  >
                    <ArrowForwardIosIcon />
                  </ListItemIcon>
                </ListItem>
                <Divider />
              </a>
            </Link>
          );
        })}
        <ListItem
          onClick={handleLogout}
          sx={{ cursor: "pointer" }}
          className={dashboardMenuStyles.menuItem}
        >
          <ListItemIcon sx={{ fontSize: "2.7rem", color: "#a7a7a7" }}>
            <RiLogoutBoxLine />
          </ListItemIcon>
          <ListItemText
            sx={{
              "& .MuiTypography-root": {
                fontSize: "1.8rem",
                fontFamily: "Jost",
                color: "#696969",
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
            }}
          >
            <ArrowForwardIosIcon />
          </ListItemIcon>
        </ListItem>
      </List>
    </div>
  );
};

export default DashboardMenu;
