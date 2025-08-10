import React, { useEffect } from "react"
import { useRouter } from "next/router";
import { SEARCH_CAROUSEL_MOBILE } from "../../../../shared/variables";
import SearchIcon from '@mui/icons-material/Search';
import * as styles from "./mobileSearch.module.css"
import { ripple } from "../../../../shared/utils";

const MobileSearch = () => {
  const router = useRouter();

  const searchCarouselItems = router.pathname.includes("/imaging")
    ? ["Tests", "MRI", "XRAY"]
    : ["Tests", "Packages", "Full Body Checkup"];
  // const [lastItemIndex, setLastItemIndex] = useState(1);

  const startSearchCarousel = () => {
    const newId = setInterval(() => {
      let itemContainer = document.getElementById("search-carousel-mobile");
      if (!itemContainer) return;
      itemContainer.classList.add(styles.searchCarouselRotate);
      // let item1 = document.getElementById("search-carousel-mobile-item2");

      // let item2 = document.getElementById("search-carousel-mobile-item2");

      let item1Value = document.getElementById(
        "search-carousel-mobile-item2"
      ).innerHTML;
      let item2Value =
        searchCarouselItems[
        (SEARCH_CAROUSEL_MOBILE.lastItemIdx + 1) % searchCarouselItems.length
        ];
      // setLastItemIndex((lastItemIndex + 1) % searchCarouselItems.length);
      SEARCH_CAROUSEL_MOBILE.lastItemIdx =
        (SEARCH_CAROUSEL_MOBILE.lastItemIdx + 1) % searchCarouselItems.length;
      setTimeout(
        (item1Value, item2Value) => {
          let item1 = document.getElementById("search-carousel-mobile-item1");

          let item2 = document.getElementById("search-carousel-mobile-item2");

          // let item1Value = searchCarouselItems[(currentItemIndex + 1) % searchCarouselItems.length];
          // let item2Value = searchCarouselItems[(currentItemIndex + 2) % searchCarouselItems.length];
          item1 ? (item1.innerHTML = item1Value) : null;
          itemContainer?.classList.remove(styles.searchCarouselRotate);
          item2 ? (item2.innerHTML = item2Value) : null;
          // setCurrentItemIndex((currentItemIndex + 1) % searchCarouselItems.length);
          // searchCarouselLastItem = ((searchCarouselLastItem + 1) % searchCarouselItems.length);
        },
        1000,
        item1Value,
        item2Value
      );
    }, 1200);

    SEARCH_CAROUSEL_MOBILE.id = newId;
  };

  useEffect(() => {
    // document.getElementById("search-carousel").classList.add(styles.searchCarouselRotate);
    if (SEARCH_CAROUSEL_MOBILE.lastItemIdx === undefined) {
      SEARCH_CAROUSEL_MOBILE.lastItemIdx = 1;
    }
    if (SEARCH_CAROUSEL_MOBILE.id) {
      clearInterval(SEARCH_CAROUSEL_MOBILE.id);
      SEARCH_CAROUSEL_MOBILE.id = "";
    }
    startSearchCarousel();
  }, []);

  // useEffect(() => {
  //   router.pathname.includes("/imaging")
  //     ? router.prefetch("/imaging/search")
  //     : router.prefetch("/search");
  // }, [])

  const handleSearchClick = (e) => {
    ripple(e, 250)
    router.pathname.includes("/imaging")
      ? router.push("/imaging/search")
      : router.push("/search");
  }

  return (
    <>
      <div
        className={styles.searchContainerMobile}
        onClick={handleSearchClick}
        id='mobile-header-search-bar'
      >
        <SearchIcon id="mobile-header-search-icon" className={styles.searchIcon} />
        <span className={styles.searchTxt}>Search</span>
        <div className={styles.searchCarouselContainer} >
          <div
            id="search-carousel-mobile"
            className={`${styles.searchCarousel}`}
          >
            <span id="search-carousel-mobile-item1" className={styles.searchCarouselTxt}>Tests</span>
            <span id="search-carousel-mobile-item2" className={styles.searchCarouselTxt}>Packages</span>
          </div>
        </div>
      </div>
    </>
  )
}

export default MobileSearch;