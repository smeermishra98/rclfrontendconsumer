import React, { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";

import axios from "axios";
import styles from "./SearchDesktop.module.scss";

import { PrefixApi, PrefixApiBeta } from "../../../src/slice/PrefixApi";

// reuseable components
import Header from "../../HeaderV5/Header";
import PackagesCategories from "../../homepageV5/PackagesCategories/PackagesCategories";
import { useDeviceType } from "../../../customHooks";
import TestsResults from "../SearchMobile/TestsResults/TestsResults";
import PackagesResults from "../SearchMobile/PackagesResults/PackagesResults";
import ProductCardSearchShimmer from "../SearchMobile/ProductCardSearchShimmer/ProductCardSearchShimmer";
import CartBottomStripe from "../SearchMobile/CartBottomStripe/CartBottomStripe";
import NoSearchResults from "../SearchMobile/NoSearchResults/NoSearchResults";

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

const SearchDesktop = () => {
  const router = useRouter();
  const deviceType = useDeviceType();

  const loader = useRef(null);

  // states
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState(initialData);
  const [testsList, setTestsList] = useState({
    count:0,
    next: null,
    results: [],
  });
  
  const [testPageCount, setTestPageCount] = useState(1);
  const [testLoading, setTestLoading] = useState(false); // Loading state for tests
  const [triggerShowMore, setTriggerShowMore] = useState(false)

  const combinedData = { setData, setTestsList };

  // getting data from redux stores
  const city = useSelector((state) => state.city.citySelect); //city updating perfectly

  // updating search value from the router
  const { category, keyword } = router?.query;
  const searchValue = category ?? keyword ?? "";

  // function fetching categories
  const getPackageCategories = async () => {
    try {
      const { data: result } = await axios.get(`${PrefixApi}package/category/`);
      setCategories(result?.results ?? []);
    } catch (err) {
      throw Error(err);
    }
  };

  // things that will run only once
  useEffect(() => {
    getPackageCategories();
  }, []);

  // getting search value from router
  useEffect(() => {
    setData({
      ...initialData,
      searchValue,
    });
    setTestPageCount(1);
  }, [category, keyword]);

  // function for fetching test results
  const fetchTestsForSearch = async (reset = false) => {
    setTestLoading(true);
    try {
      const { data: result } = await axios.get(
        `${PrefixApiBeta}core/packages/data?gamma=true&include_crm=true&city=${city}&package_or_test=test&page=${
          reset ? 1 : testPageCount
        }${
          category
            ? `&category=${category}`
            : `&search=${encodeURIComponent(data?.searchValue)}`
        }${
          router.query.audio === "true" ? `&audio=true` : `&audio=false`
        }&limit=6`
      );

      let responseData = {
        count:result?.count,
        next: result?.links?.next,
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

  // function for fetching packages and packages on infinite scroll
  const fetchNextPage = useCallback(
    async (reset = false) => {
      try {
        if (
          !data?.loading &&
          (!data?.page || data?.count >= data?.page * limit || reset)
        ) {
          setData({ ...data, loading: true, init: true });
          const { data: result } = await axios.get(
            `${PrefixApiBeta}core/packages/data?gamma=true&include_crm=true&page=${
              reset ? 1 : data?.page + 1
            }${
              category
                ? `&category=${category}`
                : `&search=${encodeURIComponent(data?.searchValue)}`
            }&city=${city}&package_or_test=package&limit=${limit}${
              router.query.audio === "true" ? `&audio=true` : `&audio=false`
            }`
          );

          if (reset) {
            setData((prevData) => ({
              ...prevData,
              loading: false,
              results: result.results,
              page: 1,
              count: result.count,
              searchValue,
            }));
          } else {
            setData((prevData) => ({
              ...prevData,
              loading: false,
              results: [...prevData.results, ...result.results],
              page: prevData.page + 1,
              count: result.count,
              searchValue,
            }));
          }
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
      }
    },
    [category, data, city, triggerShowMore]
  );

  // invoking fetchNextPage for tests and fetchTestsForSearch for pacakges on searchvalue and city change
  useEffect(() => {
    if (data?.searchValue?.trim()?.length > 0 && city) {
      if (testPageCount !== 1) setTestPageCount(1);
      fetchTestsForSearch(true);
      fetchNextPage(true);
    } else {
      setData((prevData) => (prevData?.searchValue ? prevData : initialData));
    }
  }, [data?.searchValue, city]);

  useEffect(() => {
    if (data?.searchValue?.trim()?.length > 0) {
      fetchTestsForSearch();
    }
  }, [testPageCount]);

  // infinite scrolling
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
      <Header deviceType={deviceType} combinedData={combinedData} />
      <div className={styles.searchDesktop}>
        {searchValue?.length < 1 ||
        testsList?.results?.length + data?.results?.length < 1 ? (
          <div className={styles.searchDesktop__quickSearch}>
            {data?.loading ? (
              <div
                className={styles.searchDesktop__results__shimmerCardsContainer}
              >
                {[1, 2, 3, 4].map((val) => (
                  <ProductCardSearchShimmer key={val} />
                ))}
              </div>
            ) : searchValue?.length > 0 ? (
              <>{data?.init && <NoSearchResults />}</>
            ) : null}
            {(!data?.init || !data?.loading) && (
              <PackagesCategories
                categories={categories}
                deviceType={deviceType}
              />
            )}
          </div>
        ) : (
          <div className={styles.searchDesktop__results}>
            {testsList?.results?.length > 0 && (
              <TestsResults
                testsList={testsList}
                setTestPageCount={setTestPageCount}
                loading={testLoading}
                deviceType = {deviceType}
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
              className={styles.searchDesktop__results__shimmerCardsContainer}
            >
             {((data?.loading || data?.results?.length < data?.count) && data?.results?.length >= 8) &&
                [1, 2, 3, 4].map((val) => (
                  <ProductCardSearchShimmer key={val} />
                ))}
            </div>

            <CartBottomStripe showOnDesktop={true} />
          </div>
        )}
      </div>
    </>
  );
};

export default SearchDesktop;
