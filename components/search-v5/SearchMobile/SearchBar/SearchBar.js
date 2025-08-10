import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { CircularProgress } from "@mui/material";

import styles from "./SearchBar.module.scss";

import { RED_PACKAGE_SEARCH } from "../../../../shared/variables";

// reusable components
import ShimmerCard from "../../../shimmerCard/shimmerCard";
import AlertSnackbar from "../../../CartV2/AlertSnackbar/AlertSnackbar";
import VoiceSearchMic from "../../SearchMobile/VoiceSearchMic/VoiceSearchMic";

// imported slices
import {
  getSearchSuggestions,
  resetSearchPackage,
  setMicRecognitionStart,
  selectMicRecognitionStart,
} from "../../../../src/slice/packageSlice";

// custom hooks
import { useBrowserType } from "../../../../customHooks";

// imported SVG's
import ArrowIcon from "../../../../assets/svg/searchArrow.svg";
import CrossIcon from "../../../../assets/svg/searchCrossIcon.svg";
import VoiceIcon from "../../../../assets/svg/red_mic.svg";

let debounceTimeout;
let voiceDebounceTimeout;

let lastTranscript = "";

const SearchBar = ({
  searchValue,
  setSearchValue,
  setData,
  setTestsList,
  handleSearchSuggestionsItemsClick,
  showSearchList,
  setShowSearchList,
}) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const browserType = useBrowserType();

  const inputRef = useRef(null);

  const recognitionRef = useRef(null);

  // states
  const [errorMessage, setErrorMessage] = useState("");
  const [showMic, setShowMic] = useState(true);
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isCategoryAvailable, setIsCategoryAvailable] = useState(false);

  const searchSuggestions = useSelector(
    (state) => state.packageSlice.searchSuggestions
  );
  const searchSuggestionsList = searchSuggestions?.results;

  const searchSuggestionsLoading = useSelector(
    (state) => state.packageSlice.searchSuggestionsLoading
  );

  const micRecognitionStart = useSelector(selectMicRecognitionStart);

  // function for dispatching getSearchSuggestions slice
  const dispatchGetSearchSuggestionsList = (searchValue = "", page = 1) => {
    dispatch(
      getSearchSuggestions({
        search: searchValue,
        page: page,
      })
    );
  };

  const handleSearchInput = (e) => {
    e.preventDefault();
    // const inputValue = e.target.value.replace(/[^'\-a-zA-Z0-9 ]/g, "");
    const inputValue = e.target.value;
    setSearchValue(inputValue);
    inputValue?.length > 0
      ? (setShowSearchList(true), setIsCategoryAvailable(false))
      : setShowSearchList(false);

    if (inputValue?.trim()?.length >= 3) {
      // google event
      window?.gtag("event", "rcl_search_data", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`,
        search_data: e?.target?.value,
        category: "web"
      });
      // Moengage Event
      window?.Moengage?.track_event("rcl_search_data", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`,
        search_data: e?.target?.value,
        category: "web"
      });
    }

    inputValue?.length === 0 &&
      (setData({
        loading: false,
        error: false,
        results: [],
        page: 0,
        count: 0,
        searchValue: "",
      }),
      setTestsList({
        next: null,
        results: [],
      }));

    // clear previous timeout to avoid multiple API calls
    clearTimeout(debounceTimeout);

    // setting a new timeout for 500 milliseconds
    debounceTimeout = setTimeout(() => {}, 500);
  };

  useEffect(() => {
    if (searchValue?.length > 0) {
      debounceTimeout = setTimeout(() => {
        dispatchGetSearchSuggestionsList(searchValue);
      }, 500);
    }
    return () => clearTimeout(debounceTimeout);
  }, [searchValue]);

  // Function to generate a unique numeric ID
  const generateUniqueId = () => {
    const timestamp = Date.now().toString(); // Convert current timestamp to string
    const randomNum = Math.floor(Math.random() * 10000).toString(); // Generate random number between 0 and 9999 and convert to string
    return timestamp + randomNum; // Concatenate timestamp and random number
  };

  // getting search results as user hits enter key
  const handleEnterPress = (e) => {
    e.preventDefault();
    const item = {
      id: generateUniqueId(),
      name: searchValue,
    };
    item?.name?.length > 0 && handleSearchSuggestionsItemsClick(item);
    !isCategoryAvailable &&
      router.push({
        pathname: "/search",
        query: {
          keyword: searchValue,
          page: 1,
        },
      });
    inputRef.current.blur();
  };

  // initialize the voice recognition
  useEffect(() => {
    let SpeechRecognition = null;

    if (typeof window !== "undefined") {
      SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
    }

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error occurred: ", event.error);
        setIsListening(false);
        if (event.error === "not-allowed") {
          setErrorMessage("Please give the microphone permissions!");
        } else if (event.error === "no-speech") {
          setErrorMessage("Didn't catch that, try speaking again");
        } else {
          setErrorMessage(event.error);
        }
      };

      // if sometime it's aborting itself then please try strictmode: false
      recognition.onend = () => {
        setIsListening(false);
        if (lastTranscript?.length === 0) {
          setErrorMessage("Didn't catch that, try speaking again");
        }
        lastTranscript = "";
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setTranscript(transcript);
        lastTranscript = transcript;
      };
    }
  }, []);

  // use start voice recognition
  const startListening = () => {
    setTranscript("");
    const recognition = recognitionRef.current;

    if (recognition) {
      recognition.start();
    }
  };

  // debounce for voice recent searches and search queries
  useEffect(() => {
    if (transcript?.length > 0) {
      voiceDebounceTimeout = setTimeout(() => {
        voiceSearchEvent(transcript);
        router.push({
          pathname: "/search",
          query: {
            keyword: transcript,
            audio: true,
            page: 1,
          },
        });

        const item = {
          id: generateUniqueId(),
          name: transcript,
        };
        item?.name?.length > 0 && handleSearchSuggestionsItemsClick(item);
      }, 500);
    }

    return () => clearTimeout(voiceDebounceTimeout);
  }, [transcript]);

  // handling voice search modal dialog
  useEffect(() => {
    if (isListening === false) {
      const recognition = recognitionRef.current;

      if (recognition) {
        recognition.stop();
      }
    }
  }, [isListening]);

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

  // recognition starts from homepage
  useEffect(() => {
    if (micRecognitionStart) {
      startListening();
      dispatch(setMicRecognitionStart(false));
    }
  }, []);

  // checking is category available in url or not
  useEffect(() => {
    if (router?.query?.category) {
      setIsCategoryAvailable(true);
    } else {
      setIsCategoryAvailable(false);
    }
  }, [router]);


    // ------------------------------------------------Events-------------------------------------------
    const searchBarClickEvent = () => {
      window?.gtag("event", "rcl_search_bar_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });
      window?.Moengage?.track_event("rcl_search_bar_click", {
        screen_name: `https://redcliffelabs.com/${router?.asPath}`
      });
    }
  
    const searchMicClickEvent = () => {
      window?.gtag("event", "rcl_mic_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });
      window?.Moengage?.track_event("rcl_mic_click", {
        screen_name: `https://redcliffelabs.com/${router?.asPath}`
      });
    }
  
    const voiceSearchEvent = (keyword) => {
      window?.gtag("event", "VoiceToText", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`,
        search_text: `${keyword}`
      });
      window?.Moengage?.track_event("VoiceToText", {
        screen_name: `https://redcliffelabs.com/${router?.asPath}`,
        search_text: `${keyword}`
      });
    }

  return (
    <div className={styles.searchBar}>
      <div
        className={`${styles.searchBar__inputArea} ${
          showSearchList && styles.searchBar__inputArea__forItems
        }`}
      >
        <div className={styles.searchBar__inputArea__left}>
          <div
            className={styles.searchBar__inputArea__left__iconContainer}
            onClick={() => {
              setSearchValue("");
              dispatch(resetSearchPackage());
              router.back();
              RED_PACKAGE_SEARCH.length = 0;
            }}
          >
            <ArrowIcon
              className={
                styles.searchBar__inputArea__left__iconContainer__arrowIcon
              }
            />
          </div>
          <form
            onSubmit={handleEnterPress}
            className={styles.searchBar__inputArea__left__form}
          >
            <input
              className={styles.searchBar__inputArea__left__form__input}
              placeholder="Search..."
              value={isCategoryAvailable ? "" : searchValue}
              onChange={handleSearchInput}
              onClick={searchBarClickEvent}
              type="text"
              onBlur={() => {
                setTimeout(() => {
                  setShowSearchList(false);
                }, 400);
              }}
              onFocus={(e) => {
                setTimeout(() => {
                  e.target.value.length > 0 && setShowSearchList(true);
                }, 100);
              }}
              ref={inputRef}
              autoFocus={router.query.inputFocus ? true : false}
            />
          </form>
        </div>

        <div className={styles.searchBar__inputArea__crossIconContainer}>
          {searchValue?.length > 0 && !isCategoryAvailable ? (
            searchSuggestionsLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <CrossIcon
                className={
                  styles.searchBar__inputArea__crossIconContainer__crossIcon
                }
                onClick={() => {
                  setSearchValue("");
                  setData({
                    loading: false,
                    error: false,
                    results: [],
                    page: 0,
                    count: 0,
                    searchValue: "",
                  });
                  setTestsList({
                    next: null,
                    results: [],
                  });
                  router?.query?.keyword && router.back();
                }}
              />
            )
          ) : (
            showMic &&
            !browserType.includes("Safari") && (
              <div className={styles.searchBar__inputArea__icon}>
                <VoiceIcon onClick={()=>{startListening(),searchMicClickEvent()}} disabled={isListening} />
              </div>
            )
          )}
        </div>
      </div>
      {showSearchList && (
        <div className={styles.searchBar__resultItems}>
          {searchSuggestionsLoading ? (
            <div className={styles.searchBar__resultItems__loading}>
              {[1, 2, 3, 4].map((val) => (
                <ShimmerCard
                  cardBorderRadius={"7px"}
                  cardHeight={"10px"}
                  cardWidth={"100%"}
                  forceShimmer={true}
                  key={val}
                />
              ))}
            </div>
          ) : searchSuggestionsList?.length > 0 ? (
            searchSuggestionsList.slice(0, 5).map((item, index) => {
              return (
                <span
                  className={styles.searchBar__resultItems__item}
                  key={index}
                  onClick={() => {
                    handleSearchSuggestionsItemsClick(item);
                    router.push({
                      pathname: "/search",
                      query: {
                        keyword: item?.name,
                        page: 1,
                      },
                    });
                  }}
                >
                  {item?.name}
                </span>
              );
            })
          ) : (
            <span className={styles.searchBar__resultItems__noItem}>
              No results found
            </span>
          )}
        </div>
      )}

      {/* Alert Snackbar */}
      {errorMessage && errorMessage !== "network" && (
        <AlertSnackbar
          message={errorMessage}
          setMessage={setErrorMessage}
          autoHideTime={4000}
        />
      )}

      <VoiceSearchMic
        openVoiceSearchModal={isListening}
        setOpenVoiceSearchModal={setIsListening}
      />
    </div>
  );
};

export default SearchBar;
