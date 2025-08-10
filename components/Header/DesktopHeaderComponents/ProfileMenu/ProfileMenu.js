import React, { useEffect } from "react";
import { useRouter } from "next/router";
import {
  ListItemIcon,
  Menu,
  MenuItem,
  ListItemText,
  Typography,
} from "@mui/material";

import { useSelector, useDispatch } from "react-redux";


import {
  getUserProfile,
} from "../../../../src/slice/LoginPageSlice";
import { logout } from "../../../../src/slice/loginSlice";
import { useCart } from "../../../../src/providers/cart";

// SVG IMPORTS
import AddressIcon from "../../../../assets/svg/address.svg";
import CardIcon from "../../../../assets/svg/credit-card.svg";
import HelpIcon from "../../../../assets/svg/help.svg";
import OrdersIcon from "../../../../assets/svg/orders.svg";
import PresIcon from "../../../../assets/svg/prescription-profile-menu.svg";
import WalletIcon from "../../../../assets/svg/wallet.svg";
import FamilyFriendsIcon from "../../../../assets/svg/family-friends.svg";
import GiftCardIcon from "../../../../assets/svg/gift-card.svg";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { RiLogoutBoxLine } from "react-icons/ri";
// import { setloginSliderstate } from "../../../../src/slice/LoginPageSlice";
// END SVG IMPORTS

// USER CAN ONLY ACCESS PROFILE MENU WHEN LOGGED IN

const ProfileMenu = ({
  showProfileMenu,
  setShowProfileMenu,
  menuAnchorEl,
  menuFontSize,
}) => {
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
  const {resetCart} = useCart()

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
  }, []);

  const handleItemClick = (href, index) => {
    router.push(`${href}`);
  };

  const handleMenuClose = () => {
    setShowProfileMenu(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    resetCart();

    if(window.Moengage){
      Moengage.destroy_session();
    }

    router.push("/");
  };

  return (
    <Menu
      id="profile-menu"
      anchorEl={menuAnchorEl}
      open={showProfileMenu}
      onClose={handleMenuClose}
      sx={{ fontSize: menuFontSize }}
    >
      <Typography
        variant="h4"
        component="h2"
        color="#0e3f6c"
        style={{
          fontFamily: "Jost",
          padding: "0 12px",
          fontWeight: "500",
        }}
      >
        Hi,&nbsp;{customerData?.fullname ?? "Guest"}
      </Typography>
      {menuItems.map(({ name, href, Icon }, index) => {

        return (
          <MenuItem onClick={() => handleItemClick(href, index)} key={index}>
            <ListItemIcon sx={{ fontSize: "2.7em" }} key={index}>
              <Icon />
            </ListItemIcon>
            <ListItemText
              sx={{
                "& .MuiTypography-root": {
                  fontSize: "1.6em",
                  fontFamily: "Jost",
                  color: "#696969",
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
          </MenuItem>
        );
      })}
      <MenuItem onClick={handleLogout}>
        <ListItemIcon sx={{ fontSize: "2.7em", color: "#a7a7a7" }}>
          <RiLogoutBoxLine />
        </ListItemIcon>
        <ListItemText
          sx={{
            "& .MuiTypography-root": {
              fontSize: "1.6em",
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
      </MenuItem>
    </Menu>
  );
};

ProfileMenu.defaultProps = {
  showProfileMenu: false,
  setShowProfileMenu: () => {},
  anchorEl: null,
  menuFontSize: "1rem",
};

export default ProfileMenu;
