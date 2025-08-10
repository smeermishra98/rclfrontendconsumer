import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSearchPackages } from "../../../src/slice/packageSlice";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchCategories from "./searchCategories";
import SearchPackages from "./searchPackages";
import { getCity } from "../../../src/slice/citySlice";
// import { CartRedirect } from "../../components/checkout";
import ViewCart from "../../viewCartBottomBar/viewCart";
import styles from "./searchMobile.module.css";
import { useRouter } from "next/router";
import { ROUTE_CHANGE_ANIMATION } from "../../../shared/variables";

const SearchMobile = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [searchValue, setSearchValue] = useState("");
  const [searchValueTimeoutId, setSearchValueTimeoutId] = useState("");
  const [selectedCategories, setSelectedCategories] = useState({});
  const [page, setPage] = useState(1);
  const [cumulativePackageList, setCumulativePackageList] = useState([]);
  const [pageInitialized, setPageInitialized] = useState(false);

  const packageLoading = useSelector(
    (state) => state.packageSlice.searchPackagesLoading
  );
  const city = useSelector(getCity);

  const dispatchGetPackageList = (newSearchValue, pageNumber) => {
    let categoriesString = "";

    for (const category in selectedCategories) {
      if (selectedCategories[category]) {
        categoriesString += category + ",";
      }
    }

    categoriesString = categoriesString.slice(0, -1);

    const queryParams = {
      search: newSearchValue, //|| searchValue
      category: categoriesString,
      city: city,
      page: pageNumber || page,
    }

    categoriesString = categoriesString.slice(0, -1);

    !packageLoading && dispatch(getSearchPackages(queryParams));
  };

  useEffect(() => {
    if (router?.query?.category) {
      let categoriesArr = router?.query?.category?.split(",");
      let categoriesObj = {};
      categoriesArr.forEach((category) => {
        categoriesObj[category] = true;
      });
      setSelectedCategories({ ...categoriesObj });
    } else {
      dispatchGetPackageList(searchValue, 1);
    }
    setPageInitialized(true);
  }, []);

  useEffect(() => {
    setCumulativePackageList([]);
    setPage(1);
    pageInitialized &&
      !packageLoading &&
      dispatchGetPackageList(searchValue, 1);
    // window.scrollTo({
    //   top: 0,
    //   left: 0,
    //   behavior: "smooth"
    // })
  }, [selectedCategories]);

  useEffect(() => {
    pageInitialized && !packageLoading && dispatchGetPackageList(searchValue);
  }, [page]);

  const handleSearchValueChange = (e) => {
    const newSearchValue = e.target.value;
    setSearchValue(newSearchValue);
    searchValueTimeoutId && clearTimeout(searchValueTimeoutId);
    if (e?.target?.value?.length >= 3) {
      gtag('event', 'search', {
        keyword: e?.target?.value,
        category: "mweb"
      });
      // Moengage Event
      window?.Moengage?.track_event("rcl_search", {
        keyword: e?.target?.value,
      });
    }
    const id = setTimeout((newSearchValue) => {
      dispatchGetPackageList(newSearchValue, 1); //newSearchValue && 
      setCumulativePackageList([]);
      setPage(1);
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
      })
      clearTimeout(searchValueTimeoutId);
    }, [500], newSearchValue)
    setSearchValueTimeoutId(id)
  }

  const handleBackArrowClick = () => {
    ROUTE_CHANGE_ANIMATION.type = 'back';
    if(window?.history?.length === 1)
      router.replace('/')
    else 
      router.back()
      
    document
      .getElementById("search-mobile-text")
      .classList.add(styles.searchBackArrowActive);
    setTimeout(() => {
      let ele = document.getElementById("search-mobile-text");
      ele && ele.classList.remove(styles.searchBackArrowActive);
    }, 1000);
  };

  return (
    <>
      <div className={styles.searchContainer}>
        <div id="search-mobile-text" className={styles.searchTextContainer}>
          <ArrowBackIcon
            className={styles.searchBackArrow}
            onClick={handleBackArrowClick}
          />
          <input
            id="new-search-input"
            name='top_search_mobile_view'
            value={searchValue}
            onChange={handleSearchValueChange}
            autoComplete="do-not-autofill"
            type="text"
            placeholder="Search" // Test, Package here..
            className={styles.searchText}
          />
        </div>
      </div>
      <SearchCategories
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
      />
      <hr className={styles.divider} />
      <SearchPackages
        cumulativePackageList={cumulativePackageList}
        setCumulativePackageList={setCumulativePackageList}
        setPage={setPage}
      />
      {/* <CartRedirect /> */}
      <ViewCart />
    </>
  );
};

export default SearchMobile;
