import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PlaceIcon from '@mui/icons-material/Place';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { getCity } from "../../../src/slice/citySlice";
import { setloginSliderstate } from "../../../src/slice/LoginPageSlice";
import { selectSelectedAddress } from "../../../src/slice/userSlice";
import dynamic from "next/dynamic";
import styles from "./cityAndAddress.module.css"
import BackdropLoader from "../../backdropLoader/backdropLoader";
import { ripple } from "../../../shared/utils";
import { useRouter } from "next/router";
import { useCart } from "../../../src/providers/cart"

const CitySelectDrawer = dynamic(() => import("../../citySelectionDrawer/citySelectionDrawer"), { loading: () => <BackdropLoader />, ssr: false })
const AddressAddSelectDrawer = dynamic(() => import("../../addressAddSelect/addressAddSelectDrawer"), { loading: () => <BackdropLoader />, ssr: false })

const CityAndAddress = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { setErrorMessage } = useCart();

  const city = useSelector(getCity)

  //'undefined' SIGNIFY THAT CITY DRAWER IS NOT CALLED YET
  const [openCitySelectDrawer, setOpenCitySelectDrawer] = useState(undefined);
  const [openAddressDrawer, setOpenAddressDrawer] = useState(undefined);

  const userDetails = useSelector((state) => state.loginPageSlice.userDetails)
  const addresses = useSelector((state) => state.BookingSlice.addresses);
  const selectedAddress = useSelector(selectSelectedAddress)

  // useEffect(() => {
  //   if (userDetails?.user?.token && addresses && addresses.length === 0)
  //     dispatch(getAddresses({ token: userDetails.user.token }))
  // }, [userDetails])

  // useEffect(() => {
  //   if (addresses && addresses?.length) {
  //     const filteredAddresses = addresses.filter((address) =>
  //       (address?.latitude && address?.longitude) ? true : false
  //     );

  //     if (!selectedAddress)
  //       dispatch(setSelectedAddress(filteredAddresses[0]))
  //     else {
  //       filteredAddresses.forEach(address => {
  //         if (selectedAddress.id === address.id)
  //           dispatch(setSelectedAddress(address))
  //       });
  //     }
  //   }
  // }, [addresses])

  const cityClickHandler = (e) => {
    ripple(e, 250);
    if (router.pathname === '/checkout' && selectedAddress) {
      setErrorMessage("Change Address to Change City")
    } else {
      setOpenCitySelectDrawer(true)
    }
  }

  const addressClickHandler = () => {
    if (userDetails?.user?.token) {
      setOpenAddressDrawer(true);
    } else {

      dispatch(setloginSliderstate(true));
    }
  }

  return (
    <>
      <div className={styles.cont}>
        <div onClick={cityClickHandler} className={styles.cityCont}>
          <PlaceIcon className={styles.locIcon} />
          <span className={styles.cityName}>{city && city.replaceAll('_', ' ')}</span>
          <KeyboardArrowDownIcon className={styles.arrowDown} />
        </div>
        {/* <div
          // onClick={addressClickHandler}
          className={styles.addCont}
          style={{ display: selectedAddress ? "inline" : "flex" }}
        >
          {selectedAddress ? (
            (selectedAddress.house_number ?? "")
            + ", " + (selectedAddress.address_line2 ?? "")
            + ", " + (selectedAddress.street_name ?? "")
            + ", " + (selectedAddress.address_line1 ?? "")
          ) : (
            null
            // <>
            //   <AddIcon className={styles.addIcon} />
            //   <span className={styles.addAddress}>Add Address</span>
            // </>
          )}
        </div> */}
      </div>
      {(openCitySelectDrawer === true || openCitySelectDrawer === false) && //OR openCitySelectDrawer !== undefined
        <CitySelectDrawer open={openCitySelectDrawer} setOpen={setOpenCitySelectDrawer} />}
      {(openAddressDrawer === true || openAddressDrawer === false) &&
        <AddressAddSelectDrawer
          open={openAddressDrawer}
          setOpen={setOpenAddressDrawer}

          // Temporary Props (for Old Flow)
          address={selectedAddress ? null : {}}
        //-------------End------------
        />
      }
    </>
  )
}

export default CityAndAddress;