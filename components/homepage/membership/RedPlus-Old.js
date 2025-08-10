import React, { useState, useEffect } from 'react'
import styles from "./membership.module.css";
import Back from "../../../assets/svg/back.svg";
import Crown from "../../../assets/svg/crown.svg";
import Doctor from "../../../assets/svg/doctor.svg";
import Offer from "../../../assets/svg/offer.svg";
import Diamond from "../../../assets/svg/diamond.svg";
import Popper from "../../../assets/svg/popper.svg";
import Modal from '@mui/material/Modal';
import useRazorpay from "react-razorpay";
import Axios from "axios";
import { useRouter } from 'next/router';
import Image from 'next/legacy/image';
import { PrefixApi, razorKeyNumber } from '../../../src/slice/PrefixApi';
import { useDispatch, useSelector } from 'react-redux';
import { getUserProfile, setloginSliderstate } from '../../../src/slice/LoginPageSlice';
import getMembershipBookedCount from '../../../shared/utils/getMembershipBookedCount';
import { setVIP_Status, getVIP_Status } from '../../../src/slice/userSlice';
import { RED_SCREEN_SIZES,RED_MEMBERSHIP } from '../../../shared/variables';
import { useCart } from '../../../src/providers/cart';

const RedPlus = ({ setIsOpen, onBuyMembership }) => {
    const dispatch = useDispatch()
    const Razorpay = useRazorpay();
    const router = useRouter();
    const [buyPlan, setBuyPlan] = useState(false);
    const [membershipClicked, setMembershipClicked] = useState(false)
    const VIP_Status = useSelector(getVIP_Status);
    const [selectedSubscriptionPlan, setSelectedSubscriptionPlan] = useState(null);

    const { subscriptionInCart, cartInfo, addRemoveSubscription } = useCart()

    let [subsId, setSubsId] = useState()
    const handlePlanChange = (e, plan) => {
        setSelectedSubscriptionPlan({...plan})
        setSubsId(e.target.value)
        setSelectPlan(plan.subscription_amount)
        const endTime = new Date().getTime();
        selectedPlanTap(endTime);
    }
    const [openSucess, setOpenSucess] = useState(false);

    const handleClose = () => setOpenSucess(false);

    const handleOpenSuccess = () => {
      dispatch(setVIP_Status(true));
      addRemoveSubscription(null, false);
      setOpenSucess(true);
      setBuyPlan(false);
    }

    const closeSlider = () => {
        setIsOpen(false)
    }
    const [isMobile, setIsMobile] = useState(true);
    useEffect(() => {
        window && window.screen.width > 480 && setIsMobile(false);
    }, [])

    const userProfile = useSelector((state) => state.loginPageSlice.useProfile);

    const handleTnc = () => {
      const endTime = new Date().getTime();
      handleTncGtm(endTime);
      // router.push("/terms-of-use");
      window.open('/terms-of-use')
    };

    const handleBack = () => {
      const endTime = new Date().getTime();
      handleBackGtm(endTime);
      if (!isMobile) router.back()
      else closeSlider()
    }
// 
    const [membershipPlans, setMembershipPlans] = useState([]);
    const [selectPlan, setSelectPlan] = useState(0);

    const getSubscriptionPlan = async () => {
        const response = await fetch(`${PrefixApi}auth/subscriptions/`);
        const data = await response.json()
        
        let subscriptionPlans = data?.results?.sort((a,b) => a.subscription_amount - b.subscription_amount) ?? []

        setMembershipPlans(subscriptionPlans);
        if(subscriptionInCart?.subscription){ //&& onBuyMembership
          setSelectedSubscriptionPlan(subscriptionInCart?.subscription);
          setSubsId(subscriptionInCart?.subscription.id)
          setSelectPlan(subscriptionInCart?.subscription.subscription_amount);
        } else {
          setSelectedSubscriptionPlan(subscriptionPlans?.length ? {...subscriptionPlans[0]}: null);
          setSubsId(subscriptionPlans?.length ? subscriptionPlans[0].id : "")
          setSelectPlan(subscriptionPlans?.length ? subscriptionPlans[0].subscription_amount : "");
        }
    }

    const checkActiveSubscription = (activeTillDate) => {
      const expDate = new Date(activeTillDate);
      const currDate = new Date();
      if (expDate.getTime() > currDate.getTime())
        return true;
      return false;
    }
  

    useEffect(() => {
        getSubscriptionPlan();
        subscriptionInCart.subscription && setBuyPlan(true)
    }, [])

    // LOGIN STATUS
    const [login, setLogin] = useState(false);
    const userDetails = useSelector((state) => state.loginPageSlice.userDetails)

    useEffect(() => {
        if (userDetails?.user) {
            !userProfile?.profile?.phonenumber && dispatch(getUserProfile({ token: userDetails.user.token }))
            setLogin(true)
        }
        else setLogin(false)
    }, [userDetails]);

    useEffect(() => {
        if (userProfile?.profile?.phonenumber && membershipClicked && !RED_MEMBERSHIP.intervalId) {
            if(userProfile?.profile?.subscription?.length && checkActiveSubscription(userProfile?.profile?.subscription[0].active_till))
              setBuyPlan(false)
            else{
              if(onBuyMembership){
                onBuyMembership(selectedSubscriptionPlan)
                setIsOpen(false)
              } else {
                setrezorpayOpenTime(new Date().getTime());
                handlePayment();
              }
            }
        }
    }, [userProfile, membershipClicked])

    const handleBuyPlanBtn = async () => {
        if (!buyPlan) {
          const endTime = new Date().getTime();
          handleBecomeVipGtm(endTime);
          setBuyPlan(true);
        }
        else {
            setMembershipClicked(true);
            if (!login) {
                dispatch(setloginSliderstate(true));
            }
            const endTime = new Date().getTime();
            buyMembershipGtm(endTime);
        }
    };

    // LOGIN STATUS END


    // HANDLE PAYMENT START

    const orderPaymentPromise = (body) => {
        return new Promise((resolve, reject) => {
            Axios.post(`${PrefixApi}payment/order_payment/`, body)
                .then(res => {
                  // dispatch(getUserProfile({ token: userDetails.user.token }))
                  return resolve(res.data)
                })
                .catch(err => reject(err.message))
        })
    }

    // const getUserId = () => {
    //     const body = {
    //         phonenumber: userProfile?.profile?.phonenumber,
    //         email: userProfile?.profile?.email ?? "customer.report@redcliffelabs.com",
    //         fullname: userProfile?.profile?.fullname,
    //     }
    //     return new Promise((resolve, reject) => {
    //         Axios.post(`${PrefixApi}panel/user-from-phone-email/`, body)
    //             .then((res) => resolve(res.data))
    //             .catch((err) => reject(err.response))
    //     })
    // }

    const handlePayment = async () => {
        // getUserId()
        //     .then((res) => {
        const options = {
            key: razorKeyNumber,
            amount: selectPlan * 100,
            currency: "INR",
            name: "Redcliffe Labs",
            image: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/442637fd-61f4-445b-9cb1-2df9254fe064.png",
            description: "VIP Membership transaction",
            handler: function (response) {
                const body = {
                    paymentid: response.razorpay_payment_id,
                    subscription: Number(subsId),
                    uuid: userProfile?.profile?.user_uuid
                }
                orderPaymentPromise(body);
                
                setTimeout((isMobile, closeSlider) => {
                  if (isMobile) {
                    (closeSlider && closeSlider())
                  } else {
                    let url = window.location.href;
                    window.location.href = url.slice(0, url.lastIndexOf('/'))
                  }
                }, [5000], isMobile, closeSlider)

        let count = 0;
        RED_MEMBERSHIP.intervalId = setInterval(() => {
          if (RED_MEMBERSHIP.dispatchGetProfileCount === 3 || count === 3) {
            RED_MEMBERSHIP.dispatchGetProfileCount = 0;
            clearInterval(RED_MEMBERSHIP.intervalId);
            RED_MEMBERSHIP.intervalId = "";
          } else {
            dispatch(getUserProfile({ token: userDetails?.user?.token }))
            count++;
          }
        }, [2000], dispatch, getUserProfile);

                handleOpenSuccess();
                const endTime = new Date().getTime();
                handleRazorpaymentGtm(endTime, true);
            },
            theme: {
                color: "#0a406b",
            },
            prefill: {
                name: userProfile?.profile?.fullname ?? "",
                email: userProfile?.profile?.email ?? "",
                contact: userProfile?.profile?.phonenumber,
            },
            notes: {
                subscription: Number(subsId),
                uuid: userProfile?.profile?.user_uuid,
                link_type: "website"
            },
            modal: {
                ondismiss: function () {
                    setMembershipClicked(false);
                    const endTime = new Date().getTime();
                    handleRazorpaymentGtm(endTime, false);
                },
                backdropclose: true,
                // escape,
            },
        }
        const rzp1 = new Razorpay(options);
        rzp1.on("payment.failed", (response) => {
            alert(response.error.reason);
        })
        rzp1.open();
        // })
    }

    // HANDLE PAYMENT END
      
    const showBackButton =()=>{
      try{
        if(window && window.location.pathname === '/subscription' && window.screen.width <= RED_SCREEN_SIZES.XS_MAX_WIDTH)
          return false
        return true
      } catch {
        return true
      }
    }

      // ----------------- FOR GRM EVENTS --------------------------
  const [rezorpayOpenTime, setrezorpayOpenTime] = useState(0);

  const [startTime] = useState(new Date().getTime());

  const handleBackGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    ga("gtm2.send", {
      hitType: "event",
      eventCategory: "Loyalty",
      eventAction: "back_tap",
      eventLabel: `${calculateTimeSpentSec} | ${cartInfo.offerPrice} | consumer_website`,
      non_interaction: "FALSE",
    });
  };

  const handleTncGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    ga("gtm2.send", {
      hitType: "event",
      eventCategory: "Loyalty",
      eventAction: "Tnc_tap",
      eventLabel: `${calculateTimeSpentSec} | ${cartInfo.offerPrice} | consumer_website`,
      non_interaction: "FALSE",
    });
  };

  const handleBecomeVipGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    ga("gtm2.send", {
      hitType: "event",
      eventCategory: "Loyalty",
      eventAction: "VIP_tap",
      eventLabel: `${calculateTimeSpentSec} | ${cartInfo.offerPrice} | consumer_website`,
      non_interaction: "FALSE",
    });
  };

  const selectedPlanTap = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    ga("gtm2.send", {
      hitType: "event",
      eventCategory: "Loyalty",
      eventAction: "selected_plan_tap",
      eventLabel: `${calculateTimeSpentSec} | ${cartInfo.offerPrice}`,
      non_interaction: "FALSE",
    });
  };

  const buyMembershipGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    ga("gtm2.send", {
      hitType: "event",
      eventCategory: "Loyalty",
      eventAction: "Buy_tap",
      eventLabel: `${calculateTimeSpentSec} | ${subsId} | ${cartInfo.offerPrice}`,
      non_interaction: "FALSE",
    });
  };

  const handleRazorpaymentGtm = (endTime, paymentSucess) => {
    const calculateTimeSpentSec = Math.floor(
      (endTime - rezorpayOpenTime) / 1000
    );
    ga("gtm2.send", {
      hitType: "event",
      eventCategory: "Loyalty",
      eventAction: "exit_payment",
      eventLabel: `${calculateTimeSpentSec} | ${paymentSucess ? "payment completed" : "payment not_completed"
        }`,
      non_interaction: "FALSE",
    });
  };

  // ----------------- END OF GRM EVENTS --------------------------


    return (
        <>
          <link rel="stylesheet" href='/assets/fonts/galada-latin-400.woff2'></link>
            {/* <Head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin />
                <link href="https://fonts.googleapis.com/css2?family=Galada&display=swap" rel="stylesheet" />
            </Head> */}
            {showBackButton() && 
              <div className={styles.nav}>
                <Back onClick={handleBack}/>
                <span>Membership</span>
              </div>
            }

            <div className={styles.membershipMain} >
                <h3>VIP Membership</h3>
                <span>Exclusive benefits are calling you!</span>

                <Crown className={styles.crownSvg} />

                <div className={styles.benefitMain}>
                    <div className={styles.benefitDiv}>
                        <div className={styles.benefitIcon}>
                            <Doctor />
                        </div>
                        <span>Free Report Consultations</span>
                    </div>

                    <div className={styles.benefitDiv}>
                        <div className={styles.benefitIcon}>
                            <Offer />
                        </div>
                        <span>Additional 10% OFF</span>
                    </div>

                    <div className={styles.benefitDiv}>
                        <div className={styles.benefitIcon}>
                            <Diamond />
                        </div>
                        <span>Free Prime Slots </span>
                    </div>
                </div>

                <div className={styles.bulletPointDiv}>
                    <ul>
                        <li>10% cashback in RedCash wallet</li>
                        <li>Personalized Diet Charts</li>
                        <li>24/7 priority customer support</li>
                    </ul>
                </div>

                <div className={styles.popperDiv}>
                    <Popper />
                    <div className={styles.caption}>
                        <p>Get 80% OFF</p>
                        <p>if you buy today!</p>
                    </div>
                    <Popper className={styles.flipImage} />
                </div>

                {buyPlan ? <>
                    <div className={styles.pricingCards}>
                        {membershipPlans.map((plan,index) => {
                            return <label htmlFor={plan.id} key={plan.id}><div className={`${styles.card} ${plan.subscription_amount == selectPlan ? styles.activeCard : null}`}  >
                                <div className={styles.innercontent} >
                                    <div className={styles.radio}>
                                        <span className={styles.actualPrice} >₹{plan.subscription_amount * 5}/-</span>
                                        <input type="radio" id={plan.id} value={plan.id} className={styles.radioBtn} checked={plan.subscription_amount == selectPlan} onChange={(e) => handlePlanChange(e, plan)} />
                                    </div>
                                    <span className={styles.offerPrice}>₹{plan.subscription_amount}/-</span>
                                    <span className={styles.duration} >for {Math.floor(plan.timeperiod_days / 30)} months</span>
                                </div>

                                <div className={styles.bookingTime}>
                                    <span>Bought {getMembershipBookedCount(plan?.id, 0, index === 0 ? true : false)} times today</span>
                                </div>
                            </div></label>
                        })}
                    </div>
                </> : null}


                <div className={styles.buttonDiv}>
                    
                    <button className={styles.buyBtn} onClick={handleBuyPlanBtn} disabled={VIP_Status && !subscriptionInCart.subscription}>
                        {!buyPlan 
                          ? (VIP_Status ? "You are a VIP Member" : "Become a VIP") 
                          : "Buy Membership "
                        }
                    </button>
                    
                </div>

            </div>

            <div className={styles.tncdiv} style={{marginBottom : showBackButton() ? "2rem" : "10rem"}}>
                <span 
                  onClick={handleTnc}
                  >
                    Terms and Conditions
                  </span>
            </div>

            <Modal open={openSucess} onClose={handleClose} sx={{
                '& .MuiBackdrop-root': {
                    backgroundColor: 'white',
                },
                display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#ffffff !important", opacity: "0.95"
            }} >
                <div className={styles.modalDiv}>
                    <Image src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/7e083752-92bc-442c-85ee-641ac118a9fe.gif" alt="gif" width='330' height='300' />
                    <div className={styles.sucessDiv} >
                        <span className={styles.congratsSpan} > <Image src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a044110d-7910-4bcb-86aa-df5a1452dab7.gif" width={25} height={25} /> Congratulations!  <Image className={styles.flipImage} src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a044110d-7910-4bcb-86aa-df5a1452dab7.gif" height={25} width={25} /></span>
                        <span className={styles.bottomCongrats} >You are a <span className={styles.redplusSucess} > VIP</span> member!</span>
                    </div>
                </div>

            </Modal>
        </>
    )
}

export default RedPlus;