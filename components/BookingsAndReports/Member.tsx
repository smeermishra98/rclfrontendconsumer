import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { reportDaysDifference } from "../../helperFunctions/reportDaysDifference";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useDeviceType } from "../../customHooks";
import styles from "./member.module.scss";
import { useSelector } from "react-redux";
import { getReports } from "../../src/slice/BookingSlice";
import NoBookingsOrReports from "./NoBookings";
import CircularProgress from "@mui/material/CircularProgress";
import MemberReport from "./MemberReport";
import InfoBlackIcon from "../../assets/svg/info_black.svg";
import { Drawer } from "@mui/material";
import EditPatient from "../EditPatient";
import { getDrawerAnchor } from "../../shared/utils";
import { useRouter } from "next/router";
// import moment from "moment";

type Props = {
  firstMember: string;
  nextMember: string;
  member: any;
  selectedMember: string;
  setSelectedMember: React.Dispatch<React.SetStateAction<string>>;
};

const Member = ({ member, nextMember, firstMember, selectedMember, setSelectedMember }: Props) => {
  const [openEditMember, setOpenEditMember] = useState(false);
  const [token, setToken] = useState<string>("");
  const [bookingId, setBookingId] = useState<string>("");
  const [highlightMember, setHighlightMember] = useState<boolean>(false);
  const [scrollMember, setScrollMember] = useState<boolean>(false);

  const dispatch = useDispatch();

  const router = useRouter();
  const deviceType = useDeviceType();
  const { userDetails } = useSelector((state: any) => state.loginPageSlice);
  const { reports } = useSelector((state: any) => state.BookingSlice);

  const isMemberSelected = selectedMember === member?.id?.toString();
  const isNextMember = nextMember === member?.id?.toString();
  
  useEffect(() => {
    if (isMemberSelected && userDetails?.user?.token) {
      setToken(userDetails?.user?.token);
      dispatch(
        // @ts-ignore
        getReports({
          token: userDetails?.user?.token,
          member_id: selectedMember,
        })
      );
    }
  }, [selectedMember]);

  useEffect(() => {
    if (firstMember!=="") {
      setSelectedMember(firstMember)
    }
  }, [firstMember]);

  useEffect(() => {
    if (router.query?.member_id_highlight) {
      setHighlightMember(true);
      const hightlightedMember = document.getElementById(router.query?.member_id_highlight?.toString()).getBoundingClientRect().top + window.scrollY;
      const topDistance = window.screen.width < 1000 ? 100 : 250;
      window.scroll({
        top: hightlightedMember - topDistance,
        behavior: "smooth",
      })
    }
  }, [router]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (highlightMember) {
      timeout = setTimeout(() => setHighlightMember(false), 3000);
    }
    return () => clearTimeout(timeout);
  }, [highlightMember]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if(selectedMember&&scrollMember){
    timeout = setTimeout(() => document.getElementById(`name${selectedMember}`).scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" }), 300);
    }
    setScrollMember(true);
    return () => clearTimeout(timeout);
    
  }, [selectedMember]);

  return (
    <>
      <div
        className={styles.member}
        style={{
          outline:
            highlightMember &&
            member?.id?.toString() === router?.query?.member_id_highlight
              ? "1.5px solid red"
              : "",
          bottom:isNextMember ? ( deviceType === "mobile" ? "8lvh"  : "0") : "",
          position: isNextMember ? "sticky" : "inherit",
          backgroundColor: isNextMember ? "#ffffff" : "",
          paddingTop:isNextMember ? "18px" : "",
        }
      }
        id={member?.id}
      >
        {/* member name and downward arrow */}
        <div
          className={styles.member__name}
          id={`name${member?.id}`}
          onClick={() =>
            setSelectedMember((prevId) =>
              prevId === member?.id?.toString() ? "" : member?.id?.toString()
            )
          }
        >
          <p>
            {member?.display_name ?? member?.first_name} |{" "}
            {member?.customer_age} | {member?.customer_gender}
          </p>
          <div
            className={styles.member__arrow}
            style={isMemberSelected ? { transform: "rotate(180deg)" } : {}}
          >
            <KeyboardArrowDownIcon />
          </div>
        </div>

        {/* reports regarding the member */}
        
        {isMemberSelected ? (
          reports === "loading" ? (
            <div className={styles.member__loader}>
              <CircularProgress />
            </div>
          ) : reports?.results?.length === 0 ? (
            <NoBookingsOrReports css={{ marginTop: "28px" }} title="Reports" />
          ) : (
            isMemberSelected &&
            reports?.results?.map((report: any, index: number) => {
              const isReportWithin60Hrs = reportDaysDifference(report);

              return (
                <>
                  {((index === 0 && report?.booking_report?.length === 0) || isReportWithin60Hrs) && (
                    <div className={styles.member__edit}>
                      <div className={styles.member__edit__icon}>
                        <InfoBlackIcon
                          style={{ width: "100%", height: "100%" }}
                        />
                      </div>
                      <p>
                        If member details on report are incorrect,{" "}
                        <span
                          onClick={() => {
                            setOpenEditMember(true);
                            setBookingId(
                              report?.additional_members?.length > 0
                                ? report?.additional_members[0]?.pk
                                : report?.pk
                            );
                          }}
                        >
                          edit here
                        </span>
                      </p>
                    </div>
                  )}
                  <MemberReport
                    selectedMember={selectedMember}
                    key={index}
                    report={report}
                  />
                </>
              );
            })
          )
        ) : null}
      </div>
      <Drawer
        anchor={getDrawerAnchor()}
        open={openEditMember}
        onClose={() => setOpenEditMember(false)}
        classes={{ paper: styles.member__edit__drawer }}
      >
        <EditPatient
          member={member}
          setOpenDrawer={setOpenEditMember}
          token={token}
          bookingId={bookingId}
        />
      </Drawer>
    </>
  );
};

export default Member;
