import React, { useState, useEffect } from "react"
import MenuIcon from '@mui/icons-material/Menu';
import { useRouter } from "next/router";
import Image from "next/legacy/image";
import { useSelector } from "react-redux";
import { MobileCart, MobileMenuDrawer, MobileProfile, MobileSearch, MobileCitySelect } from "./MobileHeaderComponents";
import * as mobileHeaderStyles from "./MobileHeader.module.css"

const Mobileheader = () => {
  const router = useRouter();
  const [openMenuDrawer, setOpenMenuDrawer] = useState(false);
  const citySelect = useSelector((state) => state.city.citySelect);

  const menuItems = [
    // {
    //   name: "About",
    //   href: "/about-us",
    //   ext: true,
    // },
    {
      name: "Imaging Tests",
      href: `/imaging/health-checkup-packages${citySelect ? "-" + citySelect.toLowerCase() : ""}`,
      ext: true,
    },
    {
      name: "Pathology",
      href: "/",
      ext: false,
    },
    // {
    //   name: "redO",
    //   href: "/hh",
    //   ext: false,
    // },
    // {
    //   name: "Our Labs & Network",
    //   href: "/lab-centre-network",
    //   ext: true,
    // },
    // {
    //   name: "Blogs",
    //   href: "/blog",
    //   ext: true,
    // },
    // {
    //   name: "Gift Card",
    //   href: "/gift-card",
    //   ext: true,
    // },
    {
      name: "Contact Us",
      href: "/imaging/contact",
      ext: true,
    },
    // {
    //   name: "Offers",
    //   href: "/offers",
    //   ext: false,
    // },
  ]

  useEffect(() => {
    menuItems.forEach((item) => {
      if (item.ext === false) {
        router.prefetch(item.href);
      }
    }, [])
  }, [])

  return (
    <>
      <div className={mobileHeaderStyles.mobileheader}>
        <div className={mobileHeaderStyles.topheader}>
          <div className={mobileHeaderStyles.leftSideHeader}>
            <div className={mobileHeaderStyles.iconContainer} onClick={() => setOpenMenuDrawer(true)}>
              <MenuIcon className={mobileHeaderStyles.menuIcon} />
            </div>
            {/* <Link href="\imaging"> */}
            <a href={process.env.BASE_URL + "/imaging"} className={mobileHeaderStyles.logoAnchor}>
              <Image
                // className={mobileHeaderStyles.logo}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e297bdda-8a10-4cf2-b567-c0d2d911e32c.webp"
                alt="logo"
                width={93}
                height={36}
              />
            </a>
            {/* </Link> */}
          </div>
          <div className={mobileHeaderStyles.rightSideHeader}>
            {/* CART */}
            <MobileCart />

            {/* PROFILE */}
            <MobileProfile />
          </div>
        </div>
        <div className={mobileHeaderStyles.bottomHeader}>
          <MobileSearch />
          <MobileCitySelect />
        </div>
      </div>
      {openMenuDrawer ? <MobileMenuDrawer setOpenMobileMenuDrawer={setOpenMenuDrawer} /> : null}
    </>
  );
}

export default Mobileheader;
