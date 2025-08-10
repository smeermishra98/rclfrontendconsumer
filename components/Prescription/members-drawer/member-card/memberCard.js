import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";

// styles
import styles from "./memberCard.module.css";

// External Assests
import AvatarIcon from "../../../../assets/svg/profileIcon.svg";

// helper functions
import { ripple } from "../../../../shared/utils";
import { getPrescriptionData } from "../../commonFunction";
import { userStatus } from "../../commonFunction";

const MemberCard = ({
  familyMemberDetails,
  showBottomArrow,
  setActiveMemberId,
  images,
}) => {
  const router = useRouter();
  // states
  const [active, setActive] = useState("");

  const stateToken = useSelector(
    (state) => state?.loginPageSlice?.userDetails?.user
  );
  const userProfileDetials = useSelector(
    (state) => state.loginPageSlice?.useProfile?.profile
  );
  const { members } = useSelector((state) => state.uploadPrescriptionSliceV2);

  useEffect(() => {
    if (familyMemberDetails && familyMemberDetails.length > 0) {
      setActive(familyMemberDetails[0].id);
      setActiveMemberId(familyMemberDetails[0].id);
    }
  }, [familyMemberDetails]);

  // color disturbution for member cards
  const colorHandler = (index) => {
    let color;
    if (index % 3 === 0) {
      color = "#FFEFE9";
    } else if (index % 3 === 1) {
      color = "#ECE9FF";
    } else {
      color = "#DBF9DE";
    }
    return color;
  };

  function getExtension(filename) {
    let parts = filename.split(".");
    return parts[parts.length - 1];
  }

  const gaEvent2 = async () => {
    let data = await getPrescriptionData(members, stateToken?.token);

    gtag("event", "rx_view_tests_tap", {
      screen_name: "prescription",
      no_of_members: members.length,
      no_of_member_with_prescription: data?.unique_member,
      no_of_prescriptions: data?.prescription_count.length,
    });
    // Add Moengage Event
    window.Moengage.track_event("rcl_rx_view_tests_tap", {
version: "v5",
      screen_name: "prescription",
      no_of_members: members.length,
      no_of_member_with_prescription: data?.unique_member,
      no_of_prescriptions: data?.prescription_count.length,
    });
  };

  // handling card selection
  const selectionHandler = async (e, data) => {
    ripple(e, 250);
    setActive(data?.id ?? "");
    setActiveMemberId(data?.id ?? "");

    {
      if (images) {
        const user = (await userStatus(
          userProfileDetials?.phonenumber
            ? userProfileDetials?.phonenumber
            : userProfileDetials?.username
        ).already_exists)
          ? "new_user"
          : "repeat_user";

        gtag("event", "rx_member_tap", {
          screen_name: "prescription",
          no_of_pages: images.length,
          file_type: getExtension(images[images.length - 1].name),
          user,
        });
        // Add Moengage Event
        window.Moengage.track_event("rcl_rx_member_tap", {
version: "v5",
          screen_name: "prescription",
          no_of_pages: images.length,
          file_type: getExtension(images[images.length - 1].name),
          user,
        });
      } else {
        router.pathname === "/my-reports" ? null : gaEvent2();
      }
    }
  };

  return (
    <>
      {familyMemberDetails?.length > 0 &&
        familyMemberDetails?.map((data, index) => {
          return (
            <div
              style={{ position: "relative" }}
              key={index}
              id={`member${index}`}
            >
              <div
                className={styles.memberCard}
                onClick={(e) => selectionHandler(e, data)}
                style={
                  active === data.id
                    ? { background: "#659AC9", color: "#fff" }
                    : { background: "#fff" }
                }
              >
                <div
                  className={styles.memberCard__avatar}
                  style={{ background: colorHandler(index) }}
                >
                  <AvatarIcon className={styles.memberCard__avatarIcon} />
                </div>
                <span
                  className={styles.memberCard__name}
                  style={
                    active === data.id ? { color: "#fff" } : { color: "#000" }
                  }
                >
                  {data?.display_name
                    ? data?.display_name?.slice(0, 40)
                    : data?.name?.slice(0, 40)}
                </span>
                <span
                  className={styles.memberCard__relation}
                  style={
                    active === data.id
                      ? { color: "#fff" }
                      : { color: "#707070" }
                  }
                >
                  {data?.booking_for.replace(/_/g, " ")}
                </span>
              </div>
              {showBottomArrow === true && active === data.id ? (
                <div className={styles.memberCard__activeDownArrow}></div>
              ) : null}
            </div>
          );
        })}
    </>
  );
};

MemberCard.defaultProps = {
  showBottomArrow: false,
};

export default MemberCard;
