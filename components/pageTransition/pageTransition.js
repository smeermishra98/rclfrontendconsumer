import { useState, useEffect } from "react";
import { useRouter } from "next/router";
// import DotsLoader from "../dotsLoader/dotsLoader";
import ShimmerPageLoader from "../shimmerPageLoader/shimmerPageLoader";
import SearchMobileTransition from "../searchMobileTransition/searchMobileTransition";
import { RED_SCREEN_SIZES, ROUTE_CHANGE_ANIMATION } from "../../shared/variables"
import styles from "./pageTransition.module.css"
import { useDeviceType } from "../../customHooks";

const PageTransition = ({ children }) => {
  const router = useRouter();
  const deviceType = useDeviceType()
  // const [showDotsLoader, setShowDotsLoader] = useState(false);
  const [showShimmerPageLoader, setShowShimmerPageLoader] = useState(false);
  const [showMobileSearchTransition, setShowMobileSearchTransition] = useState(false);
  // const [prevLength, setPrevLength] = useState(0);

  const isMobileNavTabClicked = (url) => {
    if (url === '/'
      || url === '/checkout'
      || url === '/activity'
      || url.includes('nav-menu')
    )
      return true;
    return false;
  }

  const animStart = (url, { shallow }) => {


    if (ROUTE_CHANGE_ANIMATION.type === 'back') {

      let mobileBottomNavBar = document.getElementById('mobile-bottom-nav-bar')
      if (mobileBottomNavBar) {
        mobileBottomNavBar.style.setProperty('--back-animation-delay', ROUTE_CHANGE_ANIMATION.delay + 'ms');
        mobileBottomNavBar.classList.add(styles.fadeOut);
      }

      let alertSnackbar = document.getElementById('red-alert-snackbar');
      if (alertSnackbar) {
        alertSnackbar.style.display = 'none'
      }

      document.getElementById('red-page-wrapper').style.setProperty('--back-animation-delay', ROUTE_CHANGE_ANIMATION.delay + 'ms')
      document.getElementById('red-page-wrapper').style.setProperty('--back-animation-duration', ROUTE_CHANGE_ANIMATION.duration + 'ms')
      document.getElementById('red-page-wrapper').classList.add(styles.fadeOutRight)

      ROUTE_CHANGE_ANIMATION.timeoutId = setTimeout(() => {
        document.getElementById('red-page-wrapper').style.display = 'none';
        ROUTE_CHANGE_ANIMATION.timeoutId && setShowShimmerPageLoader(true);
        ROUTE_CHANGE_ANIMATION.timeoutId = ''
      }, ROUTE_CHANGE_ANIMATION.delay + ROUTE_CHANGE_ANIMATION.duration)
    } else {
      if (url === '/search')
        setShowMobileSearchTransition(true);
      else
        ROUTE_CHANGE_ANIMATION.timeoutId = setTimeout(() => {
          document.getElementById('red-page-wrapper').style.display = 'none';
          ROUTE_CHANGE_ANIMATION.timeoutId && setShowShimmerPageLoader(true);
          ROUTE_CHANGE_ANIMATION.timeoutId = ''
        }, ROUTE_CHANGE_ANIMATION.delay);
    }

    setTimeout(() => {
      setShowMobileSearchTransition(false);
      let mobileBottomNavBar = document.getElementById('mobile-bottom-nav-bar')
      if (mobileBottomNavBar)
        mobileBottomNavBar.classList.remove(styles.fadeOut);

      let alertSnackbar = document.getElementById('red-alert-snackbar');
      if (alertSnackbar) {
        alertSnackbar.style.display = 'block'
      }

      document.getElementById('red-page-wrapper').style.display = 'block';
      document.getElementById('red-page-wrapper').classList.remove(styles.fadeOutRight);

      setShowShimmerPageLoader(false);

      if (ROUTE_CHANGE_ANIMATION.timeoutId) {
        clearTimeout(ROUTE_CHANGE_ANIMATION.timeoutId);
        ROUTE_CHANGE_ANIMATION.timeoutId = ''
      }
    }, [5000])

    // if (isMobileNavTabClicked(url)) {
    //   setShowShimmerPageLoader(true);
    // } else {
    //   document.getElementById('red-page-wrapper').style.willChange = 'transform';
    //   setShowDotsLoader(true);
    // }
  }

  const animEnd = (url, { shallow }) => {


    if (showMobileSearchTransition) {
      setShowMobileSearchTransition(false);

      clearTimeout(ROUTE_CHANGE_ANIMATION.timeoutId)
      setShowShimmerPageLoader(false);
    }
    else {
      let mobileBottomNavBar = document.getElementById('mobile-bottom-nav-bar')
      if (mobileBottomNavBar)
        mobileBottomNavBar.classList.remove(styles.fadeOut);

      let alertSnackbar = document.getElementById('red-alert-snackbar');
      if (alertSnackbar) {
        alertSnackbar.style.display = 'block'
      }

      document.getElementById('red-page-wrapper').style.display = 'block';
      document.getElementById('red-page-wrapper').classList.remove(styles.fadeOutRight);

      setShowShimmerPageLoader(false);

      // ------------RESET TO DEFAULT VALUES---------------
      ROUTE_CHANGE_ANIMATION.type = '';
      ROUTE_CHANGE_ANIMATION.delay = 150;
      ROUTE_CHANGE_ANIMATION.duration = 250;
      if (ROUTE_CHANGE_ANIMATION.timeoutId) {
        clearTimeout(ROUTE_CHANGE_ANIMATION.timeoutId);
        ROUTE_CHANGE_ANIMATION.timeoutId = ''
      }
      // --------END RESET TO DEFAULT VALUES---------------
    }

    // if (showShimmerPageLoader) {
    //   setShowShimmerPageLoader(false);
    // } else {
    //   setShowDotsLoader(false);

    //   let mobileBottomNavBar = document.getElementById('mobile-bottom-nav-bar')
    //   if (mobileBottomNavBar)
    //     mobileBottomNavBar.style.display = 'none';

    //   if (window.history.length >= prevLength) {
    //     document.getElementById('red-page-wrapper').classList.add(styles.slideInRight)
    //   } else {
    //     document.getElementById('red-page-wrapper').classList.add(styles.slideInLeft)
    //   }

    //   setTimeout(() => {
    //     document.getElementById('red-page-wrapper').className = '';

    //     document.getElementById('red-page-wrapper').style.removeProperty('will-change')

    //     let mobileBottomNavBar = document.getElementById('mobile-bottom-nav-bar')
    //     if (mobileBottomNavBar)
    //       mobileBottomNavBar.style.display = 'flex';
    //   }, 250)

    //   setPrevLength(window.history.length);
    // }


  }

  useEffect(() => {
    // setPrevLength(window.history.length);
    if (window && window.screen.width <= RED_SCREEN_SIZES.XS_MAX_WIDTH) {
      router.events.on('routeChangeStart', animStart);
      router.events.on('routeChangeComplete', animEnd);
      router.events.on('routeChangeError', animEnd);
    }

    return () => {
      if (window && window.screen.width <= RED_SCREEN_SIZES.XS_MAX_WIDTH) {
        router.events.off('routeChangeStart', animStart);
        router.events.off('routeChangeComplete', animEnd);
        router.events.off('routeChangeError', animEnd);
      }
    }
  }, [router])

  return (
    <>
      {/* {showDotsLoader && <DotsLoader />} */}
      {showShimmerPageLoader && <ShimmerPageLoader />}
      {showMobileSearchTransition && <SearchMobileTransition />}
      <div id="red-page-wrapper">
        {children}
      </div>
    </>
  )
}

export default PageTransition;