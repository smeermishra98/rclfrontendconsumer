import { useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import styles from "./SmartChart.module.css";
import { useDispatch } from "react-redux";
import { getMembersHome } from "../../../src/slice/userSlice";
import { getReports } from "../../../src/slice/BookingSlice";
import {
  getTestData,
  getTestDataAbnormal,
  getTestsList,
} from "../../../src/slice/historicalTrendSlice";
import TestCardInfoHome from "./TestCardInfoHome";
import CommonCarousel from "../../CommonCarousel/CommonCarousel";
import PlaceHolder from "./PlaceHolder";
import axios from "axios";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import { MdKeyboardArrowRight } from "react-icons/md";
import RecentlyViewed from "../../homepageV5/RecentlyViewed/RecentlyViewed";
import moment from "moment";
import ShimmerCard from "../../shimmerCard/shimmerCard";

type ReportConsultationResponses =
  | "INVALID_BOOKING_ID"
  | "INVALID_BOOKING"
  | "NOT_ALLOWED"
  | "REPORT_NOT_CONSOLIDATED"
  | "NO_CONSULTATION"
  | "CLOSED"
  | "ATTEMPTED"
  | "WAITING";

const SmartChart = ({ deviceType }) => {
  const [selectedMember, setSelectedMember] = useState<string>("");
  const { memberLoadingHome, membersHome } = useSelector(
    (state: any) => state.user
  );
  const [selectedContainer, setSelectedContainer] = useState(0);
  const [componentRender, setComponentRender] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<string>("");
  const [reportStatus, setReportStatus] = useState<string>("");
  const [bookingDate, setBookingDate] = useState<Date>();
  const [createdDate, setCreatedDate] = useState<Date>();
  const [collectionDate, setCollectionDate] = useState<Date>();
  const [individualDate, setIndividualDate] = useState<Date>();
  const [mergedData, setMergedData] = useState([]);
  const [mergedDataAb, setMergedDataAb] = useState<any>([]);
  const [blogData, setBlogData] = useState(null);
  const [bookingId, setBookingId] = useState<any>(null);
  const [age, setAge] = useState<any>();
  const [showDays, setShowDays] = useState<any>();
  const [order, setOrder] = useState<any>();
  const [smartReport, setSmartReport] = useState<any>(false);
  const [loading, setLoading] = useState<any>(false);
  const [filteredMembers, setFilteredMembers] = useState<any>();
  const [matchedOrdered, setMatchedOrdered] = useState([]);
  const [mergedDataLength, setMergedDataLength] = useState<any>(false);
  // const [placeHolderLoading, setPlaceHolderLoading] = useState(false);
  // const [placeHolderLoadings, setPlaceHolderLoadings] = useState(false);
  const [consultationStat, setConsultationStat] = useState<{
    status: ReportConsultationResponses;
    message: string;
  }>({
    status: "" as ReportConsultationResponses,
    message: "",
  });
  const { userDetails: userDetailsInfo } = useSelector(
    (state: any) => state.loginPageSlice
  );
  const dispatch = useDispatch();
  const { reports } = useSelector((state: any) => state.BookingSlice);
  const { loadingTestsList, testsList } = useSelector(
    (state: any) => state.historicalTrendSlice
  );
  const { testDataAbnormal, testData, loadingTestData } = useSelector(
    (state: any) => state.historicalTrendSlice
  );
  const [parametersCount] = useState({
    normal: 0,
    abnormal: 0,
  });
  useEffect(() => {
    if (userDetailsInfo?.user?.token) {
      // setToken(userDetailsInfo?.user?.token);
      // @ts-ignore
      dispatch(getMembersHome());
    }
  }, [userDetailsInfo]);
  useEffect(() => {
    // setToken(userDetailsInfo?.user?.token);
    dispatch(
      // @ts-ignore
      getReports({
        token: userDetailsInfo?.user?.token,
        member_id: selectedMember,
      })
    );
  }, [selectedMember]);

  useEffect(() => {
    if (filteredMembers?.length > 0) {
      let allMembers = [...filteredMembers];
      setSelectedMember(filteredMembers[0].id);
      setBookingStatus(filteredMembers[0]?.booking_status?.toString());
      setReportStatus(filteredMembers[0]?.report_status?.toString());
      setBookingDate(
        allMembers.sort(
          (a, b) =>
            (new Date(b.booking_collection_date) as any).getTime() -
            (new Date(a.booking_collection_date) as any).getTime()
        )[0]?.booking_collection_date
      );
      setCreatedDate(
        moment(filteredMembers[0]?.booking_created_at).format(
          "D MMM YYYY"
        ) as any
      );
      setCollectionDate(
        moment(filteredMembers[0]?.booking_collection_date).format(
          "D MMM YYYY"
        ) as any
      );
      setAge(
        allMembers.sort(
          (a, b) =>
            (new Date(b.booking_collection_date) as any).getTime() -
            (new Date(a.booking_collection_date) as any).getTime()
        )[0]?.age
      );
      setIndividualDate(
        (new Date(filteredMembers[0]?.booking_collection_date) as any).getTime()
      );
      setBookingId(
        filteredMembers[0]?.a_booking_id !== null
          ? filteredMembers[0]?.a_booking_id?.toString()
          : filteredMembers[0]?.booking_id?.toString()
      );
      setSelectedContainer(0)
      setComponentRender(false)
    }
  }, [filteredMembers]);
  // console.log(bookingDate, "membersBydate");

  const consultationStatus = async () => {
    if (bookingId !== null) {
      try {
        const { data } = await axios.get(
          `${PrefixApi}booking/doctor-cunsultation-status/${bookingId}/`,
          {
            headers: {
              Authorization: `Token ${userDetailsInfo?.user?.token}`,
            },
          }
        );
        setConsultationStat({
          status: data?.status as ReportConsultationResponses,
          message: data?.message,
        });
      } catch (error) {
        console.error("Error fetching the blog data:", error);
      }
    }
  };

  useEffect(() => {
    consultationStatus();
  }, [bookingId]);

  useEffect(() => {
    async function fetchBlogData() {
      try {
        const response = await axios.get(`${PrefixApi}blog/health-blog/`);
        setBlogData(response.data);
      } catch (error) {
        console.error("Error fetching the blog data:", error);
      }
    }

    fetchBlogData();
  }, []);
  useEffect(() => {
    async function parameterOrder() {
      try {
        const response = await axios.get(`${PrefixApi}healthdata/parameters/`);
        setOrder(response.data.parameters);
      } catch (error) {
        console.error("Error fetching the blog data:", error);
      }
    }

    parameterOrder();
  }, []);

  useEffect(() => {
    const token = userDetailsInfo?.user?.token;
    if (
      token &&
      reports !== "loading" &&
      reports !== undefined &&
      reports?.length !== 0 &&
      selectedMember !== ""
    ) {
      dispatch(
        // @ts-ignore
        getTestsList({
          token,
          patientId: selectedMember,
          bookingId: bookingId,
          allParams: false,
          abnormal: false,
          apiCall: "mongo",
        })
      );
    }
    // if the selected parameter is "all" and user has switched on the abnormal value filter
  }, [reports]);
  useEffect(() => {
    if (
      userDetailsInfo?.user?.token &&
      !loadingTestsList &&
      testsList?.length > 0 &&
      selectedMember !== ""
    ) {
      for (let i = 0; i < testsList?.length; i++) {
        dispatch(
          // @ts-ignore
          getTestDataAbnormal({
            token: userDetailsInfo?.user?.token,
            testId: testsList[i].id,
            patientId: selectedMember,
            allParams: false,
            abnormal: true,
            booking_id: bookingId,
            apiCall: "mongo",
          })
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadingTestsList]);

  useEffect(() => {
    if (
      userDetailsInfo?.user?.token &&
      !loadingTestsList &&
      testsList?.length > 0 &&
      selectedMember !== ""
    ) {
      for (let i = 0; i < testsList?.length; i++) {
        dispatch(
          // @ts-ignore
          getTestData({
            token: userDetailsInfo?.user?.token,
            testId: testsList[i].id,
            patientId: selectedMember,
            allParams: false,
            abnormal: false,
            booking_id: bookingId,
            apiCall: "mongo",
          })
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadingTestsList]);

  useEffect(() => {
    let myData = Object.keys(testDataAbnormal).map((key) => {
      return testDataAbnormal[key].data;
    });

    const mergedArrayAb = myData.reduce((merged, obj) => {
      for (const key in obj) {
        merged.push({ [key]: obj[key] });
      }
      return merged;
    }, []);
    // if(mergedArrayAb.length > 0) setPlaceHolderLoading(true)
    setMergedDataAb(mergedArrayAb);
    setMergedDataLength(true);
  }, [testDataAbnormal]);
  useEffect(() => {
    if (mergedDataLength === true && mergedDataAb?.length === 0) {
      let myData = Object.keys(testData).map((key) => {
        return testData[key].data;
      });

      const mergedArray = myData.reduce((merged, obj) => {
        for (const key in obj) {
          merged.push({ [key]: obj[key] });
        }
        return merged;
      }, []);
      // if(mergedArray.length > 0) setPlaceHolderLoadings(true)
      setMergedData(mergedArray);
    }
  }, [testData]);
  const toggleBackgroundColor = (index: any) => {
    setSelectedContainer(index === selectedContainer ? null : index);
  };

  let days = Math.floor(
    ((new Date() as any) - (new Date(bookingDate) as any)) /
      (1000 * 60 * 60 * 24)
  );
  let individualDays = Math.floor(
    ((new Date() as any) - (new Date(individualDate) as any)) /
      (1000 * 60 * 60 * 24)
  );

  useEffect(() => {
    if (selectedMember !== "") {
      if (age < 35) {
        setShowDays(150);
      } else if (age > 35 && age < 45) {
        setShowDays(120);
      } else if (age > 45) {
        setShowDays(90);
      }
    }
  }, [selectedMember]);

  useEffect(() => {
    if (reports?.count > 0) {
      for (let i = 0; i < reports?.results[0]?.packages?.length; i++) {
        if (reports?.results[0]?.packages[i]?.smart_report_available === true) {
          setSmartReport(true);
          return;
        } else {
          setSmartReport(false);
        }
      }
    }
  }, [reports, selectedMember]);

  useEffect(() => {
    if (membersHome?.length > 0) {
      let desiredStatuses = [
        "sample received",
        "sample collected",
        "reports sent",
        "consolidate",
      ];

      let filterMembers = membersHome.filter((member: any) => {
        return (
          desiredStatuses.indexOf(member?.booking_status?.toString()) !== -1
        );
      });

      setFilteredMembers(filterMembers);
    }
  }, [membersHome]);

  useEffect(() => {
     setLoading(true);
     setMatchedOrdered([])
     if (mergedDataAb?.length > 0) {
      let result = [];
      let dummyAb = [...mergedDataAb]
      for (let i = 0; i < order?.length; i++) {
        for (let j = 0; j < dummyAb.length; j++) {
          const data = dummyAb[j];
          if (data[Object.keys(data)[0]][0].upper_bound !== "" || data[Object.keys(data)[0]][0].lower_bound !== "" ) 
          {
            if (data[Object.keys(data)[0]][0].test_parameter_id === order[i]) {
            result.push(data);
            dummyAb.splice(j, 1); // Remove the matched data from mergedDataAb
            j--; // Since we removed an element, we need to decrement j to stay at the same index in the next iteration
          }
        }
        else{
          dummyAb.splice(j, 1);
        }
        }
      }
      setMatchedOrdered([...result,...dummyAb]);
    } else if (mergedData?.length > 0) {
      setMatchedOrdered([])
      let result = [];
      let dummy = [...mergedData]
      for (let i = 0; i < order?.length; i++) {
        for (let j = 0; j < dummy.length; j++) {
          const data = dummy[j];
          if (data[Object.keys(data)[0]][0].upper_bound !== "" || data[Object.keys(data)[0]][0].lower_bound !== "" ) 
          {
            if (data[Object.keys(data)[0]][0].test_parameter_id === order[i]) {
            result.push(data);
            dummy.splice(j, 1); // Remove the matched data from mergedDataAb
            j--; // Since we removed an element, we need to decrement j to stay at the same index in the next iteration
          }
        }
        else{
          dummy.splice(j, 1);
        }
        }
      }
      setMatchedOrdered([...result,...dummy]);
    }
    setLoading(false);
  }, [mergedData, mergedDataAb]);

  useEffect(()=>{
    setTimeout(()=>{
      setComponentRender(true)
    },3000)
  },[selectedMember])

  // --------------------------------------------------Start GtaG----------------------------------------------------------

  const memberEvent = (selectedMember: any) => {
    window.gtag("event", "rcl_home_smart_chart_member_click", {
      member: selectedMember,
      event_id: "famil_member_smart_report",
    });

    window.Moengage.track_event("rcl_home_smart_chart_member_click", {
      member: selectedMember,
      event_id: "famil_member_smart_report",
    });
  };

  const viewFullReportEvent = (testLink: any) => {
    window.gtag("event", "rcl_home_smart_chart_vew_report_click", {
      test_link: testLink,
      event_id: "view_report_smart_report",
    });

    window.Moengage.track_event("rcl_home_smart_chart_vew_report_click", {
      test_link: testLink,
      event_id: "view_report_smart_report",
    });
  };

  //---------------------------------------Event End------------------------------------------//

  return (
    <>
      {(days < 15 || (days > showDays && days < (showDays+10))) &&
      filteredMembers?.length > 0 &&
      !loading ? (
        <section className={`${styles.topSection_web}`}>
          <h2 className={styles.tophealthpackage_heading}>Test Report</h2>
          <div
            className={styles.tophealthpackage_container}
            style={{ overflow: "scroll" }}
          >
            {memberLoadingHome ? (
              null
            ) : membersHome?.length === 0 ? (
              <p>No Member</p>
            ) : (
              filteredMembers?.map((member: any, index: any) => (
                <div
                  className={styles.names_container}
                  style={{
                    background:
                      index === selectedContainer
                        ? "linear-gradient(223.23deg, #FFFFFF -39.74%, #DBF5F9 94.44%)"
                        : "",
                  }}
                  key={index}
                  onClick={() => {
                    setSelectedMember(member?.id?.toString());
                    toggleBackgroundColor(index),
                      setBookingStatus(member?.booking_status?.toString()),
                      setReportStatus(member?.report_status?.toString());
                    setBookingId(
                      member?.a_booking_id !== null
                        ? member?.a_booking_id?.toString()
                        : member?.booking_id?.toString()
                    );
                    setIndividualDate(
                      (
                        new Date(member?.booking_collection_date) as any
                      ).getTime()
                    );
                    setCreatedDate(
                      moment(member?.booking_created_at).format(
                        "D MMM YYYY"
                      ) as any
                    );
                    setCollectionDate(
                      moment(member?.booking_collection_date).format(
                        "D MMM YYYY"
                      ) as any
                    );
                    memberEvent(member?.id?.toString());
                    setMatchedOrdered([]);
                    setComponentRender(false)
                    setMergedData([])
                    setMergedDataAb([])
                  }}
                >
                  <span>{member.first_name}</span>
                </div>
              ))
            )}
          </div>
          {componentRender ? <div className={styles.smartChart_container}>
            {reports === "loading" ||
            loadingTestsList ||
            loadingTestData ||
            loading ? (
              <ShimmerCard
                forceShimmer={true}
                cardHeight={null}
                cardWidth={null}
                cardBorderRadius={"10px"}
                style={null}
              />
            ) : selectedMember === "" ? (
              <p></p>
            ) : bookingStatus === "reports sent" ||
              reportStatus === "consolidate" ? (
              matchedOrdered?.length !== 0 &&
              matchedOrdered !== undefined &&
              testsList?.length > 0 &&
              !loadingTestsList ? (
                deviceType === "desktop" ? (
                  matchedOrdered.length === 1 ? (
                    matchedOrdered?.map((tests: any, index: any) => {
                      return (
                        <TestCardInfoHome
                          consultationStat={consultationStat}
                          key={index}
                          testData={tests}
                          parametersCount={parametersCount}
                          patientId={selectedMember}
                          showAbnormalValues={true}
                          bookingDetails={""}
                          bookingId={bookingId}
                          customerId={selectedMember}
                          blogData={blogData}
                          consultationStatus={consultationStatus}
                          setConsultationStat={setConsultationStat}
                          days={individualDays}
                          createdDate={collectionDate}

                        />
                      );
                    })
                  ) : matchedOrdered?.length <= 3 ? (
                    matchedOrdered?.map((tests: any, index: any) => {
                      return (
                        <TestCardInfoHome
                          consultationStat={consultationStat}
                          key={index}
                          testData={tests}
                          parametersCount={parametersCount}
                          patientId={selectedMember}
                          showAbnormalValues={true}
                          bookingDetails={""}
                          bookingId={bookingId}
                          customerId={selectedMember}
                          blogData={blogData}
                          consultationStatus={consultationStatus}
                          setConsultationStat={setConsultationStat}
                          days={individualDays}
                          createdDate={""}
                        />
                      );
                    })
                  ) : (
                    <CommonCarousel
                      buttonColor={""}
                      noOfCards={3}
                      pledgePlay={""}
                      customArrowsDesign={""}
                      imaging={""}
                      key={""}
                      right={30}
                      top={-45}
                      dots={false}
                    >
                      {matchedOrdered?.map((tests: any, index: any) => {
                        return (
                          <TestCardInfoHome
                            consultationStat={consultationStat}
                            key={index}
                            testData={tests}
                            parametersCount={parametersCount}
                            patientId={selectedMember}
                            showAbnormalValues={true}
                            bookingDetails={""}
                            bookingId={bookingId}
                            customerId={selectedMember}
                            blogData={blogData}
                            consultationStatus={consultationStatus}
                            setConsultationStat={setConsultationStat}
                            days={individualDays}
                            createdDate={""}
                          />
                        );
                      })}
                    </CommonCarousel>
                  )
                ) : matchedOrdered?.length === 1 ? (
                  matchedOrdered?.map((tests: any, index: any) => {
                    return (
                      <TestCardInfoHome
                        consultationStat={consultationStat}
                        key={index}
                        testData={tests}
                        parametersCount={parametersCount}
                        patientId={selectedMember}
                        showAbnormalValues={true}
                        bookingDetails={""}
                        bookingId={bookingId}
                        customerId={selectedMember}
                        blogData={blogData}
                        consultationStatus={consultationStatus}
                        setConsultationStat={setConsultationStat}
                        days={individualDays}
                        createdDate={collectionDate}
                      />
                    );
                  })
                ) : (
                  <CommonCarousel
                    buttonColor={""}
                    noOfCards={0}
                    pledgePlay={""}
                    customArrowsDesign={"two"}
                    imaging={""}
                    key={""}
                    right={30}
                    top={-32}
                    dots={false}
                  >
                    {matchedOrdered?.map((tests: any, index: any) => {
                      return (
                        <TestCardInfoHome
                          consultationStat={consultationStat}
                          key={index}
                          testData={tests}
                          parametersCount={parametersCount}
                          patientId={selectedMember}
                          showAbnormalValues={true}
                          bookingDetails={""}
                          bookingId={bookingId}
                          customerId={selectedMember}
                          blogData={blogData}
                          consultationStatus={consultationStatus}
                          setConsultationStat={setConsultationStat}
                          days={individualDays}
                          createdDate={""}
                        />
                      );
                    })}
                  </CommonCarousel>
                )
              ) : (
                // placeHolderLoading && placeHolderLoadings && !loading &&
                (
                  <PlaceHolder
                    bookingId={bookingId}
                    smartReport={smartReport}
                    createdDate={collectionDate}
                    noDataAvailable={true}
                    selectedMember={selectedMember}
                  />
                )
              )
            ) : (
              <PlaceHolder
                bookingId={bookingId}
                smartReport={smartReport}
                createdDate={createdDate}
                noDataAvailable={false}
                selectedMember={selectedMember}
              />
            )}
          </div> :  <ShimmerCard
                forceShimmer={true}
                cardHeight={null}
                cardWidth={null}
                cardBorderRadius={"10px"}
                style={null}
              />}
          {!componentRender || loading ? (
           null
          ) : (bookingStatus === "reports sent" ||
              reportStatus === "consolidate") &&
            matchedOrdered?.length > 0 ? (
            <div className={styles.view_report}>
              <a
                onClick={() =>
                  viewFullReportEvent(
                    `/smart-report?bookingId=${bookingId}&customerId=${selectedMember}&parent_id=${selectedMember}&abnormal=0&parameter=all`
                  )
                }
                href={`/smart-report?bookingId=${bookingId}&customerId=${selectedMember}&parent_id=${selectedMember}&abnormal=0&parameter=all`}
              >
                View Full Report{" "}
                <MdKeyboardArrowRight style={{ fontSize: "25px" }} />
              </a>
            </div>
          ) : null}
        </section>
      ) : (
        <RecentlyViewed deviceType={deviceType} />
      )}
    </>
  );
};

export default SmartChart;
