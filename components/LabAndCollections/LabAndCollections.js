import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import styles from "./LabAndCollections.module.css";
import Header from "../Header";
import MobileTitleBarV2 from "../MobileTitleBarV2";
import SearchIcon from "../../assets/svg/SearchIcon.svg";
import LocationLabCollection from "../../assets/svg/LocationLabCollection.svg";
import axios from "axios";
import { PrefixApiBeta } from "../../src/slice/PrefixApi";
import LCCShimmerCard from "./LCCShimmerCard";
import { RED_LAB_NETWORK } from "../../shared/variables";
import LCCCard from "./LCCCard";
import { useDeviceType } from "../../customHooks";
import Footer from "../Footer";
import AlertSnackbar from "../CartV2/AlertSnackbar/AlertSnackbar";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Loader from "../Loader/Loader";
import Head from "next/head";
import CrossIcon from "../../assets/svg/labcc-cross-icon.svg";
import { getCity } from "../../src/slice/citySlice";

let labNetworkcontroller = null;
let count = null;

let geolocationActive = false;

const LabAndCollections = () => {
  const router = useRouter();
  const deviceType = useDeviceType();
  const loader = useRef(null);

  // states
  const [search, setSearch] = useState("");
  const [fetchData, setFetchData] = useState([]);
  const [page, setPage] = useState(1);
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [initialized, setInitialized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [nearmeToggle, setNearmeToggle] = useState(false);
  const [pasted, setPasted] = useState(false);

  const city = useSelector(getCity);

  const handlePageChange = (event, value) => {
    setPage(value);
    scroll(0, 0);
  };

  const fetchLabsAndCollection = (
    search = "",
    lat = "",
    lng = "",
    page = 1
  ) => {
    if (deviceType === "mobile") {
      setLoading(false);
    } else {
      setLoading(true);
    }

    let url = `${PrefixApiBeta}core/labccs/`;

    // Add page query param
    url += `?page=${page}`;

    // Add search query param if search term exists
    if (search) {
      url += `&search=${search}`;
      setNearmeToggle(false);
    }

    // Add latitude and longitude query params if position exists
    if (lat && lng) {
      url += `&latitude=${lat}&longitude=${lng}`;
      setNearmeToggle(true);
    }

    // Abort any existing request
    if (labNetworkcontroller) {
      labNetworkcontroller.abort();
    }

    labNetworkcontroller = new AbortController();
    RED_LAB_NETWORK.loading = true;

    // Fetch the data using axios
    axios
      .get(url, { signal: labNetworkcontroller.signal })
      .then((result) => {
        if (deviceType === "mobile" && page !== 1) {
          setFetchData((prev) => [...prev, ...result.data.results]);
        } else {
          setFetchData(result.data.results);
        }
        count = result.data.count;
      })
      .catch((err) => {
        console.log(err, err.name, err.message, err.code);
      })
      .finally(() => {
        RED_LAB_NETWORK.loading = false;
        labNetworkcontroller = null;
        setLoading(false);
      });
  };

  const getLatLong = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lng = position.coords.longitude;
          const lat = position.coords.latitude;
          setLatitude(lat);
          setLongitude(lng);
          setPage(1);
          setSearch("");
          setNearmeToggle(true);
          geolocationActive = true;
          if (lat && lng) {
            fetchLabsAndCollection("", lat, lng);
          }
        },
        (error) => {
          console.log(error, "positionError");
          setErrorMessage(
            "Please grant location permission to find labs near you."
          );
          setNearmeToggle(false);
          geolocationActive = false;
        }
      );
    } else {
      console.log("Geolocation is not supported by this browser.");
      setErrorMessage("Location Services not supported");
    }
  };

  // for page change api call
  useEffect(() => {
    initialized &&
      fetchLabsAndCollection(
        search,
        nearmeToggle ? latitude : "",
        nearmeToggle ? longitude : "",
        page
      );
  }, [page]);

  // for creating empty array and filling new data
  useEffect(() => {
    if (initialized) {
      if (RED_LAB_NETWORK.timeoutID) {
        clearTimeout(RED_LAB_NETWORK.timeoutID);
        RED_LAB_NETWORK.timeoutID = "";
      }

      let id = "";

      // Check if search is not empty before adding labcc_keyword to the URL
      const searchQueryParam = search ? { labcc_keyword: search } : {};

      router.replace({
        pathname: "/lab-centre-network",
        query: searchQueryParam,
      });

      id = setTimeout(() => {
        if (search.length > 0) {
          setLatitude("");
          setLoading("");
          geolocationActive = false;
          setNearmeToggle(false);
          fetchLabsAndCollection(search, "", "");
        }
      }, 1000);

      if (!geolocationActive) {
        if (search.length === 0) {
          fetchLabsAndCollection("", "", "");
        }
      }

      RED_LAB_NETWORK.timeoutID = id;
    }
  }, [search]);

  // updating search value from the router
  useEffect(() => {
    if (initialized) {
      const urlSearchValue = router?.query?.labcc_keyword ?? "";
      setSearch(urlSearchValue);
    }
  }, [router?.query]);

  useEffect(() => {
    if (initialized) setSearch(city);
  }, [city]);

  useEffect(() => {
    setInitialized(true);
    let searchParams = new URLSearchParams(document.location.search);
    let URLLabccKeywordCityPage = searchParams.get("labcc_keyword");

    if (!URLLabccKeywordCityPage) {
      if (navigator.permissions) {
        navigator.permissions.query({ name: "geolocation" }).then((result) => {
          if (result.state !== "denied") {
            getLatLong();
            geolocationActive = true;
          }
          if (result.state === "denied" || result.state === "prompt") {
            fetchLabsAndCollection("");
          }
        });
      }
    } else {
      setSearch(URLLabccKeywordCityPage);
    }

    // Intersection Observer to fetch Data in Mobile
    let observer = null;
    if (loader.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting && !RED_LAB_NETWORK.loading) {
            RED_LAB_NETWORK.loading = true;
            setPage((page) => {
              if (page * 9 < count) return page + 1;
              return page;
            });
          }
        },
        {
          root: null,
          threshold: 1,
          rootMargin: "0px 0px 100px 0px",
        }
      );
      observer.observe(loader.current);
    }

    return () => {
      observer?.disconnect(loader.current);
    };
  }, []);

  return (
    <>
      <Head>
        <title>Our labs and Network - Redcliffe Labs</title>

        <meta
          name="description"
          content="Redcliffe Labs is the leading diagnostic network in India, with over 2000 collection centers and 80+ Labs across the country. We provide reliable & affordable diagnostic services."
        />

        <link
          rel="canonical"
          href={`https://redcliffelabs.com/lab-centre-network`}
        />
      </Head>

      {deviceType !== "mobile" ? <Header /> : null}

      <section className={`${styles.container}`}>
        <MobileTitleBarV2 title={"Lab Locations"} />
        <div className={styles.search_main_wrapper}>
          <div className={styles.search_wrapper}>
            <SearchIcon />
            <input
              type="text"
              placeholder="Search lab, city..."
              value={search}
              onChange={(e) => {
                !pasted && setSearch(e.target.value);
                setPasted(false);
                geolocationActive = false;
              }}
              onPaste={(e) => {
                const pastedValue = e.clipboardData.getData("text/plain");
                setPasted(true);
                setSearch(pastedValue);
              }}
            />
            {search?.length > 0 ? (
              <CrossIcon
                className={styles.cross_icon}
                onClick={() => setSearch("")}
              />
            ) : null}
          </div>
          <button
            className={styles.near_me}
            onClick={() => {
              if (!nearmeToggle) {
                getLatLong();
              } else {
                fetchLabsAndCollection("");
                setNearmeToggle(false);
                geolocationActive = false;
                setPage(1);
              }
            }}
            style={{
              background: nearmeToggle
                ? " linear-gradient(223.23deg, #FFFFFF -39.74%, #DBF5F9 94.44%)"
                : "#f5f5f5",
            }}
          >
            <LocationLabCollection />
            <p className={styles.common2}>near me</p>
          </button>
        </div>

        {loading ? (
          <>
            <Loader />
          </>
        ) : (
          <>
            <div className={styles.content_wrapper}>
              <span className={styles.search_data_heading}>
                {count !== 0
                  ? "Showing Total " +
                    (count ?? "") +
                    " Labs and Collection Centres"
                  : ""}
              </span>
              {count !== 0 ? (
                <div className={styles.cards_main_wrapper}>
                  {fetchData &&
                    fetchData.length > 0 &&
                    fetchData.map((data) => {
                      return <LCCCard data={data} key={data?.id} />;
                    })}
                </div>
              ) : (
                <>
                  <span className={styles.search_data_heading}>
                    No Common Labs and Collection Centres Found
                  </span>
                </>
              )}

              <div className={styles.shimmerCardsContainer}>
                {deviceType === "mobile" ? (
                  <>{fetchData?.length < count && <LCCShimmerCard />}</>
                ) : null}
              </div>
            </div>
          </>
        )}

        <div id="section__bottom" ref={loader} className={styles.empty_div} />

        {count > 0 && !loading && (
          <Stack spacing={2}>
            <Pagination
              count={Math.ceil(count / 9)}
              variant="outlined"
              shape="rounded"
              page={page}
              onChange={handlePageChange}
              className={styles.pagination}
              size="large"
            />
          </Stack>
        )}

        <AlertSnackbar
          message={errorMessage}
          setMessage={setErrorMessage}
          id={"reportCopied"}
          autoHideTime={4000}
        />
      </section>
      {deviceType !== "mobile" ? <Footer /> : null}
    </>
  );
};

export default LabAndCollections;
