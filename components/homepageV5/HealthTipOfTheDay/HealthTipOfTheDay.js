import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import styles from "./HealthTipOfTheDay.module.css";
import YellowLightBulbIcon from "../../../assets/svg/yellow-light-icon.svg";
import NotificationIcon from "../../../assets/svg/notification-icon.svg";
import ThumbUpUnFilled from "../../../assets/svg/thumb_up_unfilled.svg";
import ThumbDownUnFilled from "../../../assets/svg/thumb_down_unfilled.svg";
import AlertSnackbar from "../../CartV2/AlertSnackbar/AlertSnackbar";
import axios from "axios";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import { getCookie } from "../../../shared/utils/getCookie";

const HealthTipOfTheDay = () => {
  const [message, setMessage] = useState("");
  const [like, setLike] = useState(0);
  const [tipData, setTipData] = useState({ tip: "", tipId: "" });
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const token = userDetails?.user?.token;

  // Destructure tip and tipId from the tipData object
  const { tip, tipId } = tipData;

  const handleLikeButtons = (action) => {
    if (action === like) {
      setLike(0);
      localStorage.setItem("health_tip_like_status", "0");
    } else {
      setLike(action);
      localStorage.setItem("health_tip_like_status", action.toString());
    }

    // adding gtag
    if (action === 1) {
      gtag("event", "tip_upvote", {
        tip_id: tipId,
      });
    } else if (action === -1) {
      gtag("event", "tip_downvote", {
        tip_id: tipId,
      });
    }
  };

  const handleNotificationClick = () => {
    setMessage(
      "Disclaimer : The following health tip is provided for general informational purposes only and should not be considered as medical advice"
    );
  };

  // Function to get the time remaining until midnight
  const getTimeRemainingUntilMidnight = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    return Math.floor(tomorrow.getTime() - Date.now());
  };

  const getHealthTip = async () => {
    try {
      let url = `${PrefixApi}blog/health-tip/`;

      const headers = {};

      // Check if the user is logged in and has a token
      if (token) {
        headers.Authorization = `Token ${token}`;
      }

      let response = await axios.get(url, {
        headers: headers,
      });

      response.data.tip = response.data.tip.replaceAll(";", "..");

      document.cookie = `health_tip=${JSON.stringify(
        response.data
      )}; max-age=${Math.ceil(getTimeRemainingUntilMidnight() / 1000)}`;
      setTipData(response.data);
      setLike(0);
      localStorage.removeItem("health_tip_like_status");
    } catch (error) {
      console.log("Failed to fetch the health tip.", error);
    }
  };

  useEffect(() => {
    const healthTipCookie = getCookie("health_tip");
    if (!healthTipCookie) {
      getHealthTip();
    } else {
      let healthTipObj;
      try {
        healthTipObj = JSON.parse(healthTipCookie); // converting cookieString into JSON
        healthTipObj.tip = healthTipObj.tip.replaceAll("..", ";");
        setTipData(healthTipObj);
      } catch (err) {
        console.log(err, "Failed to parse health tip");
        getHealthTip();
      }

      // Check if there are any previous like/dislike preferences in localStorage
      const storedLikeStatus =
        parseInt(localStorage.getItem("health_tip_like_status")) || 0;
      setLike(storedLikeStatus);
    }
  }, []);

  return (
    <section className={styles.main_wrapper}>
      <div className={styles.heading_wrapper}>
        <YellowLightBulbIcon className={styles.light_icon} />
        <h2>Health Tip of the Day!</h2>
        <NotificationIcon
          className={styles.notification_icon}
          onClick={handleNotificationClick}
        />
      </div>
      <p className={styles.healthtip_data}>{tip}</p>
      <div className={styles.rating_wrapper}>
        <ThumbUpUnFilled
          onClick={() => handleLikeButtons(1)}
          style={{ fill: like === 1 ? "#0e3f6c" : "" }}
        />
        <ThumbDownUnFilled
          onClick={() => handleLikeButtons(-1)}
          style={{ fill: like === -1 ? "#0e3f6c" : "" }}
        />
      </div>

      <AlertSnackbar
        message={message}
        setMessage={setMessage}
        autoHideTime={6000}
      />
    </section>
  );
};

export default HealthTipOfTheDay;
