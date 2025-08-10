import React from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
// import Link from "next/link";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import * as mobileMenuStyles from "./MobileMenuDrawer.module.css";
// import MobileUploadPrescription from "../MobileUploadPrescription/MobileUploadPrescription";
// import MobileRadiology from "../MobileRadiology/MobileRadiology";
import { BiChevronLeft } from "react-icons/bi";
import Image from "next/legacy/image";
import { Drawer } from "@mui/material";
import { ripple } from "../../../../shared/utils";
import { useDeviceType } from "../../../../customHooks";

const MobileMenuDrawer = ({ setOpenMenuDrawer }) => {
  const deviceType = useDeviceType();
  const router = useRouter();
  const citySelect = useSelector((state) => state.city.citySelect);

  const menuItems = [
    {
      name: "Lab Locations",
      href: "/lab-centre-network",
      ext: false,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c5ef7c54-f739-47c8-a229-b308003d2311.svg",
    },
    // {
    //   name: "Notifications",
    //   href: "/",
    //   ext: false,
    //   img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/0331d4a1-0e59-4d69-aafc-57d55e4d24ed.svg"
    // },
    // {
    //   name: "RedGPT",
    //   href: `/chat-gpt3`,
    //   ext: false,
    //   img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/12c3debb-558c-43c1-b9cd-9457e9a2a461.svg",
    // },
    {
      name: "Help & Support",
      href: `/dashboard/helpandsupport`,
      ext: false,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/418ec45c-d470-48ac-adc8-30d1763f8b61.svg",
    },
    // {
    //   name: "Feedback & Complaints",
    //   href: `/feedback2`,
    //   ext: false,
    //   img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/11864784-c3ac-4763-aceb-4b8bd75dcc46.svg"
    // },
    {
      name: "Health Blog",
      href: "myhealth/",
      ext: true,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/afa8aa76-ed38-4185-8c94-1965c96a7aed.svg",
    },

    {
      name: "FAQs",
      href: "/faq",
      ext: false,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/af81dc64-bec4-48d5-b130-5d0afc3d9ee0.svg",
    },
    {
      name: "About Us",
      href: "/about-us",
      ext: false,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/404584f5-82a5-43ea-b492-4549ed0cdc1e.svg",
    },
    {
      name: "Partnerships",
      href: "/strategic-alliance",
      ext: false,
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/423a928a-718b-4646-8af1-3cf4daf4dbf7.svg",
    },
  ];

  const handleMenuClose = (e) => {
    ripple(e, 350);

    if (deviceType === "mobile") {
      router.back();
    }
    setOpenMenuDrawer(false);
  };

  const handleItemClick = (href, ext) => {
    if (ext === false) {
      router.push(href);
    } else {
      window.location.href = `https://redcliffelabs.com/${href}`;
    }

    if (router.asPath === href) {
      setOpenMenuDrawer(false);
    }
  };

  return (
    <div
      className={`${mobileMenuStyles.mobileMenu}`} //${mobileMenuStyles.slideInLeft}
      id="mobile-menu"
      // style={{ overflow: "hidden" }}
    >
      <div className={mobileMenuStyles.topHeaderToggle}>
        <div
          className={mobileMenuStyles.iconContainer}
          onClick={handleMenuClose}
        >
          <BiChevronLeft className={mobileMenuStyles.menuIcon} />
        </div>
        <span className={mobileMenuStyles.toggleHeadingMoble}>My Menu</span>
      </div>
      <div className={mobileMenuStyles.bottomHeaderToggle}>
        {/* <MobileUploadPrescription /> */}

        <div className={mobileMenuStyles.bottomHeaderToggleUl}>
          <List>
            {menuItems.map(({ name, href, ext, img }, index) => {
              return (
                <ListItem
                  key={index}
                  onClick={() => handleItemClick(href, ext)}
                  className={mobileMenuStyles.listItem}
                  style={{ paddingRight: "0px" }}
                >
                  <ListItemButton className={mobileMenuStyles.listButton}>
                    <Image src={img} width={34} height={34} alt="banner" />
                    <div
                      className={mobileMenuStyles.textIconHorizontalLine}
                      style={
                        index === menuItems.length - 1
                          ? { border: "none" }
                          : {
                              borderBottom: "0.5px solid #D9D9D9",
                              padding: "5px 0px 0px 0px",
                            }
                      }
                    >
                      <ListItemText
                        sx={{
                          "& .MuiTypography-root": {
                            fontSize: "14px",
                            fontFamily: "Poppins",
                            color: "#2B2B2B",
                            // marginLeft: "9px",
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
                          marginRight: "16px",
                        }}
                      >
                        <ArrowForwardIosIcon
                          className={mobileMenuStyles.forwardIcon}
                        />
                      </ListItemIcon>
                    </div>
                  </ListItemButton>
                </ListItem>
              );
            })}

            {/* FAQs */}
            {/* {router.pathname === "/" &&
              <ListItem style={{ paddingLeft: "17px" }} className={mobileMenuStyles.listItem}>
                <ListItemButton className={mobileMenuStyles.listButton}>
                  <ScrollTo
                    to="faq"
                    offset={-50}
                    smooth={true}
                    duration={400}
                    style={{
                      color: "#707070",
                      fontSize: "2.2rem",
                      display: "block",
                      width: "100%",
                    }}
                    onClick={handleMenuClose}
                  >
                    FAQs
                  </ScrollTo>
                  <ListItemIcon
                    style={{ width: "auto" }}
                    sx={{ alignSelf: "center", display: "flex", justifyContent: "flex-end" }}
                  >
                    <ArrowForwardIosIcon className={mobileMenuStyles.forwardIcon} />
                  </ListItemIcon>
                </ListItemButton>
              </ListItem>
            } */}
          </List>
        </div>
      </div>
    </div>
  );
};

const Drawerdesktop = ({ openMenuDrawer, setOpenMenuDrawer }) => {
  const style = {
    "& .MuiDrawer-paper": {
      height: "auto",
      borderRadius: "10 10 0 0",
      maxWidth: "700px",
      display: "flex",
      justifyContent: "center",
      margin: "0 auto",
    },
  };
  return (
    <Drawer
      open={openMenuDrawer}
      onClose={() => setOpenMenuDrawer(false)}
      anchor="left"
      sx={{
        "& .MuiDrawer-paper": {
          background: "#E5E5E5",
          zIndex: 1250,
        },
      }}
      ModalProps={{ keepMounted: true, disablePortal: false }}
    >
      <MobileMenuDrawer setOpenMenuDrawer={setOpenMenuDrawer} />
    </Drawer>
  );
};

// export { Drawerdesktop as default, MobileMenuDrawer };
export default Drawerdesktop;
