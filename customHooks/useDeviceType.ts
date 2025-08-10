import { useEffect, useState } from "react"
import { RED_SCREEN_SIZES } from "../shared/variables"

type DeviceType = "mobile" | "tablet" | "desktop" | "large_desktop"

export const useDeviceType = (): DeviceType => {
  const [deviceType, setDeviceType] = useState<DeviceType>("mobile")

  useEffect(() => {
    let screenWidth = window.screen.width;
    if (screenWidth >= RED_SCREEN_SIZES.MD_MIN_WIDTH && screenWidth <= RED_SCREEN_SIZES.MD_MAX_WIDTH)
      setDeviceType('tablet')
    else if (screenWidth >= RED_SCREEN_SIZES.LG_MIN_WIDTH && screenWidth <= RED_SCREEN_SIZES.LG_MAX_WIDTH)
      setDeviceType('desktop')
    else if (screenWidth >= RED_SCREEN_SIZES.XL_MIN_WIDTH)
      setDeviceType('large_desktop')
  }, [])

  return deviceType;
}