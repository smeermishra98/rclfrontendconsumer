import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { ripple } from "../../../shared/utils";

// custom hooks
import { useBrowserType } from "../../../customHooks";

import Search from "assets/svg/search_rewamp_icon.svg";
import VoiceIcon from "assets/svg/red_mic.svg";
import styles from "./TopSection.module.scss";

import { setMicRecognitionStart } from "../../../src/slice/packageSlice";

const TopSectionSearchMobile = () => {
  const dispatch = useDispatch();
  const browserType = useBrowserType();

  const [showMic, setShowMic] = useState(true);

  const handleMicClick = () => {
    dispatch(setMicRecognitionStart(true));
  };

  // checking browser support
  useEffect(() => {
    const isSpeechRecognitionSupported = () => {
      if (typeof window === "undefined") {
        return false;
      }

      return (
        "SpeechRecognition" in window ||
        "webkitSpeechRecognition" in window ||
        "mozSpeechRecognition" in window ||
        "msSpeechRecognition" in window
      );
    };

    if (isSpeechRecognitionSupported()) {
      setShowMic(true);
    } else {
      setShowMic(false);
    }
  }, []);

  const searchOptions = ["Tests", "Packages", "Full Body Checkup"];
  const [currentSearchIndex, setCurrentSearchIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSearchIndex(
        (prevIndex) => (prevIndex + 1) % searchOptions.length
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    // eslint-disable-next-line @next/next/link-passhref
    <Link
      className={styles.banner__input}
      href={{ pathname: "/search", query: { inputFocus: true } }}
      onClick={(e) => ripple(e, 250)}
    >
      <Search />
      <p>Search</p>
      <div className={styles.banner__input__carousel}>
        {searchOptions.map((searchOption, index) => {
          return (
            <span
              key={index}
              className={`${styles.banner__input__carousel__item} ${
                index === currentSearchIndex ? styles.active : ""
              }`}
              style={{
                top: `${(index - currentSearchIndex) * 100}%`,
              }}
            >
              {searchOption}
            </span>
          );
        })}
      </div>
      {showMic && !browserType.includes("Safari") && (
        <div className={styles.banner__input__icon} onClick={handleMicClick}>
          <VoiceIcon className={styles.banner__input__icon__mic} />
        </div>
      )}
    </Link>
  );
};

export default TopSectionSearchMobile;
