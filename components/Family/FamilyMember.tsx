import React from "react";
import { useRouter } from "next/router";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import styles from "./familyMember.module.css";

interface IProps {
  member: any;
}

const FamilyMember: React.FC<IProps> = ({ member }) => {
  const router = useRouter();

  const getRelation = (relation: string) : string => {
    if(relation === "self") {
      return "Self";
    } else if(relation === "father_in_law") {
      return "Father/Father in Law"
    } else if(relation === "mother_in_law") {
      return "Mother/Mother in Law"
    } else if(relation === "son_in_law") {
      return "Son/Son in Law"
    } else if (relation === "daughter_in_law") {
      return "Daughter/Daughter in Law"
    } else if (relation === "spouse") {
      return "Spouse"
    } else if (relation === "friend") {
      return "Friend"
    } else if (relation === "other") {
      return "Other";
    }
  }

  return (
    <div
      className={styles.member__card}
      onClick={() => router.push(`/dashboard/familyfriends/${member?.id}`)}
      style={{ alignItems: 'center' }}
    >
      <div className={styles.member__info}>
        <p className={styles.member__name}>
          {member?.first_name} {member?.last_name}
        </p>
        <p className={styles.member__genderAge}>
          {member?.customer_gender}, {member?.customer_age} years
        </p>
        <p className={styles.member__relation}>{getRelation(member?.relation)}</p>
      </div>
      <ArrowForwardIosIcon
        style={{ width: "24px", height: "24px", color: "#130F26" }}
      />
    </div>
  );
};

export default FamilyMember;
