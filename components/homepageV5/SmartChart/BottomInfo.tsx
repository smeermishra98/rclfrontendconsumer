import { useEffect, useState } from "react";
import styles from "./info.module.scss";
import axios from "axios";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import { useSelector } from "react-redux";
import { CircularProgress } from "@mui/material";
import GreenVerified from "../../GreenVerified";
import RedCrossIcon from "../../../assets/svg/RedCross.svg";
import Modal from "../../Modal/Modal";

const BottomInfo = ({
  testData,
  blogData,
  name,
  consultationStat,
  consultationStatus,
  setConsultationStat,
  bookingId,
  days,
  customerId,
}) => {
  // console.log(testData,"testData");
  const [filteredUrls, setFilteredUrls] = useState<any>({ url: "" }); // Initialize with an object containing a url property
  const testData2 = testData[name];
  // console.log(testData2,"testData2");
  
  const [showDoctorConsultation, setShowDoctorConsultation] =
    useState<boolean>(false);
  const [docConsLoading, setDocConsLoading] = useState<boolean>(false);
  const [docConsRes, setDocConsRes] = useState<{ type: string; msg: string }>({
    type: "",
    msg: "",
  });
  const { userDetails: userDetailsInfo } = useSelector(
    (state: any) => state.loginPageSlice
  );

  useEffect(() => {
    setFilteredUrls({ url: "" }); 
    const filteredData = blogData?.filter((item: any) => {
      return (
        item.parameter_id === testData2[testData2.length - 1]?.test_parameter_id
      ); // Add more IDs as needed
    });

    if (filteredData && filteredData.length > 0) {
      
      
      setFilteredUrls(filteredData[0]); // Assuming you want the first filtered item
    }
  }, [testData]);
  // console.log(filteredUrls.url,"filteredUrls.url");

  const scheduleDoctorConsultation = async () => {
    try {
      setDocConsLoading(true);

      bookConsultationEvent(customerId)

      const { data } = await axios.get(
        `${PrefixApi}booking/open-doctor_cunsultation/${bookingId}/`,
        {
          headers: {
            Authorization: `Token ${userDetailsInfo?.user?.token}`,
          },
        }
      );

      setDocConsLoading(false);

      if (data?.status === false) {
        setDocConsRes({
          type: "error",
          msg: data?.errors,
        });
        setShowDoctorConsultation(true);
      } else if (data?.status === true) {
        setDocConsRes({
          type: "success",
          msg: "",
        });
        setShowDoctorConsultation(true);
        consultationStatus();
      }
    } catch (err) {
      setDocConsLoading(false);
      const { response } = err;

      if (response?.data?.status === false) {
        setDocConsRes({
          type: "error",
          msg: response?.data?.errors,
        });
        setShowDoctorConsultation(true);
      }
    } finally {
      setDocConsLoading(false);
    }
  };

  //------------------------------------------------------ Event Start ----------------------------------------------
  const bookConsultationEvent=(customerId:any)=>{
    window.gtag("event","rcl_home_smart_chart_report_consultation_click", {
      member:customerId,
      event_id : 'consultation_smart_report'
    });

window.Moengage.track_event("rcl_home_smart_chart_report_consultation_click", {
      member:customerId,
      event_id : 'consultation_smart_report'
    });
  }

  const viewBlogEvent=(blogLink:any)=>{
    window.gtag("event","rcl_home_smart_chart_blog_view_click", {
      blog:blogLink,
      event_id : 'read_more_smart_report'
    });

window.Moengage.track_event("rcl_home_smart_chart_blog_view_click", {
      blog:blogLink,
      event_id : 'read_more_smart_report'
    });
  }
  //------------------------------------------------------Event End------------------------------------------------------


  return (
    <>
      <div className={styles.bottom_container}>
        {!docConsLoading ? (
          consultationStat.status === "NO_CONSULTATION" && days < 4 ? (
            <>
              <p>
                Book your <span>FREE</span> Report <br /> Consultation with our
                experts!
              </p>
              <span onClick={scheduleDoctorConsultation}>Book Now &raquo;</span>
            </>
          ) : (
            <>
              <p>
                 Read lifestyle tips to take quick action.
              </p>
              <a onClick={()=>viewBlogEvent(filteredUrls?.url.length===0 ? "https://redcliffelabs.com/myhealth/" : filteredUrls?.url)}  href={filteredUrls?.url.length===0 ? "https://redcliffelabs.com/myhealth/" : filteredUrls?.url}>Read More &raquo;</a>
            </>
          )
        ) : (
          <div style={{ marginTop: "8px" }}>
            <CircularProgress size={"20px"} />
          </div>
        )}
      </div>

      <Modal
        open={showDoctorConsultation}
        setOpen={setShowDoctorConsultation}
        onClose={() => {
          setShowDoctorConsultation(false);
        }}
      >
        {docConsRes?.type !== "error" ? (
          <GreenVerified
            title="Consultation Scheduled"
            subText="We are pleased to confirm your report consultation. Call back would be done within 72 hours."
            css={{ padding: "20px" }}
          />
        ) : (
          <div className={styles.docCons__error}>
            <div
              className={styles.docCons__icon}
              onClick={() => setShowDoctorConsultation(false)}
            >
              <RedCrossIcon style={{ height: "100%", width: "100%" }} />
            </div>
            <div className={styles.docCons__msg}>
              <h3>There was an issue</h3>
              <p>{docConsRes?.msg}</p>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};

export default BottomInfo;
