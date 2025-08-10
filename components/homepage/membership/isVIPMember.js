import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getUserProfile } from "../../../src/slice/LoginPageSlice";
import { getVIP_Status, setVIP_Status, setVIP_Discount, setVIP_DiscountType, setVIP_Bookings, resetVIP } from "../../../src/slice/userSlice";
import { RED_MEMBERSHIP } from "../../../shared/variables";
import { useCart } from "../../../src/providers/cart";

const IsVIPMember = () => {
  const dispatch = useDispatch();
  const { subscriptionInCart } = useCart()

  const useProfile = useSelector((state) => state.loginPageSlice.useProfile);
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);

  const VIP_Status = useSelector(getVIP_Status)
  // const VIP_Discount = useSelector((state) => state.user.VIP_Discount)
  // const VIP_DiscountType = useSelector((state) => state.user.VIP_DiscountType)

  const checkActiveSubscription = (activeTillDate) => {
    const expDate = new Date(activeTillDate);
    const currDate = new Date();
    if (expDate.getTime() > currDate.getTime())
      return true;
    return false;
  }





  useEffect(() => {
    if (subscriptionInCart.subscription)
      return

    let isVIP = false;
    if (useProfile?.profile?.subscription?.length) {
      if (checkActiveSubscription(useProfile.profile.subscription[0].active_till)
        && (useProfile.profile.booking_count
          ? useProfile.profile.booking_count <= 10
          : true)
      ) {

        isVIP = true
        if (!VIP_Status) {
          dispatch(setVIP_Status(true))
          dispatch(setVIP_Discount(
            useProfile.profile.subscription[0].discount_type === "percentage"
              ? useProfile.profile.subscription[0].discount_percentage
              : useProfile.profile.subscription[0].discount
          ))
          dispatch(setVIP_DiscountType(useProfile.profile.subscription[0].discount_type))
          dispatch(setVIP_Bookings(useProfile?.profile?.booking_count ?? 0));
          RED_MEMBERSHIP.dispatchGetProfileCount = 3
        }
      }
    } else if (!isVIP) {
      VIP_Status && dispatch(resetVIP())
      dispatch(setVIP_Bookings(useProfile?.profile?.booking_count ?? 0));
      RED_MEMBERSHIP.dispatchGetProfileCount = 0;
    }
    if (useProfile?.profile?.phonenumber && window.gtag) {
      window.gtag('set', 'user_data', {
        ...(useProfile.profile.email ? { "email": useProfile?.profile?.email } : {}),
        "phone_number": "+91" + useProfile.profile.phonenumber,
      })
    }


  }, [useProfile]);

  useEffect(() => {
    if (userDetails?.user?.token && !useProfile?.profile) {
      dispatch(getUserProfile({ token: userDetails.user.token }));
    }
    // if (VIP_Status) {
    //   dispatch(resetVIP())
    // }
  }, [userDetails])

  return null;
};

export default IsVIPMember;
