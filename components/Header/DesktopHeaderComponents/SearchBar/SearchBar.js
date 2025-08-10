import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useRouter } from "next/router";
// import SearchAccordion from "../../../SearchAccordion/SearchAccordion";
// import ImagingSearchAccordion from "../../../Imaging/ImagingSearchAccordion/ImagingSearchAccordion"
import * as searchBarStyles from "./SearchBar.module.css";
import { useDispatch, useSelector } from "react-redux";
// import { getAllPackageList } from "../../headerSlice";
import { getSearchPackages } from "../../../../src/slice/packageSlice";
import { MdOutlineWatchLater } from "react-icons/md";
import { TbArrowUpRight } from "react-icons/tb";
import CircularProgress from "@mui/material/CircularProgress";

let searchCarouselLastItem = undefined;
let searchCarouselId = "";

const SearchBar = () => {
  const router = useRouter();
  const searchCarouselItems = router.pathname.includes("/imaging")
    ? ["Tests", "MRI", "XRAY"]
    : ["Tests", "Packages", "Full Body Checkup"];
  // const [lastItemIndex, setLastItemIndex] = useState(1);
  // const [showSearchAccordion, setShowSearchAccordion] = useState(false);

  const startSearchCarousel = () => {
    const newId = setInterval(() => {
      let itemContainer = document.getElementById("search-carousel");
      if (!itemContainer) return;
      itemContainer.classList.add(searchBarStyles.searchCarouselRotate);
      // let item1 = document.getElementById("search-carousel-item1");

      // let item2 = document.getElementById("search-carousel-item2");

      let item1Value = document.getElementById(
        "search-carousel-item2"
      ).innerHTML;
      let item2Value =
        searchCarouselItems[
        (searchCarouselLastItem + 1) % searchCarouselItems.length
        ];
      // setLastItemIndex((lastItemIndex + 1) % searchCarouselItems.length);
      searchCarouselLastItem =
        (searchCarouselLastItem + 1) % searchCarouselItems.length;
      setTimeout(
        (item1Value, item2Value) => {
          let item1 = document.getElementById("search-carousel-item1");

          let item2 = document.getElementById("search-carousel-item2");

          // let item1Value = searchCarouselItems[(currentItemIndex + 1) % searchCarouselItems.length];
          // let item2Value = searchCarouselItems[(currentItemIndex + 2) % searchCarouselItems.length];
          item1 ? (item1.innerHTML = item1Value) : null;
          itemContainer?.classList.remove(searchBarStyles.searchCarouselRotate);
          item2 ? (item2.innerHTML = item2Value) : null;
          // setCurrentItemIndex((currentItemIndex + 1) % searchCarouselItems.length);
          // searchCarouselLastItem = ((searchCarouselLastItem + 1) % searchCarouselItems.length);
        },
        1200,
        item1Value,
        item2Value
      );
    }, 1700);

    searchCarouselId = newId;
  };

  useEffect(() => {
    // document.getElementById("search-carousel").classList.add(searchBarStyles.searchCarouselRotate);
    if (searchCarouselLastItem === undefined) {
      searchCarouselLastItem = 1;
    }
    if (searchCarouselId) {
      clearInterval(searchCarouselId);
      searchCarouselId = "";
    }
    if (!searchCarouselId && !router.pathname.includes("/search")) {
      startSearchCarousel();
    }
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
  }, []);

  const handleSearchClick = () => {
    // !showSearchAccordion && setShowSearchAccordion(true);
    router.pathname.includes("/imaging")
      ? router.push("/imaging/search")
      : router.push("/search");
  };

  const dispatch = useDispatch();

  const [searchText, setSearchText] = useState("");
  const [showSearchList, setShowSearchList] = useState(false);
  const [recentLocal, setRecentLocal] = useState([]);
  // const [searchValueTimeoutId, setSearchValueTimeoutId] = useState("");

  const { searchPackages, searchPackagesLoading } = useSelector(
    (state) => state.packageSlice
  );
  const city = useSelector((state) => state.city.citySelect);

  useEffect(() => {
    !searchText && setSearchText(router.query.keyword);
  }, [router]);

  useEffect(() => {
    const id = setTimeout(
      (searchText, city) => {
        if (router.pathname.includes("/search") && searchText === "") {
          router.push({
            pathname: "/search",
            query: { keyword: searchText, page: 1 },
          });
        } else {
          dispatch(getSearchPackages({ search: searchText, city: city }));
        }
      },
      1000,
      searchText,
      city
    );
    // setSearchValueTimeoutId(id);

    return () => {
      clearTimeout(id);
      // setSearchValueTimeoutId("");
    };
  }, [searchText, city]);

  const packRedirect = (item) => {
    let recentlyViewed = [];
    recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) ?? [];
    const alreadySearched = recentlyViewed.find((pack) => pack.id === item.id);
    if (!alreadySearched) {
      recentlyViewed.push(item);
    }
    localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
    let packTest = item.package_or_test == "test" ? "tests" : "package";
    // searchValueTimeoutId && clearInterval(searchValueTimeoutId);
    router.push(`/${city.toLowerCase()}/${packTest}/${item.slug}`);
    setSearchText("");
    setShowSearchList(false);
    setRecentLocal(recentlyViewed.reverse());
  };

  useEffect(() => {
    let localArr = JSON.parse(localStorage.getItem("recentlyViewed"));
    localArr && setRecentLocal(localArr.reverse());
  }, []);

  const handleEnter = (e) => {
    if (e.keyCode === 13) {
      // searchValueTimeoutId && clearInterval(searchValueTimeoutId);
      // setShowSearchList(false);
      router.push({
        pathname: "/search",
        query: { keyword: searchText, page: 1 },
      });
    }
  };

  const handleRemove = (id) => {
    let recentArr = JSON.parse(localStorage.getItem("recentlyViewed")) ?? [];
    recentArr.splice(
      recentArr.findIndex((x) => x.id === id),
      1
    );
    localStorage.setItem("recentlyViewed", JSON.stringify(recentArr));
    setRecentLocal(recentArr.reverse());
  };

  return (
    <>
      <div className={`${searchBarStyles.searchInput} cur_pointer`}>
        <FaSearch className={searchBarStyles.searchIcon} />

        <input
          type="text"
          id='top_search_desktop_view'
          name='top_search_desktop_view'
          // className={searchBarStyles.searchButtonNew}
          placeholder="Search Tests"
          value={searchText}
          onChange={(e) => {
            if (e?.target?.value?.length >= 3) {
              gtag('event', 'search', {
                keyword: e?.target?.value,
                category: "web"
              });
              // Moengage Event
              window?.Moengage?.track_event("rcl_search", {
                keyword: e?.target?.value,
              });
            }
            setSearchText(e.target.value)
          }}
          autoComplete="off"
          onFocus={() => {
            if (router.pathname.includes("/search")) setShowSearchList(false);
            else setShowSearchList(true);
          }}
          onBlur={() => {
            // packRedirect()
            setTimeout(() => {
              setShowSearchList(false);
            }, 300);
          }}
          onKeyDown={handleEnter}
        />

        {/* <div className={`${searchBarStyles.searchContainer} cur_pointer`} onClick={handleSearchClick}>
          <span>Search</span>
          <div className={`${searchBarStyles.searchCarouselContainer} cur_pointer`}>
            <div
              id="search-carousel"
              className={`${searchBarStyles.searchCarousel}`}
            >
              <span id="search-carousel-item1">Tests</span>
              <span id="search-carousel-item2">Packages</span>
            </div>
          </div>
        </div> */}
      </div>
      {showSearchList ? (
        searchText ? (
          <div
            className={searchBarStyles.autoComeDiv}
          // style={searchPackages && searchPackages?.results?.length ? { display: "block" } : { display: "none" }}
          >
            {searchPackagesLoading ? (
              <div className={searchBarStyles.loaderDiv}>
                {" "}
                <CircularProgress />{" "}
              </div>
            ) : (
              searchPackages?.results?.length > 0 ?
                searchPackages.results.slice(0, 5).map((item) => {
                  return (
                    <div
                      className={searchBarStyles.searchListDiv}
                      onClick={() => packRedirect(item)}
                      key={item.id}
                    >
                      <div className={searchBarStyles.nameDiv}>
                        {/* <MdOutlineWatchLater /> */}
                        <p>{item.name}</p>
                      </div>
                      <div className={searchBarStyles.upRightIcon}>
                        <TbArrowUpRight />
                      </div>
                    </div>
                  );
                }) : null
            )}
          </div>
        ) : (
          recentLocal?.length ? (
            <div className={searchBarStyles.autoComeDivLocal}>
              {recentLocal.slice(0, 5).map((item) => {
                return (
                  <div className={searchBarStyles.searchListDiv} key={item.id}>
                    <div
                      className={searchBarStyles.nameDiv}
                      onClick={() => {
                        // router.push(`/${city.toLowerCase()}/${item.package_or_test === "test" ? "tests" : "package"}/${item.slug}`)
                        router.push({
                          pathname: `/[city]/${item.package_or_test === "test" ? "tests/[testName]" : "package/[PackageName]"}`,
                          query: { city: city.toLowerCase(), [item.package_or_test === "test" ? "testName" : "PackageName"]: item.slug }
                        })
                      }}
                    >
                      <MdOutlineWatchLater />
                      <p>{item.name}</p>
                    </div>
                    <div className={searchBarStyles.upRightIcon}>
                      <span
                        className={searchBarStyles.removeBtn}
                        onClick={() => handleRemove(item.id)}
                      >
                        Remove
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null
        )
      ) : null}

      {/* {showSearchAccordion
        ? router.pathname.includes("/imaging/")
          ? <ImagingSearchAccordion setShowSearchAccordion={setShowSearchAccordion} />
          : <SearchAccordion setShowSearchAccordion={setShowSearchAccordion} />
        : null
      } */}
    </>
  );
};

export default SearchBar;
