import React, { useState, useRef, useEffect } from "react";
import styles from "./MemberHeader.module.css";
import { BiChevronLeft, BiDotsVerticalRounded } from "react-icons/bi";
import { useRouter } from "next/router";
import { MdOutlineMerge } from "react-icons/md";
import Image from "next/image";
import MergeIcon from "../../../assets/svg/ArrowsMerge.svg"

function MemberHeader({ openMergeModal, setOpenMergeModal }) {
  // const [show, setShow] = useState(false);

  const router = useRouter();

  // const dropDownRef = useRef();

  // useEffect(() => {
  //   const closeDropDown = (e) => {
  //     if (!dropDownRef.current.contains(e.target)) {
  //       setShow(false);
  //     }
  //   };

  //   document.body.addEventListener("click", closeDropDown);

  //   return () => {
  //     document.body.removeEventListener("click", closeDropDown);
  //   };
  // }, []);

  return (
    <>
      <div className={styles.memberHeader__container}>
        <div className={styles.left__section}>
          <BiChevronLeft size={23} onClick={() => router.back()} />

          <p>Family Members</p>
        </div>

        {/* <div
          className={styles.right__section}
          onClick={() => setShow(!show)}
          ref={dropDownRef}
        >
          <BiDotsVerticalRounded size={22} />

          {show && (
            <div
              className={styles.drop__down}
              onClick={() => setOpenMergeModal(true)}
            >
              <p>Merge Members</p>
            </div>
          )}
        </div> */}

        <div
          className={styles.right__section}
          onClick={() => setOpenMergeModal(true)}
        > 
          <MergeIcon/>  
          <span>Merge</span>
        </div>
      </div>
    </>
  );
}

export default MemberHeader;