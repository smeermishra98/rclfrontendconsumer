import React, { useEffect, useState, useRef } from "react"
import * as searchAccordionStyles from "./SearchAccordion.module.css"
import PopularPackages from "./Packages/Packages"
import SearchBar from "./SearchBar/SearchBar"
import RecentSearches from "./RecentSearches/RecentSearches"
// import { getBlogs } from "../../src/slice/HomePageSlice"
// import { useDispatch, useSelector } from "react-redux"
import { Divider } from "@mui/material"
// import { outsideClickHandler } from "../../shared/utils"

const SearchAccordion = ({ setShowSearchAccordion }) => {

  const searchAccordionRef = useRef(null);
  // const dispatch = useDispatch();
  // const blogsData = useSelector((state) => state.homepageSlice.blogs);
  // const data = blogsData.length !== 0 ? blogsData : [];
  const [searchValue, setSearchValue] = useState("");

  const outsideClickListener = (event) => {

    const element = searchAccordionRef.current;

    if (element && !element.contains(event.target)) { // or use: event.target.closest(selector) === null

      handleClose()
    }
  }

  const handleClose = () => {
    // document.getElementById("search-accordion").classList.add(searchAccordionStyles.slideOutBottom);
    document.removeEventListener('click', outsideClickListener);
    setShowSearchAccordion(false);
    // setTimeout(() => {
    //   setShowSearchAccordion(false);
    // }, 250)
  }

  useEffect(() => {
    // dispatch(getBlogs());
    // let el = document.getElementById("search-accordion");
    // el.focus();
    // el.addEventListener("scroll",()=>{
    //   el.scrollBy(25);
    // })
    setTimeout(() => {
      document.addEventListener('click', outsideClickListener);
    }, 500);
  }, [outsideClickListener])

  const handelKeyDown = (e) => {
    if (e.keyCode === 27) {             //Keycode for Esc
      handleClose();
    }
  }

  return (
    <div
      id="search-accordion"
      className={`${searchAccordionStyles.container} ${searchAccordionStyles.slideInBottom}`}
      ref={searchAccordionRef}
    >
      <div className={searchAccordionStyles.mainContent} onKeyDown={(e) => handelKeyDown(e)}>
        <SearchBar searchValue={searchValue} setSearchValue={setSearchValue} handleAccordionClose={handleClose} />
        <RecentSearches searchValue={searchValue} setSearchValue={setSearchValue} handleAccordionClose={handleClose} />
        <Divider style={{ marginTop: "3rem" }} />
        <PopularPackages handleAccordionClose={handleClose} />
        <Divider />
      </div>
    </div>
  )
}


//-------------------BACKUP DATA FROM SEARCH PAGE----------------------------------
// export async function getStaticProps(context) {
//   const popularPackages = [
//     {
//       packageName: "Advance Full Body Check up",
//       slug: 'advance-full-body-checkup',
//     },
//     {
//       packageName: "Smart Full Body Check up",
//       slug: 'smart-full-body-checkup',
//     },
//     {
//       packageName: "Uric Acid Test",
//       slug: 'uric-acid-test',
//     },
//     {
//       packageName: "Vitamin Profile Test",
//       slug: 'vitamin-profile-test',
//     },
//   ]
//   let packsDetails = {};

//   const results = await Promise.allSettled(popularPackages.map(async (pack) => {
//     const { data } = await Axios.get(`${Prefix.api}/package/data_web/${pack.slug}`)

//     return data;
//   }))
//   for (let i = 0; i < popularPackages.length; i++) {
//     packsDetails[popularPackages[i].slug] = {};
//     packsDetails[popularPackages[i].slug].package_price = results[i]?.value?.package_price ?? "";
//     packsDetails[popularPackages[i].slug].offer_price = results[i]?.value?.offer_price ?? "";
//     packsDetails[popularPackages[i].slug].parameter = results[i]?.value?.parameter ?? "";
//   }

//   return {
//     props: {
//       packsDetails
//     },
//     revalidate: 86400,
//   }
// }

export default SearchAccordion;