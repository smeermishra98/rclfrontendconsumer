import React, { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { PrefixApi, PrefixApiBeta } from "../../../src/slice/PrefixApi";
import styles from "./SearchMobile.module.scss";

// components
import SearchBar from "./SearchBar/SearchBar";
import QuickSearch from "./QuickSearch/QuickSearch";
import PackagesCategories from "../../homepageV5/PackagesCategories/PackagesCategories";
import CartBottomStripe from "./CartBottomStripe/CartBottomStripe";
import ProductCardSearchShimmer from "./ProductCardSearchShimmer/ProductCardSearchShimmer";
import TestsResults from "./TestsResults/TestsResults";
import PackagesResults from "./PackagesResults/PackagesResults";
import axios from "axios";
import NoSearchResults from "./NoSearchResults/NoSearchResults";

const initialData = {
  init: false,
  loading: false,
  error: false,
  results: [],
  page: 0,
  count: 0,
  searchValue: "",
};
const limit = 4;

const SearchMobile = ({ deviceType }) => {
  const router = useRouter();

  // getting data from redux stores
  const city = useSelector((state) => state.city.citySelect);

  // states
  const [searchValue, setSearchValue] = useState("");
  const [showSearchList, setShowSearchList] = useState(false);
  const [categories, setCategories] = useState([]);
  const [recentSearchesList, setRecentSearchesList] = useState([]);
  const [testsList, setTestsList] = useState({
    count: 0,
    next: null,
    results: [],
  });
  const [testPageCount, setTestPageCount] = useState(1);
  const [testLoading, setTestLoading] = useState(false);
  const [triggerShowMore, setTriggerShowMore] = useState(false)

  const [data, setData] = useState(initialData);

  // setting search value from the router
  const { category, keyword } = router?.query;

  // creating recent searches
  const handleSearchSuggestionsItemsClick = (item) => {
    let recentSearches = [];
    recentSearches = JSON.parse(localStorage.getItem("recentSearches")) ?? [];
    recentSearches = recentSearches.filter(
      (data) => data.id !== item.id && data.name !== item.name
    );
    recentSearches.unshift({ id: item.id, name: item.name });
    recentSearches.slice(0, 5);
    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
    setRecentSearchesList([...recentSearches]);
  };

  // function for get packages categories
  const getPackageCategories = async () => {
    try {
      const { data: result } = await axios.get(`${PrefixApi}package/category/`);
      setCategories(result?.results ?? []);
      const filteredCategories = result?.results
        ?.slice(0, 6)
        .reduce((prev, cur) => {
          return [...prev, { id: cur?.id, name: cur?.name }];
        }, []);
      window.gtag("event", "view_item_list", {
        view_item_list: JSON.stringify(filteredCategories),
      });
    } catch (err) {
      throw Error(err);
    }
  };

  // things that will run only once
  useEffect(() => {
    getPackageCategories();

    setRecentSearchesList(
      JSON.parse(localStorage.getItem("recentSearches")) ?? []
    );
  }, []);

  // search value updating from router
  useEffect(() => {
    const searchValue = category ?? keyword ?? "";
    setSearchValue(searchValue);
    setData({
      ...initialData,
      searchValue,
    });
  }, [category, keyword]);

  // function for fetching test results
  const fetchTestsForSearch = async (reset = false) => {
    setTestLoading(true);

    try {
      const { data: result } = await axios.get(
        `${PrefixApiBeta}core/packages/data?gamma=true&include_crm=true&city=${city}&package_or_test=test&page=${testPageCount}${
          category
            ? `&category=${category}`
            : `&search=${encodeURIComponent(data?.searchValue)}`
        }${
          router.query.audio === "true" ? `&audio=true` : `&audio=false`
        }&limit=6`
      );
      let responseData = {
        count: result.count,
        next: result.links?.next,
        results: [
          ...(reset || testPageCount === 1 ? [] : testsList.results),
          ...result.results,
        ],
        searchValue: data?.searchValue
      };

      setTestsList(responseData);
      gtag &&
        gtag("event", "search", {
          page_title: `${router.pathname}`,
          search_term: `${data?.searchValue}`,
        });
    } catch (err) {
      throw Error(err);
    } finally {
      setTestLoading(false);
    }
  };

  useEffect(() => {
    if (data?.searchValue?.trim()?.length > 0) {
      fetchNextPage();
      if (testPageCount !== 1) setTestPageCount(1);
      fetchTestsForSearch(true);
    }
  }, [data?.searchValue]);

  useEffect(() => {
    if (data?.searchValue?.trim()?.length > 0) {
      fetchTestsForSearch();
    }
  }, [testPageCount]);

  const fetchNextPage = useCallback(async () => {
    try {
      if (
        !data?.loading &&
        (!data?.page || data?.count >= data?.page * limit)
      ) {
        setData({ ...data, loading: true, init: true });

        const { data: result } = await axios.get(
          `${PrefixApiBeta}core/packages/data?gamma=true&include_crm=true&page=${
            data?.page + 1
          }${
            category
              ? `&category=${category}`
              : `&search=${encodeURIComponent(data?.searchValue)}`
          }&city=${city}&package_or_test=package&limit=${limit}${
            router.query.audio === "true" ? `&audio=true` : `&audio=false`
          }`
        );

        setData((prevData) => ({
          ...prevData,
          loading: false,
          results: [...prevData.results, ...result.results],
          page: prevData.page + 1,
          count: result.count,
        }));
        setTriggerShowMore(false)
        return result;
      }
    } catch (err) {
      // Log Error
      setData({
        ...data,
        error: true,
        page: data?.page + 1,
      });
      throw Error(err);
    } finally {
    }
  }, [category, city, data, triggerShowMore]);

  const loader = useRef(null);

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: "0px",
      threshold: 0,
    };
    const currentLoader = loader.current;
    if (loader.current) {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0]?.isIntersecting && (triggerShowMore || data?.results?.length >= 8 )) {
          fetchNextPage();
        }
      }, option);
      observer.observe(loader.current);
      return () => {
        observer.disconnect(currentLoader);
      };
    }
  }, [fetchNextPage]);

  return (
    <>
      <div className={styles.searchMobile}>
        <SearchBar
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          recentSearchesList={recentSearchesList}
          setRecentSearchesList={setRecentSearchesList}
          setData={setData}
          setTestsList={setTestsList}
          handleSearchSuggestionsItemsClick={handleSearchSuggestionsItemsClick}
          setShowSearchList={setShowSearchList}
          showSearchList={showSearchList}
        />

        {searchValue?.length < 1 ||
        testsList?.results?.length + data?.results?.length < 1 ? (
          <div className={styles.searchMobile__quickSearch}>
            {data?.loading ? (
              <div
                className={styles.searchMobile__results__shimmerCardsContainer}
              >
                {(data?.loading || data?.results?.length < data?.count) &&
                  [1, 2, 3, 4].map((val) => (
                    <ProductCardSearchShimmer key={val} />
                  ))}
              </div>
            ) : searchValue?.length > 0 && !showSearchList ? (
              data?.init && <NoSearchResults />
            ) : null}

            {(!data?.init || !data?.loading) && (
              <>
                <QuickSearch
                  recentSearchesList={recentSearchesList}
                  setSearchValue={setSearchValue}
                  handleRecentSearchClick={handleSearchSuggestionsItemsClick}
                />
                <PackagesCategories categories={categories} />
              </>
            )}
          </div>
        ) : (
          <div className={styles.searchMobile__results}>
            {testsList?.results?.length > 0 && (
              <TestsResults
                testsList={testsList}
                setTestPageCount={setTestPageCount}
                loading={testLoading}
                deviceType={deviceType}
              />
            )}
            {data?.results?.length > 0 && (
              <>
                <PackagesResults
                  packagesList={data?.results}
                  searchSuggestedValue={data?.searchValue}
                  packagesListItemsCount={data?.count}
                  setTriggerShowMore={setTriggerShowMore}
                  triggerShowMore={triggerShowMore}
                />
                <div ref={loader} style={{ width: "0.1px", height: "0.1px" }} />
              </>
            )}

            <div
              className={styles.searchMobile__results__shimmerCardsContainer}
            >
              {((data?.loading || data?.results?.length < data?.count) && data?.results?.length >= 8) &&
                [1, 2, 3, 4].map((val) => (
                  <ProductCardSearchShimmer key={val} />
                ))}
            </div>
          </div>
        )}

        <CartBottomStripe />
      </div>
    </>
  );
};

export default SearchMobile;
