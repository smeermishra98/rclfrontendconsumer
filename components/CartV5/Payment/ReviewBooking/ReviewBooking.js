import { useState,useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useCart } from '../../../../src/providers/cart';
import { useDeviceType } from '../../../../customHooks';

import { SwipeableDrawer } from '@mui/material';
import AddEditMemberDrawerV5 from '../../../AddEditMemberV5/AddEditMemberDrawerV5';

import { selectMembers, selectSelectedAddress } from '../../../../src/slice/userSlice';

import { getDrawerBorderRadius, getDrawerHeight, getDrawerAnchor, ripple, getFormattedDate, showPackagePrice } from '../../../../shared/utils';
import { RED_CART_V5_MESSAGES } from '../../../../shared/variables';

import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import EditIcon from "../../../../assets/svg/edit.svg";
import { RxCross2 } from "react-icons/rx";
import styles from "./ReviewBooking.module.css"

const ReviewBookingDetails = ({ setOpenReviewDrawer }) => {
  const { cart, collectionDate, collectionSlot } = useCart()
  const selectedAddress = useSelector(selectSelectedAddress)
  const members = useSelector(selectMembers);
  const [memberToEdit, setMemberToEdit] = useState(null);
  const [sortedMembers, setSortedMembers] = useState([]);

    //Member sorting added to review booking
    useEffect(() => {
      let sortedMemberList = localStorage?.getItem("selectedMemberSorting")?.split(",").map(memberid => parseInt(memberid)) ?? [];
      let finalMembers = [];
      if (sortedMemberList?.length > 0) {
        let mainMember = members?.find((member) => { return member?.id === sortedMemberList[0] });
        finalMembers.push(mainMember);
        sortedMemberList?.slice(1).map((memberid) => {
          let tempMember = members.find((member) => { return member?.id === memberid });
          tempMember && finalMembers.push(tempMember);
        });
        if (members?.length > sortedMemberList?.length) {
          members?.forEach((member) => { !sortedMemberList?.includes(member?.id) ? finalMembers.push(member) : null });
        }
      }
      setSortedMembers([...finalMembers]);
    }, [members]);

  const isPatientSelected = (memberDetails) => {
    let res = false;
    for (let index = 0; index < cart.length; index++) {
      const cartItem = cart[index];
      if (cartItem?.members?.some((member) => member?.id === memberDetails?.id)) {
        res = true;
        break;
      }
    }
    return res;
  }

  const getPackagesSelectedForPatient = (memberDetails) => {
    let packages = [];
    cart.forEach((cartItem) => {
      if (cartItem?.members?.some((member) => member?.id === memberDetails?.id))
        packages.push({ ...cartItem.product.package });
    })
    return packages;
  }

  const closeHandler = () => {
    setOpenReviewDrawer(false);
  }

  const addressEditHandler = () => {
    window.history.go(-1);
  }

  const slotEditHandler = () => {
    RED_CART_V5_MESSAGES.slot_change = true;
    window.history.go(-1);
  }

  const memberEditHandler = (member) => {
    // setMemberToEdit(member)
    window.history.go(-2);

  }

  const testsEditHandler = (e) => {
    ripple(e, 250)
    window.history.go(-3);
  }

  return (
    <>
      <div className={styles.cont}>
        <div className={styles.headCont}>
          <span>Review Booking</span>
          <RxCross2 onClick={closeHandler} />
        </div>
        <div className={styles.collectionDateSlot}>
          <span>Sample Collection Address</span>
          <EditIcon onClick={addressEditHandler} />
          <p>{selectedAddress?.house_number}, {selectedAddress?.address_line2}, {selectedAddress?.street_name},</p>
          <p>{selectedAddress?.address_line1}</p>
        </div>
        <div className={styles.collectionDateSlot} style={{ marginTop: '10px' }}>
          <span>Sample Collection Time</span>
          <EditIcon onClick={slotEditHandler} />
          <p>{getFormattedDate(new Date(collectionDate))} | {collectionSlot?.start_time1hr} - {collectionSlot?.end_time1hr}</p>
        </div>
        <div className={styles.patientsAndtestsCont}>
          <div className={styles.testsHeadCont}>
            <span>Tests</span>
            <span onClick={testsEditHandler}>Edit Tests</span>
          </div>
          <div className={styles.patientsCont}>
            {sortedMembers?.map((member, index) => (
              isPatientSelected(member) ? (
                <div
                  key={member?.id}
                  className={styles.patient}
                >
                  <div className={styles.patientHead}>
                    <p>{`${member?.first_name} | ${member?.customer_age} | ${member?.customer_gender}`}</p>
                    <EditIcon onClick={() => memberEditHandler(member)} />
                  </div>
                  <div className={styles.patientTestsCont}>
                    {getPackagesSelectedForPatient(member).map((pack, index) => (
                      <div
                        key={'review-booking-' + member?.id + "-" + pack?.id}
                        className={styles.patientTest}
                      >
                        <p>{pack.name}</p>

                        <div className={styles.testprice}>
                          <span>&#x20B9;{pack?.package_city_prices?.package_price || pack?.package_price}</span>
                          {showPackagePrice(pack) &&
                            <span>&#x20B9;{pack?.package_city_prices?.offer_price || pack?.offer_price}</span>
                          }
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                null
              )
            ))}
          </div>
        </div>
      </div>

      <AddEditMemberDrawerV5
        open={!!memberToEdit}
        setOpen={() => setMemberToEdit(null)}
        memberDetails={memberToEdit}
        setMemberDetails={setMemberToEdit}
        head={'Edit Details'}
        submitButtonText={'Update'}
        addPackagesForMember={false}
      />
    </>
  )
}

const ReviewBooking = () => {

  const deviceType = useDeviceType();

  const [openReviewDrawer, setOpenReviewDrawer] = useState(false);

  const reviewClickHandler = (e) => {
    ripple(e, 400, 'rgba(249, 224, 219, 0.6)')
    setOpenReviewDrawer(true);
  }

//----------------Event---------------
const reviewBookingEvent = () => {
  window?.gtag("event", "rcl_review_booking_click", {
    page_title: "Payment"
  });

  window?.Moengage?.track_event("rcl_review_booking_click", {
    page_title: "Payment"
  });

}
  return (
    <>
      <div className={styles.reviewCont} onClick={()=>{reviewBookingEvent(),reviewClickHandler()}}>
        <span>Review Booking</span>
        <ChevronRightIcon />
      </div>

      <SwipeableDrawer
        open={openReviewDrawer}
        onOpen={() => { }}
        onClose={() => { setOpenReviewDrawer(false) }}
        anchor={getDrawerAnchor()}
        sx={{
          "& .MuiDrawer-paper": {
            height: getDrawerHeight('calc(100dvh - 60px)'),
            borderRadius: getDrawerBorderRadius('15px 15px 0 0'),
            // overflowY: deviceType === 'mobile' ? "visible" : "scroll",
          },
          // "&.MuiDrawer-modal": {
          //   zIndex: "2100",
          // },
        }}
      >
        <ReviewBookingDetails setOpenReviewDrawer={setOpenReviewDrawer} />
      </SwipeableDrawer>
    </>
  )
}

export default ReviewBooking;