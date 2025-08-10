import React, { useEffect, useState } from "react";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import * as styles from "./BookingSlide.module.css";
import SelectionDrawer from "./SelectionDrawer";
import PatientForm from "./PatientForm";
import AddressForm from "./AddressForm";
import {
  getAddresses,
  getMembers,
  getCart,
  addMemberToPackage,
} from "../../src/slice/BookingSlice";
import { getFamilyCartData } from "../../src/slice/CartPageSlice";
import { useDispatch, useSelector } from "react-redux";

const BookingSlide = (props) => {
  const userDetails = useSelector(
    (state) => state.loginPageSlice.selectUserDetails
  );

  const [patientform, setPatientform] = useState(false);
  const [addrform, setAddrform] = useState(false);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [bookingAddr, setBookingAddr] = useState("");
  const dispatch = useDispatch();
  const [isedit, setIsedit] = useState(false);
  const [isMapped, setIsMapped] = useState(false);
  const [editAddress, setEditAddress] = useState(false);
  const [addr, setAddr] = useState("");
  const [mem, setMem] = useState("");
  const citySel = useSelector((state) => state.city.citySelect);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = { token: user?.token, city: citySel == undefined ? "" : citySel };
    if (user && user?.token) {

      dispatch(getAddresses(data)); // need to
      dispatch(getCart(data));
      dispatch(getFamilyCartData(data));
      dispatch(getMembers(data));
    }
  }, [userDetails]);


  const familyCartList = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );

  const members = useSelector((state) => state.BookingSlice.members);
  const userAddresses = useSelector((state) => state.BookingSlice.addresses);
  const cartData = useSelector((state) => state.BookingSlice.cartData);
  const [screenwidth, setScreenwidth] = useState("");
  useEffect(() => {
    setScreenwidth(screen.width);
  }, []);

  const handleCloseSlider = () => {
    const prod =
      cartData?.length > 0 &&
      cartData[0].product.find((x) => x.package.id == props?.bookingPackId);

    if (
      familyCartList &&
      familyCartList?.find(
        (x) => x.product.package.id == props?.bookingPackId?.id
      ) != null
    ) {
      props.close();
    } else {
      setTimeout(() => {
        props.close();
      }, 400);
    }
  };
  return (
    <SwipeableDrawer
      open={props.open}
      onClose={() => {
        setAddrform(false);
        setPatientform(false);
        setSelectedMembers([]);
        setTimeout(() => {
          props.close();
        }, 300);
      }}
      anchor={ screenwidth < 720?'bottom':'right'}
      sx={
        screenwidth < 720
          ? {
              "& .MuiPaper-root": {
                width: "100%",
                height:"80%",
                bottom:"0",
                top:"auto",
                borderRadius:"10px 10px 0 0"
              },
              '.MuiDrawer-root > .MuiPaper-root': {
                height: `calc(50%)`,
                overflow: 'visible',
              },
            }
          : null
      }
    >
      <div className={styles.drawer}>
        <div className={styles.tipContainer}>
          <div className={styles.sliderTip}></div>
        </div>
        {patientform ? (
          <PatientForm
            setPatientform={setPatientform}
            isedit={isedit}
            mem={mem}
          />
        ) : addrform ? (
          <AddressForm
            setAddrform={setAddrform}
            editAddress={editAddress}
            addr={addr}
          />
        ) : (
        <>        
          {/* <div className={styles.getStarted}>
            <div className={styles.head}>
            <AiOutlineLeft onClick={handleCloseSlider}/>
            Get Started
            </div>  
          </div> */}
          <SelectionDrawer
            close={handleCloseSlider}
            setPatientform={setPatientform}
            setAddrform={setAddrform}
            bookingPackPrice={props.bookingPackPrice}
            bookingPackName={props.bookingPackName}
            members={members}
            addresses={userAddresses}
            selectedMembers={selectedMembers}
            setSelectedMembers={setSelectedMembers}
            setIsedit={setIsedit}
            setMem={setMem}
            bookingAddr={bookingAddr}
            setBookingAddr={setBookingAddr}
            familyCartList={familyCartList}
            cartData={cartData}
            bookingPackId={props?.bookingPackId}
            addMemberToPackage={addMemberToPackage}
            setIsMapped={setIsMapped}
            isMapped={isMapped}
            setEditAddress={setEditAddress}
            isBookNow={props.isBookNow}
            setAddr={setAddr}
            selAddr={props?.selAddr}
            changeMem={props?.changeMem}
          />
          </>
        )}
      </div>
      
    </SwipeableDrawer>
  );
};

export default BookingSlide;
