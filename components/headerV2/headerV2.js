import { useEffect, useState, Suspense } from "react"
import dynamic from "next/dynamic"
import MobileHeaderV2 from "./mobileHeader/mobileHeader"
import BottomNavBarMobile from "../bottomNavBarMobile/bottomNavBarMobile"
import DeskTopHeaderShimmer from "../Header/desktopHeaderShimmer"
import { useRouter } from "next/router"
import { RED_SCREEN_SIZES } from "../../shared/variables"

const DesktopHeaderV2 = dynamic(() => import("./desktopHeader/desktopHeader"), { suspense: true, ssr: true })

const HeaderV2 = () => {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    if (window && window.screen.width > RED_SCREEN_SIZES.XS_MAX_WIDTH) {
      setIsMobile(false)
    }
  }, [])

  const router = useRouter();

  const [showBottomNav, setShowBottomNav] = useState(true)
  useEffect(() => {
    if(router.pathname === "/[city]/package/[PackageName]" || router.pathname === "/[city]/tests/[testName]") {
      setShowBottomNav(false)
    } 
  }, []);

  
  return (
    <header style={{ display: "contents" }}>
      {isMobile
        ? <>
          <MobileHeaderV2 />
          {showBottomNav ? <BottomNavBarMobile /> : null}
        </>
        : (
          <Suspense fallback={<DeskTopHeaderShimmer />}>
            <DesktopHeaderV2 />
          </Suspense>
        )
      }
    </header>
  )
}

export default HeaderV2;