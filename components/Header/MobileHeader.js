import React, { useState, useEffect } from "react"
import MenuIcon from '@mui/icons-material/Menu';
import Link from "next/link";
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
    {
      name: "About",
      href: "/about-us",
      ext: false,
    },
    {
      name: "Health Packages",
      href: `/${citySelect.toLowerCase() || "delhi"}/package/`,
      ext: false,
    },
    {
      name: "Radiology",
      href: "/imaging",
      ext: true,
    },
    // {
    //   name: "redO",
    //   href: "/hh",
    //   ext: false,
    // },
    {
      name: "Our Labs & Network",
      href: "/lab-centre-network",
      ext: true,
    },
    {
      name: "My Health",
      href: "https://redcliffelabs.com/myhealth/",
      ext: true,
    },
    {
      name: "Partnerships",
      href: `/strategic-alliance`,
      ext: false,
    },
    // {
    //   name: "Subscription Plan",
    //   href: "/subscription",
    //   ext: false,
    // },
    {
      name: "Gift Card",
      href: "/gift-card",
      ext: false,
    },
    {
      name: "Contact Us",
      href: "/contact-us",
      ext: true,
    },
    {
      name: "Media",
      href: "/media",
      ext: false,
    },
    {
      name: "FAQs",
      href: "/faq",
      ext: false,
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
    })
  }, [])

  return (
    <>
      <div className={mobileHeaderStyles.mobileheader}>
        <div className={mobileHeaderStyles.topheader}>
          <div className={mobileHeaderStyles.leftSideHeader}>
            <div onClick={() => setOpenMenuDrawer(true)}>
              <MenuIcon className={mobileHeaderStyles.menuIcon} />
            </div>
            <Link href="/">
              <a className={mobileHeaderStyles.logoAnchor}>

            {/* <a href="/" className={mobileHeaderStyles.logoAnchor}> */}
              <Image
                // className={mobileHeaderStyles.logo}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/762d53ff-c9ea-45e1-ab34-2b75f0bb0754.webp"
                alt="logo"
                width={93}
                height={36}
              />
            {/* </a> */}

            </a>
            </Link>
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
