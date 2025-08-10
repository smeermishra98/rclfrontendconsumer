import React from "react";
import { useRouter } from "next/router";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import styles from "./AddedMembers.module.css";

const AddedMembers = ({ member, members, index }) => {
  const router = useRouter();

  const handleMemberSelect = () => {
    router.push(`/recommendation/questions/${member.id}`);

    //handle GA events for member select in package selector
    window.gtag("event", "pkg_member_select", {
      page_title: "Package Selector",
    });
  };

  return (
    <div
      key={member.id}
      className={styles.member__card}
      style={{
        alignItems: "center",
        borderBottom:
          index === members.length - 1 ? "none" : "1px solid #d9d9d9",
      }}
      onClick={() => handleMemberSelect()}
    >
      <div className={styles.member__info}>
        {member.first_name} {member.last_name} | {member.customer_age} |{" "}
        {member.customer_gender}
      </div>
      <ArrowForwardIosIcon className={styles.arrow} />
    </div>
  );
};

export default AddedMembers;
