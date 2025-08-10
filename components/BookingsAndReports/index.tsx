import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/router";
import BookingOrReport from "./BookingOrReport";
import NoBookingsOrReports from "./NoBookings";
import LogoutScreen from "../LogoutScreen";
import axios from "axios";
import { PrefixApi, PrefixApiBeta } from "../../src/slice/PrefixApi";
import { useSelector } from "react-redux";
import Loader from "../Loader/Loader";
import DisplayBookings from "./DisplayBookings";
import SearchPackageCardShimmer from "../search/searchMobile/searchPackageCardShimmer";
import styles from "./booking.module.scss";
import Member from "./Member";

const initialData = {
  loading: false,
  error: false,
  results: [],
  page: 0,
  count: 0,
};

const limit = 25;

const BookingAndReports = () => {
  const router = useRouter();
  const loader = useRef(null);

  const [bookingsOrReports, setBookingsOrReports] = useState<
  "reports" | "bookings" | ""
  >("");
  const [data, setData] = useState(initialData);
  const [selectedMember, setSelectedMember] = useState<string>("");
  const [firstMember, setfirstMember] = useState<string>("");
  const [nextMember, setNextMember] = useState<string>("");
  const [token, setToken] = useState<string>("");
  const [notificationCount, setNotificationCount] = useState<{
    bookings: number;
    reports: number;
  }>({
    bookings: 0,
    reports: 0,
  });
  const [isActiveBooking,setisActiveBooking]=useState<boolean>(null);
  const [pageInitialized, setPageInitialized] = useState<boolean>(false);
  const [memberLoading, setMemberLoading] = useState<boolean>(false);
  const [ members, setMembers] = useState<any>([]);
  const [callMembers, setCallMembers] = useState<boolean>(false);

  const { userDetails: userDetailsInfo } = useSelector(
    (state: any) => state.loginPageSlice
  );

  // setting the token to the state and fetching the members ordered by report
  useEffect(() => {
    if (userDetailsInfo?.user?.token) {
      setToken(userDetailsInfo?.user?.token);
    }
  }, [userDetailsInfo]);

  // setting the members ordered by report
  useEffect(() => {
    if (token && members?.length==0 && !callMembers) {  
      getMembers();
      setCallMembers(true);
    }
  }, [token,members]);

  const getMembers = async () => {
    setMemberLoading(true);
    if (token) {
      const config = {
        headers: {
          Authorization: `Token ${token}`,
        },
      };
      
      try {
        const res = await axios.get(
          `${PrefixApi}cart/family-member/?order_by_report=true`,
          config
        );
        setMembers(res?.data);
      } catch (error) {
        console.log(error);
      }
    }
    setMemberLoading(false);
  }


  // api call for fetching bookings
  const fetchNextPage = useCallback(async () => {
    if (
      token &&
      !data?.loading &&
      (!data?.page || data?.count > data?.page * limit)
    ) {
      setData({ ...data, loading: true });
      try {
        const { data: result } = await axios.get(
          `${PrefixApiBeta}core/bookings/customer/?page=${
            data.page + 1
          }&limit=${limit}`,
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );
        setData({
          ...data,
          loading: false,
          results: [...data.results, ...result.results],
          page: data.page + 1,
          count: result.count,
        });
      } catch (e) {
        setData({
          ...data,
          error: true,
          page: data.page + 1,
        });
      }
    }
  }, [data, token]);

  // fetching the currently selected tab from the URL
 
  useEffect(() => {
    if ( router.query?.tab?.toString()?.toLowerCase() === "bookings" ) {
      setBookingsOrReports("bookings");
    } else if (router.query?.tab?.toString()?.toLowerCase() === "reports" ) {
      setBookingsOrReports("reports");
    } else if (router.query?.tab?.toString()?.toLowerCase() !== "") {
      setBookingsOrReports("bookings");
    } 
  }, [router.query]);

  let checkTabChanhge=false;

  //handling tab based upon active booking
  useEffect(() => {
    if(isActiveBooking===false && checkTabChanhge===false&& !router.query?.tab?.toString()?.toLowerCase()){
      setBookingsOrReports("reports");
      checkTabChanhge=true;
    } 
  }, [isActiveBooking]);


  useEffect(() => {
    if (members?.length > 0) {
        setfirstMember(members[0].id?.toString());
    }
  });

  useEffect(() => {
    if (members?.length > 0 && selectedMember!=="") {
        for (let i = 0; i < members?.length; i++) {
          const currentMember = members[i];
          if(currentMember.id?.toString()===selectedMember){
            setNextMember(members[i+1]?.id?.toString());
          }  
          }
        }
    },[selectedMember]);


  // fetching bookings or reports based on the tab selected
  useEffect(() => {
    if (bookingsOrReports === "bookings" && token) {
      fetchNextPage();
      // setPending(false);
    } else if (bookingsOrReports === "reports" && token) {
      // here reports will be fetched
      // @ts-ignore
      // dispatch(getMembers());
    }
    setData(initialData);
  }, [bookingsOrReports, token]);

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: "0px",
      threshold: 0,
    };
    const currentLoader = loader.current;
    if (loader.current) {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0]?.isIntersecting) {
          fetchNextPage();
          // setPending(false);
        }
      }, option);
      observer.observe(loader.current);
      return () => {
        // @ts-ignore
        observer.disconnect(currentLoader);
      };
    }
  }, [fetchNextPage]);


  // making notification count for reports tab
  useEffect(() => {
    if (!pageInitialized && members?.length > 0) {
      setPageInitialized(true);

      const fetchReports = async () => {
        try {
          if (token) {
            const { data } = await axios.get(
              `${PrefixApi}booking/customer-report/`,
              {
                headers: {
                  Authorization: `Token ${token}`,
                },
              }
            );

            return data;
          }
        } catch (err: any) {
          console.warn(err);
        }
      };

      let reportsFromLS = JSON.parse(localStorage.getItem("reports") || "{}");

      // console.log("reportsFromLS", reportsFromLS);

      fetchReports()
        .then((res: any) => {
          let count = 0;
          const { results } = res;

          // console.log("results", results);

          for (let i = 0; i < results?.length; i++) {
            const report = results[i];

            if (
              !reportsFromLS[report?.pk] ||
              !reportsFromLS[report?.pk][report?.customerid]
            ) {
              reportsFromLS[report?.pk] = {
                [report?.customerid]: report?.report_status,
              };
            } else if (
              reportsFromLS[report?.pk] &&
              reportsFromLS[report?.pk][report?.customerid] !==
                report?.report_status
            ) {
              reportsFromLS[report?.pk] = {
                [report?.customerid]: report?.report_status,
              };
              count++;
            }
          }

          setNotificationCount((prev) => ({ ...prev, reports: count }));
          localStorage.setItem("reports", JSON.stringify(reportsFromLS));
        })
        .catch((err) =>
          console.error(`Error setting reports to local storage: ${err}`)
        );
    }
  }, [bookingsOrReports, members]);
  

  return (
    <div className={styles.bookingsAndReports}>
      {/* toggle btn to switch between bookings and reports */}
      <BookingOrReport
        bookingsOrReports={bookingsOrReports}
        notificationCount={notificationCount}
        setNotificationCount={setNotificationCount}
      />

      {/* container for displaying active and completed bookings */}
      {!userDetailsInfo?.user?.token ? (
        <LogoutScreen
          text={`Please log in to view your ${bookingsOrReports}`}
        />
      ) : !data?.loading &&
        data?.results?.length === 0 &&
        data?.page === 0 &&
        bookingsOrReports === "bookings" ? (
        <div className={styles.bookings__loader}>
          <SearchPackageCardShimmer />
        </div>
      ) : (
        <>
          {bookingsOrReports === "bookings" ? (
            <div className={styles.bookingsContainer}>
              {/* component for when there is no booking available */}
              {data?.results?.length === 0 && (
                <NoBookingsOrReports title="Bookings" />
              )}
              {data?.results?.length > 0 && (
                // component for displaying bookings active/past
                <DisplayBookings
                  bookings={data?.results}
                  count={data?.count}
                  isActiveBooking={setisActiveBooking}
                  setNotificationCount={setNotificationCount}
                />
              )}
              {/* component for when more bookings are loading */}
              {data?.loading && (
                <div className={styles.bookings__loader}>
                  <SearchPackageCardShimmer />
                </div>
              )}
              {/* intersection observer for loading more bookings */}
              <div ref={loader} style={{ width: "0.1px", height: "0.1px" }} />
            </div>
          ) : (
            <div className={styles.reportsContainer}>
              {memberLoading ? (
                <Loader />
              ) : members?.length === 0 ? (
                <NoBookingsOrReports title="Reports" />
              ) : (
                <div className={styles.member__container}>
                  {members?.map((curMember: any, index: number) => {
                    return (
                      <Member
                        key={index}
                        member={curMember}
                        selectedMember={selectedMember}
                        setSelectedMember={setSelectedMember}
                        firstMember={firstMember}
                        nextMember={nextMember}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BookingAndReports;
