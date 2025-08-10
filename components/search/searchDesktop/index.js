import React, { useEffect, useState } from "react";
import * as searchStyles from "./search.module.css";
// import PopularPackages from "../../SearchAccordion/Packages/Packages"
// import SearchBar from "../../SearchAccordion/SearchBar/SearchBar"
// import RecentSearches from "../../SearchAccordion/RecentSearches/RecentSearches"
// import { getBlogs } from "../../src/slice/HomePageSlice"
import { useDispatch, useSelector } from "react-redux";
// import { Divider } from "@mui/material"
import Header from "../../Header";
import Footer from "../../Footer";
// import { outsideClickHandler } from "../../../shared/utils"
// import Axios from "../../../config/Axios";
// import Prefix from "../../../config/ApiPrefix";
import { useRouter } from "next/router";
import CityCard from "../../CityCard";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { scrollToTop as scroll} from "shared/utils" ;
import SearchDesktopShimmer from "./searchDesktopShimmer";
import SearchCategories from "../searchMobile/searchCategories";

const SearchDesktop = () => {

  const dispatch = useDispatch();
  const router = useRouter();

  const city = useSelector((state) => state.city.citySelect);
  const [selectedCategories, setSelectedCategories] = useState({});

  const [paginationPage, setPaginationPage] = useState(1)

  // useEffect(() => {
  //   dispatch(
  //     getSearchPackages({
  //       search: router.query.keyword,
  //       city: city,
  //       category: router.query.category,
  //       page: router.query.page
  //     })
  //   );
  // }, [router]);

  useEffect(() => {
    if (router?.query?.category) {
      let categories = router.query.category.split(',') ?? []
      let newSelectedCategories = {};
      categories.forEach((categoryName) => {
        newSelectedCategories[categoryName] = true;
      })
      setSelectedCategories({ ...newSelectedCategories })
    } else {
      setSelectedCategories({});
    }
      setPaginationPage(parseInt(router.query.page))
  }, [router])

  let searchPackages = useSelector((state) => state.packageSlice.searchPackages)
  let searchPackagesLoading = useSelector((state) => state.packageSlice.searchPackagesLoading)

  const handlePageChange = (event, value) => {
    router.replace({
      pathname: "/search",
      query: {
        keyword: router.query.keyword ?? '',
        category: router.query.category ?? '',
        page: value ?? 1,
      },
    });

    setPaginationPage(value)
    
    scroll();
  };

  const categoryChangeHandler = (categoryName) => {

    let categoriesString = "";
    let appendCategory = true;

    for (const category in selectedCategories) {
      if (selectedCategories[category] && categoryName !== category) {
        categoriesString += category + ",";
      }
      if (categoryName === category) {
        appendCategory = false
      }
    }

    if (appendCategory){
      categoriesString += categoryName
      window.Moengage?.track_event("rcl_category_click", {
version: "v5", category: categoryName })
    }
    else
      if (categoriesString?.length)
        categoriesString = categoriesString.slice(0, -1);



    // setSelectedCategories({ ...selectedCategories, [categoryName]: !selectedCategories[categoryName] })

    router.replace({
      pathname: '/search',
      query: {
        keyword: router?.query?.keyword ?? "",
        category: categoriesString,
        page: paginationPage,
      }
    })
  }

  let [count, setCount] = useState(0);

  useEffect(() => {
    let totalCount = searchPackages?.count; // 1866
    let pageSize = searchPackages?.page_size; // 9

    if (totalCount && pageSize) {
      setCount(Math.ceil(totalCount / pageSize)); // 207
    } else {
      setCount(Math.ceil(totalCount / pageSize));
    }
  }, [searchPackages]);

  // ----------- catefory chip start ------------

  // const [searchValue, setSearchValue] = useState("");
  // const [pageInitialized, setPageInitialized] = useState(false);

  // const dispatchGetPackageList = (newSearchValue, pageNumber) => {
  //   let categoriesString = "";

  //   for (const category in selectedCategories) {
  //     if (selectedCategories[category]) {
  //       categoriesString += category + ",";
  //     }
  //   }

  //   categoriesString = categoriesString.slice(0, -1);

  //   const queryParams = {
  //     search: newSearchValue, //|| searchValue
  //     category: categoriesString,
  //     city: city,
  //     page: pageNumber || page,
  //   };

  //   !packageLoading && dispatch(getSearchPackages(queryParams));
  // };


  return (
    <>
      <Header />
      <div id="search-accordion" className={`${searchStyles.container}`}>
        <div className="container">
          <div className={searchStyles.categoryChipDiv}>
            <SearchCategories
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              onCategoryChange={categoryChangeHandler}
            />
          </div>
          {searchPackagesLoading ? (
            <SearchDesktopShimmer desktopHeaderShimmer={false} />
          ) : searchPackages &&
            searchPackages.results &&
            searchPackages?.results?.length ? (
            <div className={searchStyles.gridSearchCard}>
              {searchPackages.results.map((data) => {
                let packData = {
                  id: data.id,
                  name: data.name,
                  package_price: data.package_price,
                  offer_price: data.offer_price,
                  parameter: data.parameter,
                  discount: data.discount,
                  parameter: data.parameter,
                  package_or_tests: "package",
                  slug: data.slug,
                  ...data,
                };
                return <CityCard key={data.id + data.name} data={packData} />;
              })}
            </div>
          ) : (
            <div className={searchStyles.noPackageFound}>
              <h1>No package found!</h1>
            </div>
          )}

          <div className={searchStyles.paginationDiv}>
            {searchPackages &&
              searchPackages.results &&
              searchPackages?.results?.length ? (
              <>
                <Stack spacing={2}>
                  <Pagination
                    count={count}
                    page={paginationPage}
                    className="pagination"
                    onChange={handlePageChange}
                  />
                </Stack>
              </>
            ) : null}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SearchDesktop;