import React, { Suspense, useEffect } from "react";
import dynamic from "next/dynamic";
import SearchMobile from "../../components/search-v5/SearchMobile/SearchMobile";
import SearchDesktopShimmer from "../../components/search/searchDesktop/searchDesktopShimmer";
import styles from "./search.module.css";
import { useDeviceType } from "../../customHooks";
import { setCookie } from "cookies-next";
import Head from "next/head";
const SearchDesktop = dynamic(
  () => import("../../components/search-v5/SearchDesktop/SearchDesktop"),
  {
    suspense: true,
    ssr: true,
  }
);

const Search = () => {
  const deviceType = useDeviceType();

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCookie("searchVisited", true, {
        maxAge: 60 * 60 * 24 + 5 * 60 * 60 + 30 * 60,
      });
    }
  }, []);

  return (
    <>
      <Head>
        <title>Search Affordable Health Tests & Packages - Redcliffe Labs</title>
        <meta name="description" content="Discover affordable health tests & packages for proactive well-being. Explore comprehensive screenings to prioritize your health journey today." />
      </Head>
      {deviceType === "mobile" ? (
        <div className={styles.searchMobileDisplay}>
          <SearchMobile deviceType = {deviceType}/>
        </div>
      ) : (
        <Suspense fallback={<SearchDesktopShimmer />}>
          <SearchDesktop />
        </Suspense>
      )}
    </>
  );
};

export default Search;
