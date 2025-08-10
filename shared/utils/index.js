import { useEffect, useState } from "react";
import { RED_SCREEN_SIZES } from "../variables";

export { capitalizeString } from "./capitalizeString.js"
export { getDrawerAnchor, getDrawerBorderRadius, getDrawerHeight } from "./drawer"
export { getBookedCount } from "./getBookedCount"
export { getFilteredCities } from "./getFilteredCities"
export { getFormattedDate } from "./getFormattedDate"
export { getHomePageComponentsNames, getHomePageDefaultLayout, getHomePageLayout } from "./getHomePageLayout"
export { getMembershipBookedCount } from "./getMembershipBookedCount";
export { getRelation } from "./getRelation"
export { isLpPage } from "./isLpPage"
export { outsideClickHandler } from "./outsideClickHandler"
export { resetBodyOverflow } from "./resetBodyOverflow"
export { ripple } from "./ripple"
export { scrollToTop } from "./scrollToTop"
export { stringToURL } from "./stringToURL"
export { showPackagePrice } from "./showPackagePrice"

export const isMobile = () => {
  if (typeof window === 'undefined' || window.screen.width <= RED_SCREEN_SIZES.SM_MAX_WIDTH)
    return true
  return false
}

export const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(true)

  useEffect(() => {
    if (window.screen.width >= RED_SCREEN_SIZES.SM_MAX_WIDTH)
      setIsMobile(false);
  }, [])

  return isMobile;
}

// min-width for drawer
export const getDrawerWidth = () => window?.screen?.width > RED_SCREEN_SIZES.SM_MAX_WIDTH ? "450px" : "";
export { getURLObj } from "./getURLObj"
export { getBookingItems } from "./getBookingItems"