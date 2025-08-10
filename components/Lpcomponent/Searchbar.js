import React, { useState } from "react";
import { BsSearch, BsArrowUpRight } from "react-icons/bs";
import { AiFillStar } from "react-icons/ai";
import { useSelector, useDispatch } from "react-redux";
import Link from 'next/link'
import * as styles from "./search.module.css";
import {
  fetchSearchPackageDetail,
  selectSearchResults,
} from "../../src/slice/LpPageSlice";

const RecentSearches = ({search}) => {

  const SearchResults = useSelector(selectSearchResults);
  console.log("results", search,SearchResults)
  return (
    <div className={`${styles.recentSearch} `}  >
      <div>


        <div className={`${styles.packageList}`}>
          {search?.length > 2 ?SearchResults?.map((item) => {
            return (
              <li
                key={item?.id}
                className={`${styles.justify_spaceBetween} ${styles.hoverState} `}
              >

                <Link
                  className={`${styles.popularPara} ${styles.justify_spaceBetween} d_flex d_JFS  `}
                  href={`/${item?.slug.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <a className="w_90"> {item?.name}</a>
                </Link>
                <BsArrowUpRight />
              </li>
            );
          }):null}
        </div>
      </div>


      <div>
        <div className={`${styles.tagPara}`}>
          <h3> Popular Searches</h3>
        </div>

        <div className={`${styles.packageList}`}>

          <li
          
            className={`${styles.justify_spaceBetween} ${styles.hoverState} `}
          >
            <AiFillStar className="feature" />{" "}
            <Link
              className={`${styles.popularPara} ${styles.justify_spaceBetween} d_flex d_JFS  `}
              href={`/advance-full-body-checkup`}
            >
              <a className="w_90">   Advance Full Body Checkup</a>
            </Link>
            <BsArrowUpRight />
          </li>

          <li
          
            className={`${styles.justify_spaceBetween} ${styles.hoverState} `}
          >
            <AiFillStar className="feature" />{" "}
            <Link
              className={`${styles.popularPara} ${styles.justify_spaceBetween} d_flex d_JFS  `}
              href={`/smart-full-body-checkup`}
            >
              <a className="w_90">   Smart Full Body Checkup</a>
            </Link>
            <BsArrowUpRight />
          </li>

          <li
          
          className={`${styles.justify_spaceBetween} ${styles.hoverState} `}
        >
          <AiFillStar className="feature" />{" "}
          <Link
            className={`${styles.popularPara} ${styles.justify_spaceBetween} d_flex d_JFS  `}
            href={`/uric-acid-test`}
          >
            <a className="w_90">   Uric Acid Test</a>
          </Link>
          <BsArrowUpRight /> 
        </li>

        <li
          
          className={`${styles.justify_spaceBetween} ${styles.hoverState} `}
        >
          <AiFillStar className="feature" />{" "}
          <Link
            className={`${styles.popularPara} ${styles.justify_spaceBetween} d_flex d_JFS  `}
            href={`/vitamin-profile-test`}
          >
            <a className="w_90">  Vitamin Profile Test</a>
          </Link>
          <BsArrowUpRight /> 
        </li>
        </div>
      </div>
    </div>
  );
};
function Searchbar() {
  const [recentList, setRecentList] = useState(false);
  const [search,setSearch] = useState('')
  const dispatch = useDispatch();

  const handelBlur = () => {
    setTimeout(() => {
      setRecentList(false);
    }, 300);
  };

  return (
    <div className={`${styles.searchParent}`}>
      <form className={`${styles.searchForm}`}>
        <div className={`${styles.searchiv}`}>
          <input
            placeholder="Search for health package or tests"
            onBlur={handelBlur}
            onFocus={()=>setRecentList(true)}
            onChange={(e) => {

              if(e.target.value?.length > 2){
                dispatch(fetchSearchPackageDetail(e.target.value))
              }
              setSearch(e.target.value)
            }}
          />
          <BsSearch />
        </div>
      </form>
      {recentList ? <RecentSearches search={search}/> : null}

      
    </div>
  );
}

export default Searchbar;
