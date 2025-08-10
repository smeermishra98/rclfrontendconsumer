import React, { useEffect, useRef, useState } from "react"
import { useSelector, useDispatch } from "react-redux";
import { Chip, CircularProgress } from "@mui/material";

import { getCity } from "../../../src/slice/citySlice";

import SearchPackageCard from "./searchPackageCard";
import SearchPackageCardShimmer from "./searchPackageCardShimmer"

import DisabledByDefaultSharpIcon from '@mui/icons-material/DisabledByDefaultSharp';
import styles from "./searchPackages.module.css"
import styles2 from "./searchMobile.module.css"

import { RED_PACKAGE_SEARCH } from "../../../shared/variables"
import { useCart } from "../../../src/providers/cart";

const SearchPackages = ({ cumulativePackageList, setCumulativePackageList, setPage }) => {
  const dispatch = useDispatch()
  const selectedPackagesRef = useRef(null);

  const [packageToDeleteId, setPackageToDeleteId] = useState("")

  const packageLoading = useSelector((state) => state.packageSlice.searchPackagesLoading);
  const packageListObj = useSelector((state) => state.packageSlice.searchPackages);
  const packageList = packageListObj?.results ?? [];

  const deleteCartState = useSelector((state) => state.BookingSlice.deleteCartState);
  const cartLoading = useSelector((state) => state.BookingSlice.cartLoading);

  const city = useSelector(getCity);
  const {removePackageFromCart, cart:cartArray} = useCart();

  RED_PACKAGE_SEARCH.count = packageListObj?.count;
  RED_PACKAGE_SEARCH.length = cumulativePackageList.length;

  const infiniteScroll = () => {


    if (window.innerHeight + window.pageYOffset >= document.body.offsetHeight - 300 &&
      (RED_PACKAGE_SEARCH.count > RED_PACKAGE_SEARCH.length) && !RED_PACKAGE_SEARCH.loading) {
      RED_PACKAGE_SEARCH.loading = true
      setPage((page) => (page + 1));
    }
  }

  // useEffect(() => {
  //   if (selectedPackagesRef.current)
  //     selectedPackagesRef.current.scrollLeft = selectedPackagesRef.current.scrollWidth
  // }, [cartArray])

  useEffect(() => {
    window.addEventListener('scroll', infiniteScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener('scroll', infiniteScroll);
    }
  }, [])

  useEffect(() => {
    if (!packageLoading)
      RED_PACKAGE_SEARCH.loading = packageLoading;
  }, [packageLoading])

  useEffect(() => {


    packageList.length && setCumulativePackageList([...cumulativePackageList, ...packageList]);
  }, [packageList])

  useEffect(() => {
    if (deleteCartState !== "loading" && !cartLoading && packageToDeleteId) {
      setPackageToDeleteId("");
    }
  }, [deleteCartState, cartLoading])

  return (
    <>
      {/* Selected Packages List */}
      {cartArray && cartArray.length ?
        <>
          <div
            className={styles.selectedPackageContainer}
            ref={selectedPackagesRef}
          >
            {cartArray.map(({product: pack}, index) => {
              return (
                <Chip
                  key={pack.package.name}
                  label={pack.package.name}
                  variant="outlined"
                  size="small"
                  onDelete={() => removePackageFromCart(pack.id, pack.package.id)}
                  className={styles.selectedPackage}
                  deleteIcon={
                    (packageToDeleteId === pack.package.id && (deleteCartState === "loading" || cartLoading))
                      ? <CircularProgress size="12px" thickness={8} />
                      : <DisabledByDefaultSharpIcon className={styles.selectedPackageDeleteIcon} />
                  }
                  sx={{
                    '& .MuiChip-label': {
                      marginRight: '0.5rem !important',
                      maxWidth: '22rem !important',
                    },
                  }}
                />
              )
            })}
          </div>
          <hr className={styles2.divider} />
        </>
        : null
      }
      {/* ---------End Selected Packages List-----------*/}

      <div className={styles.searchPackages} style={{ marginBottom: cartArray?.length ? "7rem" : "" }}>
        <span className={styles.searchPackagesHeading}>
          {packageListObj?.count !== 0 ?
            "Showing " + (packageListObj?.count ?? "") + " Products"
            : "No Common Package Found"
          }
        </span>
        <div className={styles.packagesContainer}>
          {cumulativePackageList.map((pack, index) => (
            <SearchPackageCard
              key={pack.id + " " + index}
              packDetails={pack}
              isInCart={cartArray.find(({product: packIncart}) => packIncart.package.id === pack.id)}
            />
          ))}
        </div>
        <div className={styles.shimmerCardsContainer}>
          {(packageLoading || cumulativePackageList.length < packageListObj?.count) && [1, 2, 3, 4].map((val) => (
            <SearchPackageCardShimmer key={val} />
          ))}
        </div>
      </div>
    </>
  )
}

export default SearchPackages;