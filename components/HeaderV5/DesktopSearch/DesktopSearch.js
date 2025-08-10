import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";

import { CircularProgress } from "@mui/material";
import {
  getSearchSuggestions,
  resetSearchSuggestions,
  setMicRecognitionStart,
  selectMicRecognitionStart,
} from "../../../src/slice/packageSlice";

// custom hooks
import { useBrowserType } from "../../../customHooks";

// imported SVG's
import Search from "assets/svg/search_rewamp_icon.svg";
import CrossIcon from "assets/svg/searchCrossIconDesktop.svg";
import VoiceIcon from "assets/svg/red_mic.svg";

import styles from "./DesktopSearch.module.css";

import SearchSuggestions from "../../search-v5/SearchDesktop/SearchSuggestions/SearchSuggestions";
import VoiceSearchMic from "../../search-v5/SearchMobile/VoiceSearchMic/VoiceSearchMic";
import AlertSnackbar from "../../CartV2/AlertSnackbar/AlertSnackbar";

let debounceTimeout;
let voiceDebounceTimeout;

let lastTranscript = "";

const DesktopSearch = ({ id, combinedData }) => {
  const { setData, setTestsList } = combinedData || {};

  const dispatch = useDispatch();
  const router = useRouter();
  const browserType = useBrowserType();

  const inputRef = useRef(null);

  const recognitionRef = useRef(null);

  // states
  const [showSearchList, setShowSearchList] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [recentSearchesList, setRecentSearchesList] = useState([]);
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

  // setting search value from the router
  const { category, keyword } = router?.query;

  // function for dispatching getSearchSuggestions slice
  const dispatchGetSearchSuggestionsList = (searchValue = "", page = 1) => {
    dispatch(
      getSearchSuggestions({
        search: searchValue,
        page: page,
      })
    );
  };

  // things that will run only once
  useEffect(() => {
    setRecentSearchesList(
      JSON.parse(localStorage.getItem("recentSearches")) ?? []
    );
  }, []);

  // updating search value from the router
  useEffect(() => {
    const searchValue = category ?? keyword ?? "";
    setSearchValue(searchValue);
  }, [router]);

  const handleSearchInput = (e) => {
    e.preventDefault();

    // const inputValue = e.target.value.replace(/[^'a-zA-Z0-9 ]/g, "");
    const inputValue = e.target.value;
    setSearchValue(inputValue);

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

    if (inputValue.length === 0) {
      dispatch(resetSearchSuggestions());
      setSearchValue("");

      if (typeof setData === "function") {
        setData({
          loading: false,
          error: false,
          results: [],
          page: 0,
          count: 0,
          searchValue: "",
        });
        setTestsList({
          count:0,
          next: null,
          results: [],
        });
      }

      const newPath = router.pathname === "/" ? "/" : "/search";
      router.replace(newPath);
    } else {
      setIsCategoryAvailable(false);
    }
  };

  useEffect(() => {
    if (searchValue?.length > 0) {
      debounceTimeout = setTimeout(() => {
        dispatchGetSearchSuggestionsList(searchValue);
      }, 500);
    }
    return () => clearTimeout(debounceTimeout);
  }, [searchValue]);

  // creating recent searches
  const handleSearchSuggestionsItemsClick = (item) => {
    let recentSearches = [];
    recentSearches = JSON.parse(localStorage.getItem("recentSearches")) ?? [];
    recentSearches = recentSearches.filter(
      (data) => data.id !== item.id && data.name !== item.name
    );
    recentSearches.unshift({ id: item.id, name: item.name });
    recentSearches.slice(0, 5);
    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
    setRecentSearchesList([...recentSearches]);
  };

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
    if (searchValue.length > 0) {
      handleSearchSuggestionsItemsClick(item);
      !isCategoryAvailable &&
        router.push({
          pathname: "/search",
          query: {
            keyword: searchValue,
            page: 1,
          },
        });
    }
    inputRef.current.blur();
  };

  // *----- voice search functionality ------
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
    <div className={styles.search} id={id}>
      <div
        className={`${styles.search__inputBox} ${
          showSearchList ? styles.search__inputBox__focused : ""
        }`}
      >
        {id === "desktop-top-section" || id === "desktop-header" ? (
          <Search />
        ) : null}
        <form onSubmit={handleEnterPress}>
          <input
            type="text"
            placeholder="Search Tests"
            value={isCategoryAvailable ? "" : searchValue}
            onChange={handleSearchInput}
            onClick={searchBarClickEvent}
            onBlur={() => {
              setTimeout(() => {
                setShowSearchList(false);
              }, 400);
            }}
            onFocus={(e) => {
              setTimeout(() => {
                setShowSearchList(true);
              }, 100);
              e.target.value?.length === 0 &&
                dispatch(resetSearchSuggestions());
            }}
            ref={inputRef}
          />
        </form>

        <div className={styles.search__inputBox__crossIconContainer}>
          {searchValue?.length > 0 && !isCategoryAvailable ? (
            searchSuggestionsLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <CrossIcon
                className={
                  styles.search__inputBox__crossIconContainer__crossIcon
                }
                onClick={() => {
                  setSearchValue("");
                  typeof setData === "function" &&
                    setData({
                      loading: false,
                      error: false,
                      results: [],
                      page: 0,
                      count: 0,
                      searchValue: "",
                    });
                  typeof setTestsList === "function" &&
                    setTestsList({
                      count:0,
                      next: null,
                      results: [],
                    });
                  router.pathname === "/"
                    ? router.replace("/")
                    : router.replace("/search");
                }}
              />
            )
          ) : (
            showMic &&
            browserType !== "Safari" && (
              <VoiceIcon onClick={()=>{startListening(),searchMicClickEvent()}} disabled={isListening} />
            )
          )}
        </div>
      </div>

      {showSearchList && (
        <div className={styles.search__suggestions}>
          <SearchSuggestions
            searchSuggestionsList={searchSuggestionsList}
            searchSuggestionsLoading={searchSuggestionsLoading}
            handleSearchSuggestionsItemsClick={
              handleSearchSuggestionsItemsClick
            }
            recentSearchesList={recentSearchesList}
            setSearchValue={setSearchValue}
            searchValue={searchValue}
          />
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

export default DesktopSearch;
