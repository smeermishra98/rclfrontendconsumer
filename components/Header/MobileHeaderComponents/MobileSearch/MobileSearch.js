import React, { useEffect } from "react"
import { useRouter } from "next/router";
// import SearchAccordion from "../../../SearchAccordion/SearchAccordion";
import { SEARCH_CAROUSEL_MOBILE } from "../../../../shared/variables";
// import SearchIcon from "../../../../assets/svg/search-grey.svg"
import SearchIcon from '@mui/icons-material/Search';
import * as mobileSearchStyles from "./MobileSearch.module.css"

const MobileSearch = () => {
  const router = useRouter();
  // const [showSearchAccordion, setShowSearchAccordion] = useState(false);

  const searchCarouselItems = router.pathname.includes("/imaging")
    ? ["Tests", "MRI", "XRAY"]
    : ["Tests", "Packages", "Full Body Checkup"];
  // const [lastItemIndex, setLastItemIndex] = useState(1);
  // const [showSearchAccordion, setShowSearchAccordion] = useState(false);

  const startSearchCarousel = () => {
    const newId = setInterval(() => {
      let itemContainer = document.getElementById("search-carousel-mobile");
      if (!itemContainer) return;
      itemContainer.classList.add(mobileSearchStyles.searchCarouselRotate);
      // let item1 = document.getElementById("search-carousel-item1");

      // let item2 = document.getElementById("search-carousel-item2");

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
          itemContainer?.classList.remove(mobileSearchStyles.searchCarouselRotate);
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
    // document.getElementById("search-carousel").classList.add(mobileSearchStyles.searchCarouselRotate);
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
  //   if (showSearchAccordion === false && searchCarouselId === "") {
  //     startSearchCarousel();
  //   }
  //   if (showSearchAccordion === true) {

  //     clearInterval(searchCarouselId);
  //     searchCarouselId = "";
  //   }
  // }, [showSearchAccordion, searchCarouselId])

  useEffect(() => {
    router.pathname.includes("/imaging")
      ? router.prefetch("/imaging/search")
      : router.prefetch("/search");
  }, [])

  const handleSearchClick = () => {
    // !showSearchAccordion && setShowSearchAccordion(true)
    router.pathname.includes("/imaging")
      ? router.push("/imaging/search")
      : router.push("/search");
  }

  return (
    <>
      <div
        className={mobileSearchStyles.searchContainerMobile}
        onClick={handleSearchClick}
      >
        <SearchIcon className={mobileSearchStyles.searchIcon} />
        <span className={mobileSearchStyles.searchTxt}>Search</span>
        <div className={mobileSearchStyles.searchCarouselContainer} >
          <div
            id="search-carousel-mobile"
            className={`${mobileSearchStyles.searchCarousel}`}
          >
            <span id="search-carousel-mobile-item1" className={mobileSearchStyles.searchCarouselTxt}>Tests</span>
            <span id="search-carousel-mobile-item2" className={mobileSearchStyles.searchCarouselTxt}>Packages</span>
          </div>
        </div>
      </div>
      {/* {showSearchAccordion
        ? <SearchAccordion setShowSearchAccordion={setShowSearchAccordion} />
        : null
      } */}
    </>
  )
}

export default MobileSearch;