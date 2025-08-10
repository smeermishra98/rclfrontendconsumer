import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { getSearchPackages } from "../../../../src/slice/packageSlice";
import { MdOutlineWatchLater } from "react-icons/md";
import { TbArrowUpRight } from "react-icons/tb";
import CircularProgress from "@mui/material/CircularProgress";

import styles from "./desktopSearch.module.css";

let searchCarouselLastItem = undefined;
let searchCarouselId = "";
let searchValueTimeoutId = "";

const DesktopSearch = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const searchCarouselItems = router.pathname.includes("/imaging")
    ? ["Tests", "MRI", "XRAY"]
    : ["Tests", "Packages", "Full Body Checkup"];
  // const [lastItemIndex, setLastItemIndex] = useState(1);

  const [searchText, setSearchText] = useState("");
  const [showSearchList, setShowSearchList] = useState(false);
  const [recentlyViewedArr, setRecentlyViewedArr] = useState([]);
  const [currentCate, setCurrentCate] = useState("");

  const searchPackages = useSelector((state) => state.packageSlice.searchPackages)
  const searchPackagesLoading = useSelector(state => state.packageSlice.searchPackagesLoading)

  const city = useSelector((state) => state.city.citySelect);

  const dispatchGetPackageList = (searchValue = "", category = "", page = 1) => {
    dispatch(getSearchPackages({
      search: searchValue,
      category: category,
      page: page,
      city: city,
    }));
  }

  // console.log("searchPackages", searchPackages)

  useEffect(() => {
    if (router.pathname.includes('/search')) {
      const newSearchText = router?.query?.keyword ?? "";
      const category = router?.query?.category ?? "";
      setCurrentCate(category);
      const page = router?.query?.page ?? 1;
      setSearchText(newSearchText);

      searchValueTimeoutId && clearTimeout(searchValueTimeoutId);
      const id = setTimeout((newSearchText, category, page) => {
        dispatchGetPackageList(newSearchText, category, page)
        // clearTimeout(id) //searchValueTimeoutId
        searchValueTimeoutId = ""
      }, 500, newSearchText, category, page)
      searchValueTimeoutId = id;
    }
  }, [router])

  useEffect(() => {
    if (router.pathname.includes('/search')) {
      router.replace({
        pathname: router.pathname,
        query: {
          keyword: router?.query?.keyword ?? "",
          category: router?.query?.category ?? "",
          page: 1
        }
      })
    }
  }, [currentCate])
  
  const searchTextChangeHandler = (e) => {
    const newSearchText = e.target.value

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
    if (router.pathname.includes('/search')) {
      router.replace({
        pathname: router.pathname,
        query: {
          keyword: newSearchText,
          category: router.query.category ?? "",
          page: 1
        }
      })
    } else {
      setSearchText(newSearchText)
      searchValueTimeoutId && clearTimeout(searchValueTimeoutId);
      const id = setTimeout((newSearchText) => {
        dispatchGetPackageList(newSearchText)
        // clearTimeout(id) //searchValueTimeoutId
        searchValueTimeoutId = ""
      }, 500, newSearchText)
      searchValueTimeoutId = id;
    }
  }

  useEffect(() => {
    let recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) ?? [];
    setRecentlyViewedArr(recentlyViewed);
  }, []);

  const handleRemove = async (id) => {
    let recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) ?? [];
    let filterRecent = recentlyViewed.filter((pack) => pack.id !== id);
    localStorage.setItem("recentlyViewed", JSON.stringify(filterRecent));
    setRecentlyViewedArr(filterRecent)
  };

  // useEffect(() => {
  //   if (window.location.pathname === '/search') {
  //     let query = window.location.search
  //     let keyword = ""
  //     let category = ''
  //     let page = 1

  //     if (query) {
  //       query = query.slice(1, -1);
  //       let params = query.split('&');
  //       params.forEach((param) => {
  //         if (param.includes('keyword')) {
  //           keyword = param.slice(param.indexOf('=') + 1, -1)
  //           keyword = keyword.replace(/+|(%20)/, ' ')
  //           return;
  //         }
  //         if (param.includes('category')) {
  //           category = param.slice(param.indexOf('=') + 1, -1)
  //           return;
  //         }
  //         if (param.includes('page')) {
  //           page = param.slice(param.indexOf('=') + 1, -1)
  //           return;
  //         }
  //       })
  //     }
  //     setSearchText(keyword);
  //   }
  // }, []);

  const startSearchCarousel = () => {
    const newId = setInterval(() => {
      let itemContainer = document.getElementById("search-carousel");
      if (!itemContainer) return;
      itemContainer.classList.add(styles.searchCarouselRotate);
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
          itemContainer?.classList.remove(styles.searchCarouselRotate);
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
    // document.getElementById("search-carousel").classList.add(styles.searchCarouselRotate);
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

  useEffect(() => {
    router.pathname.includes("/imaging")
      ? router.prefetch("/imaging/search")
      : router.prefetch("/search");
  }, []);

  const searchClickHandler = () => {
    if (router?.pathname?.includes("/search"))
      setShowSearchList(false);
    else
      setShowSearchList(true);
  };

  const packageNameClickHandler = (item) => {
    let recentlyViewed = [];
    recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) ?? [];
    recentlyViewed = recentlyViewed.filter((pack) => pack.id !== item.id)
    recentlyViewed.unshift(item);
    let sliceArr = recentlyViewed.slice(0, 5)
    localStorage.setItem("recentlyViewed", JSON.stringify(sliceArr));

    let packTest = item.package_or_test == "test" ? "tests" : "package";
    // searchValueTimeoutId && clearInterval(searchValueTimeoutId);
    router.push(`/${city.toLowerCase()}/${packTest}/${item.slug}`);
    setSearchText("");
    setShowSearchList(false);
  };

  const searchEnterHandler = (e) => {
    if (e.keyCode === 13) {
      // searchValueTimeoutId && clearInterval(searchValueTimeoutId);
      // setShowSearchList(false);
      router.push({
        pathname: "/search",
        query: { keyword: searchText, page: 1 },
      });
    }
  };

  // useEffect(() => {
  //   const id = setTimeout(
  //     (searchText, city) => {
  //       if (router.pathname.includes("/search")) {
  //         router.push({
  //           pathname: "/search",
  //           query: { keyword: searchText, page: 1 },
  //         });
  //       } else {
  //         dispatch(getSearchPackages({ search: searchText, city: city }));
  //       }
  //     },
  //     1000,
  //     searchText,
  //     city
  //   );
  //   // setSearchValueTimeoutId(id);

  //   return () => {
  //     clearTimeout(id);
  //     // setSearchValueTimeoutId("");
  //   };
  // }, [searchText, city]);



  return (
    <>
      <div className={styles.searchInput}>
        <FaSearch className={styles.searchIcon} />

        <input
          type="text"
          // className={styles.searchButtonNew}
          placeholder="Search Tests"
          value={searchText}
          onChange={(e) => searchTextChangeHandler(e)}
          autoComplete="off"
          onFocus={() => searchClickHandler()}
          onBlur={() => {
            setTimeout(() => {
              setShowSearchList(false);
            }, 300);
          }}
          onKeyDown={searchEnterHandler}
        />

        {/* <div className={`${styles.searchContainer} cur_pointer`} onClick={handleSearchClick}>
          <span>Search</span>
          <div className={`${styles.searchCarouselContainer} cur_pointer`}>
            <div
              id="search-carousel"
              className={`${styles.searchCarousel}`}
            >
              <span id="search-carousel-item1">Tests</span>
              <span id="search-carousel-item2">Packages</span>
            </div>
          </div>
        </div> */}
      </div>
      {showSearchList && (
        searchText ? (
          <div
            className={styles.autoComeDiv}
          // style={searchPackages && searchPackages?.results?.length ? { display: "block" } : { display: "none" }}
          >
            {searchPackagesLoading ? (
              <div className={styles.loaderDiv}>
                {" "}
                <CircularProgress />{" "}
              </div>
            ) : (
              searchPackages?.results?.length ? (
                searchPackages.results.slice(0, 5).map((item) => {
                  return (
                    <div
                      className={styles.searchListDiv}
                      onClick={() => packageNameClickHandler(item)}
                      key={item.id}
                    >
                      <div className={styles.nameDiv}>
                        {/* <MdOutlineWatchLater /> */}
                        <p>
                          <span dangerouslySetInnerHTML={{
                            __html: item?.highlight?.name?.[0] ?? item?.name
                          }}></span>
                          <br/>
                          {item?.package_or_test === 'package' && item?.highlight?.["test.name"] &&
                          <span dangerouslySetInnerHTML={{
                            __html: `Includes: ${item?.highlight?.["test.name"][0]}`
                          }}></span>}
                          {item?.package_or_test === 'test' && (item?.highlight?.["also_known_as"] || item?.highlight?.["alias_package.name"]) &&
                          <span dangerouslySetInnerHTML={{
                            __html: `Also known as: ${item?.highlight?.["also_known_as"]?.[0]?? item?.highlight?.["alias_package.name"]?.[0]}`
                          }}></span>}
                        </p>
                      </div>
                      <div className={styles.upRightIcon}>
                        <TbArrowUpRight />
                      </div>
                    </div>
                  )
                })
              ) : (
                null //<div>No Package Found </div>
              ))
            }
          </div>
        ) : (
          recentlyViewedArr?.length ? (
            <div className={styles.autoComeDivLocal}>
              {recentlyViewedArr.map((item) => {
                return (
                  <div className={styles.searchListDiv} key={item.id}>
                    <div
                      className={styles.nameDiv}
                      onClick={() => packageNameClickHandler(item)}
                    >
                      <MdOutlineWatchLater />
                      <p>{item.name}</p>
                    </div>
                    <div className={styles.upRightIcon}>
                      <span
                        className={styles.removeBtn}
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
      )}
    </>
  );
};

export default DesktopSearch;