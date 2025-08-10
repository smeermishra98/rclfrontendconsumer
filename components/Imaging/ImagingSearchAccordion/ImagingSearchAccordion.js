import React, { useState, useRef } from "react"
import * as searchAccordionStyles from "./SearchAccordion.module.css"
import PopularPackages from "./Packages/Packages"
import SearchBar from "./SearchBar/SearchBar"
import RecentSearches from "./RecentSearches/RecentSearches"
// import { getBlogs } from "../../src/slice/HomePageSlice"
// import { useDispatch, useSelector } from "react-redux"
import { Divider } from "@mui/material"
// import { outsideClickHandler } from "../../../shared/utils"
// import ImagingAddressPopUpModal from "../ImagingAddressPopUpModal/ImagingAddressPopUpModal"
import { ImagingAddressSelect } from "../ImagingAddressPopUpModal/ImagingAddressPopUpModal"
import Modal from "react-responsive-modal"

const ImagingSearchAccordion = ({ setShowSearchAccordion }) => {

  const searchAccordionRef = useRef(null);
  // const dispatch = useDispatch();
  // const blogsData = useSelector((state) => state.homepageSlice.blogs);
  // const data = blogsData.length !== 0 ? blogsData : [];
  const [searchValue, setSearchValue] = useState("");

  const [openAddressModal, setOpenAddressModal] = useState(false);
  const [slug, setSlug] = useState("");
  const [type, setType] = useState("");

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

  // useEffect(() => {
  //   // dispatch(getBlogs());
  //   // let el = document.getElementById("search-accordion");
  //   // el.focus();
  //   // el.addEventListener("scroll",()=>{
  //   //   el.scrollBy(25);
  //   // })
  //   setTimeout(() => {
  //     document.addEventListener('click', outsideClickListener);
  //   }, 500);
  // }, [])

  const handelKeyDown = (e) => {
    if (e.keyCode === 27) {             //Keycode for Esc
      handleClose();
    }
  }

  const handleAddressModalOpen = (slug, type = "book") => {
    setOpenAddressModal(true);
    setSlug(slug)
    setType(type);
  }

  const handleAddressModalClose = () => {
    setSlug("")
    setType("");
    setOpenAddressModal(false);
  }

  return (
    <div
      id="search-accordion"
      className={`${searchAccordionStyles.container} ${searchAccordionStyles.slideInBottom}`}
      ref={searchAccordionRef}
    >
      <div className={searchAccordionStyles.mainContent} onKeyDown={(e) => handelKeyDown(e)}>
        <SearchBar searchValue={searchValue} setSearchValue={setSearchValue} handleAccordionClose={handleClose} handleAddressModalOpen={handleAddressModalOpen} />
        <RecentSearches searchValue={searchValue} setSearchValue={setSearchValue} handleAccordionClose={handleClose} handleAddressModalOpen={handleAddressModalOpen} />
        <Divider style={{ marginTop: "3rem" }} />
        <PopularPackages handleAccordionClose={handleClose} handleAddressModalOpen={handleAddressModalOpen} />
        <Divider />
      </div>

      <Modal
        open={openAddressModal}
        onClose={handleAddressModalClose}
        center
        styles={{
          root: {
            zIndex: "1250",
          },
          overlay: {
            background: "#17181a36 !important",
          },
          modal: {
            maxHeight: "90vh",
            width: "50rem",
            marginTop: "0 !important",
            borderRadius: "7px !important",
          }
        }}
      >
        <ImagingAddressSelect
          slug={slug}
          type={type}
        />
      </Modal>
    </div >
  )
}

export default ImagingSearchAccordion;