import Dialog from "@mui/material/Dialog";
import Slide from "@mui/material/Slide";
import { makeStyles } from "@mui/styles";
import Image from "next/legacy/image";
import React, { useEffect, useRef, useState } from "react";
import RedcliffeLogo from "../../assets/images/redcliffe-logo-blue.webp";
// import { TransitionProps } from "@mui/material/transitions";
import CheckIcon from "@mui/icons-material/Check";
import { useRouter } from "next/router";
import CopySvg from "../../assets/svg/copy.svg";
import CopyWhite from "../../assets/svg/copy_white.svg";
import InfoSvg from "../../assets/svg/info.svg";
import NoGiftCardSvg from "../../assets/svg/no_gift_card.svg";
import * as styles from "./GiftCard.module.css";

// import * as styles from "./giftcards1.module.css";
import { CopyToClipboard } from "react-copy-to-clipboard";

import { useDispatch, useSelector } from "react-redux";
import { getGiftCardDetails } from "../../src/slice/BookingSlice";

import moment from "moment";
import AlertSnackbar from "../CartV2/AlertSnackbar/AlertSnackbar";
import Loader from "../Loader/Loader";
import LoginButton from "../loginButton/loginButton";
// import { get } from "immer/dist/internal";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const useStyles = makeStyles((theme) => ({
  dialogPaper: {
    bottom: "0",
    position: "fixed",
    width: "100%",
    marginBottom: "0",
    borderRadius: 0,
    borderTopLeftRadius: "15px",
    borderTopRightRadius: "15px"
  },
}));

const GiftCard1 = () => {
  const timer = useRef(0);
  const classes = useStyles();
  const { giftCardDetails, giftCardDetailsLoading } = useSelector(
    (state) => state.BookingSlice
  );
  const { userDetails } = useSelector((state) => state.loginPageSlice);

  const dispatch = useDispatch();
  const [searchName, setSearchName] = useState("");
  const [giftcardData, setGiftcardData] = useState([]);
  const [isCopied, setIsCopied] = useState(false);
  const [openCardInfo, setOpenCardInfo] = useState(false);
  const [cardInfo, setCardInfo] = useState();
  const [couponMsg, setCouponMsg] = useState("");
  const [showLogin, setShowLogin] = useState(false);

  // console.log("userDetails",userDetails)

  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));

    if (!user) {
      setShowLogin(true);
    } else {
      setShowLogin(false);
    }
    const data = {
      token: user?.token,
    };
    dispatch(getGiftCardDetails(data));
  }, [userDetails]);

  const onCopyText = () => {
    setIsCopied(true);
  };
  useEffect(() => {
    if (isCopied) {
      timer.current = setTimeout(() => {
        setIsCopied(false);
      }, 1000);
    }
  }, [isCopied]);

  const [giftCardName, setGiftCardName] = useState("");

  const handleSearch = (e) => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
      searchName: `${e.target.value}`,
    };
    setGiftCardName(e.target.value);
    // dispatch(getGiftCardDetails(data));
  };
  const handleSearchGift = (type = "all") => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: type === "all" ? user?.token : "",
      searchName: `${giftCardName}`,
    };
    dispatch(getGiftCardDetails(data));
  };

  const handlecloseGiftCard = () => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
    };
    dispatch(getGiftCardDetails(data));
    setGiftCardName("");
  };
  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearchGift("single");
    }
  };

  useEffect(() => {
    if (giftCardName.length <= 0) {
      handlecloseGiftCard();
    }
  }, [giftCardName]);

  const router = useRouter();

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
  };

  const showCardInfo = (card) => {
    setOpenCardInfo(true);
    setCardInfo(card);
  };

  const snackbarStyles = {
    root: { background: "red" },
  };

  useEffect(() => {}, [userDetails]);

  return (
    <>
      {showLogin && !giftCardDetailsLoading ? (
        <LoginButton
          style={{
            height: "100vh",
            background: "#fff",
            maxWidth: "100%",
            justifyContent: "flex-start",
            paddingTop: "50px",
          }}
          message={"Please login ot see your gift cards"}
        />
      ) : (
        <>
          {giftCardDetailsLoading ? (
            <div className={styles.myCards__loader}>
              <Loader />
            </div>
          ) : (
            <div className={styles.myCards}>
              <div className={styles.myCards__container}>
                {giftCardDetails &&
                  giftCardDetails?.results &&
                  giftCardDetails?.results?.length === 0 && (
                    <div className={styles.myCards__noCard}>
                      <div className={styles["myCards__noCard--img"]}>
                        <NoGiftCardSvg
                          style={{ width: "100%", height: "100%" }}
                        />
                      </div>
                      <p>You don&#39;t have any Gift Cards</p>
                    </div>
                  )}
                {giftCardDetails &&
                  giftCardDetails?.results &&
                  giftCardDetails?.results?.length > 0 &&
                  giftCardDetails.results.map((card, index) => (
                    <div
                      key={index}
                      className={styles.myCards__card}
                      style={{
                        background:
                          !card?.is_active ||
                          card?.used_remaining?.remaining <= 0
                            ? `url("https://staticcdn.redcliffelabs.com/media/gallary-file/None/fcb57d25-7bef-45ae-90b2-726cac9531aa.png")`
                            : "",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                      }}
                    >
                      {card?.used_remaining?.remaining > 0 && <div
                        className={styles.myCards__info}
                        onClick={() => showCardInfo(card)}
                      >
                        <InfoSvg style={{ width: "100%", height: "100%" }} />
                      </div>}
                      <p className={styles.myCards__title}>Gift Card</p>
                      <p className={styles.myCards__amount}>
                        <span>Book any test with Redcliffe Labs</span>₹
                        {card.amount}
                      </p>
                      <p className={styles.myCards__text}>
                        Book any test with Redcliffe Labs
                      </p>
                      <div className={styles.myCards__code}>
                        <p
                          style={{
                            color:
                              card?.used_remaining?.remaining <= 0
                                ? "#33A06C"
                                : "",
                            fontWeight:
                              card?.used_remaining?.remaining <= 0
                                ? "700"
                                : "",
                          }}
                        >
                          {card?.used_remaining?.remaining > 0 && <>
                          
                            Gift Card Code: <b>{card.code}</b>
                          </>}
                          {card?.used_remaining?.remaining <= 0 && (
                            <span
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              <CheckIcon style={{ color: "#33A06C" }} />
                              Redeemed
                            </span>
                          )}
                        </p>
                        {card?.used_remaining?.remaining > 0 && <div
                          className={styles.myCards__copy}
                          title="Click to copy"
                          onClick={() => setCouponMsg("Code Copied!")}
                        >
                          <CopyToClipboard text={card.code}>
                            <CopySvg
                              style={{ width: "100%", height: "100%" }}
                            />
                          </CopyToClipboard>
                        </div>}
                      </div>
                      <AlertSnackbar
                        message={couponMsg}
                        autoHideTime={1500}
                        setMessage={setCouponMsg}
                      />
                    </div>
                  ))}
              </div>
              <div className={styles.myCards__buy}>
                <button type="button" onClick={() => router.push("/gift-card")}>
                  Gift A Card
                </button>
              </div>
              <Dialog
                open={openCardInfo}
                TransitionComponent={Transition}
                keepMounted
                onClose={() => {
                  setOpenCardInfo(false);
                  setCardInfo();
                }}
                aria-describedby="alert-dialog-slide-description"
                fullWidth
                classes={{ paper: classes.dialogPaper }}
              >
                <div className={styles.cardInfo}>
                  <div className={styles.cardInfo__logo}>
                    <Image
                      src={RedcliffeLogo}
                      alt="redcliffe labs logo"
                      layout="fill"
                    />
                  </div>
                  <p>Gift Card</p>
                  <p className={styles.cardInfo__amount}>
                    ₹{cardInfo?.total_giftcard_value}
                  </p>
                  <div className={styles.cardInfo__usage}>
                    <div className={styles["cardInfo__usage--box"]}>
                      <p style={{ color: "#E00646" }}>
                        ₹{cardInfo?.used_remaining?.used}
                      </p>
                      <p>Value Used</p>
                    </div>
                    <div className={styles["cardInfo__usage--line"]} />
                    <div className={styles["cardInfo__usage--box"]}>
                      <p style={{ color: "#31CCB0" }}>
                        ₹{cardInfo?.used_remaining?.remaining}
                      </p>
                      <p>Value Remaining</p>
                    </div>
                  </div>
                  <div className={styles.cardInfo__break} />
                  <div className={styles.cardInfo__sender}>
                    <p>Received from</p>
                    <p className={styles["cardInfo__sender--name"]}>
                      {cardInfo?.gifted_by ?? "Guest"}
                    </p>
                    <p className={styles["cardInfo__sender--time"]}>
                      {moment(cardInfo?.created_at).format("DD MMMM h:mm A")}
                    </p>
                    <div
                      className={styles["cardInfo__sender--btn"]}
                      onClick={() => setCouponMsg("Coupon copied")}
                    >
                      <CopyToClipboard text={cardInfo?.code}>
                        <button type="button">
                          Gift Card Code: <b>{cardInfo?.code}</b>
                          <CopyWhite style={{ color: "#fff" }} />
                        </button>
                      </CopyToClipboard>
                    </div>
                  </div>
                </div>
              </Dialog>
            </div>
          )}
        </>
      )}
    </>
  );

  // return (
  //   <>
  //     {/* <Header /> */}
  //     <div className={styles.activeDashboard}>
  //       <div className={styles.dashboard_content}>
  //         <div className={styles.back_btn}></div>
  //         {/* <BackToscreen title="Gift card" /> */}
  //         <div className={styles.fleex_rows}>
  //           <div className={styles.dashboard_contentLeft}>
  //             <DashboardMenu />
  //           </div>
  //           <div className={styles.dashboard_contentRight44}>
  //             <div className={styles.dashboard_contentRight}>
  //               <div className={styles.GiftCard_Main}>
  //                 {/* <div className={styles.giftcartSearchDiv}>
  //                   <div className={styles.uppGift}>
  //                     <img
  //                       src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2a1bed93-389a-4235-8744-2d73eda8de23.svg"
  //                       alt="Searchicon"
  //                       onClick={handleSearchGift}
  //                     />
  //                     <input
  //                       type="text"
  //                       placeholder="Search for  Gift card"
  //                       value={giftCardName}
  //                       onChange={handleSearch}
  //                       onKeyDown={onKeyDown}
  //                     />
  //                     {giftCardName ? (
  //                       <ImCross onClick={() => handlecloseGiftCard()} />
  //                     ) : (
  //                       ""
  //                     )}

  //                   </div>
  //                   <div className={styles.btnGift}>
  //                     <button
  //                       type="button"
  //                       onClick={handleSearchGift}
  //                       disabled={giftCardName === "" ? true : false}
  //                     >
  //                       View Cards
  //                     </button>
  //                   </div>
  //                 </div>
  //                 <div className={styles.GiftCard_hr}>
  //                   <hr></hr>
  //                 </div> */}

  //                 <div className={styles.GiftCard_span}>
  //                   <div className={styles.GiftCard_span}>
  //                     {
  //                       giftCardDetails?.results?.length > 0 ? (  <h1>Purchased Gift Cards</h1>):(  <h1>No Purchased Gift Cards</h1>)
  //                     }

  //                     <div className={styles.Copied}>
  //                       <div className={styles.copy2}>
  //                         <div className={styles.Copiedcolour}></div>

  //                         {isCopied ? <sub> Code has been copied</sub> : ""}
  //                       </div>
  //                     </div>
  //                   </div>
  //                 </div>

  //                 <div className={styles.GiftCard_CardMain}>
  //                   {giftCardDetails &&
  //                     giftCardDetails?.results &&
  //                     giftCardDetails?.results?.length > 0 &&
  //                     giftCardDetails?.results.map((data, index) => {

  //                       return (
  //                         <div
  //                           className={styles.GiftCard_Card1_Mobile}
  //                           key={index}
  //                         >
  //                           <div className={styles.GiftCard_2000}>
  //                             <div className={styles.GiftCard_2000_1_Mobile}>
  //                               <p>
  //                            Gift Card :{" "}
  //                                 <span>{data?.code}</span>
  //                               </p>
  //                               <div className={styles.vertical_line}></div>
  //                               <p className={styles.qwerty}>
  //                                 {data?.code}
  //                                 <CopyToClipboard
  //                                 style={{width:"20px"}}
  //                                   text={data.code}
  //                                   onCopy={onCopyText}
  //                                 >
  //                                   <img
  //                                     src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c5e3c928-4693-4d73-a939-59469f55440e.svg"
  //                                     alt="Searchicon"
  //                                   />
  //                                 </CopyToClipboard>
  //                                 {/* <RWebShare
  //                                   data={{
  //                                     title: "Gift Cards",
  //                                     // url: `https://devf.redcliffelabs.com/dashboard/giftcard`,
  //                                     text: `Book a test and apply the Gift code ${data.code}. You can check more details at `,
  //                                      url: `https://redcliffelabs.com/health-checkup-packages`,

  //                                     sites: `["whatsapp","facebook","twitter","reddit","telegram","linkedin","mail","vk","okru"]`,
  //                                   }}
  //                                   onClick={() =>

  //                                   }
  //                                 >
  //                                   <FaShare />
  //                                 </RWebShare> */}
  //                               </p>
  //                             </div>

  //                             <div className={styles.GiftCard_hr_1_Mobile}>
  //                               <hr></hr>
  //                             </div>
  //                             <div className={styles.GiftCard_2000_2_Mobile}>
  //                               <p>
  //                                 Used :{" "}
  //                                 <span>₹{data?.used_remaining?.used}</span>{" "}
  //                               </p>
  //                               <div className={styles.vertical_line1}></div>
  //                               <p className={styles.qwerty1}>
  //                                 Remaining:{" "}
  //                                 <span>
  //                                   ₹{data?.used_remaining?.remaining}
  //                                 </span>{" "}
  //                               </p>
  //                               <p className="text_secondary">
  //                               Total:{" "}
  //                                 <span>
  //                                   ₹{data?.total_giftcard_value}
  //                                 </span>{" "}
  //                               </p>
  //                             </div>
  //                             <div
  //                               className={styles.GiftCard_2000_3_Mobile}
  //                             ></div>
  //                           </div>
  //                         </div>
  //                       );
  //                     })}

  //                   {/* apply grid */}

  //                   <div className={styles.gridForGiftCard}>
  //                     {giftCardDetails &&
  //                       giftCardDetails?.results &&
  //                       giftCardDetails?.results?.length > 0 &&
  //                       giftCardDetails?.results.map((data, index) => {

  //                         return (
  //                           <div className={styles.GiftCard_Card1} key={index}>
  //                             <div className={styles.GiftCard_2000}>
  //                               <div className={styles.GiftCard_2000_1}>
  //                                 <p>
  //                                  Gift Card  :{" "}
  //                                   <span>  {data?.code}</span>{" "}
  //                                 </p>
  //                               </div>

  //                               <div className={styles.GiftIcons_ReactIcoons}>
  //                                 <p>
  //                                   {data?.code}
  //                                   <CopyToClipboard
  //                                     text={data.code}
  //                                     onCopy={onCopyText}
  //                                   >
  //                                     <img
  //                                       src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c5e3c928-4693-4d73-a939-59469f55440e.svg"
  //                                       alt="Searchicon"
  //                                     />
  //                                   </CopyToClipboard>
  //                                   {/* <RWebShare
  //                                     data={{
  //                                       title: "Gift Cards",
  //                                       // url: `https://devf.redcliffelabs.com/dashboard/giftcard`,
  //                                       text: `Book a test and apply the Gift code ${data.code}. You can check more details at `,
  //                                       url: `https://redcliffelabs.com/health-checkup-packages`,

  //                                       sites: `["whatsapp","facebook","twitter","reddit","telegram","linkedin","mail","vk","okru"]`,
  //                                     }}
  //                                     onClick={() =>

  //                                     }
  //                                   >
  //                                     <FaShare />
  //                                   </RWebShare> */}
  //                                 </p>
  //                               </div>

  //                               <div className={styles.GiftCard_hr_1}>
  //                                 <hr></hr>
  //                               </div>
  //                               <div className={styles.GiftCard_2000_2}>
  //                                 <p>
  //                                   Used :{" "}
  //                                   <span>₹{data?.used_remaining?.used}</span>{" "}
  //                                 </p>
  //                               </div>
  //                               <div className={styles.GiftCard_2000_3}>
  //                                 <p>
  //                                   Remaining :{" "}
  //                                   <span>
  //                                     ₹{data?.used_remaining?.remaining}
  //                                   </span>{" "}
  //                                 </p>
  //                               </div>
  //                               <div className={styles.GiftCard_2000_3}>
  //                               <p className="text_secondary">
  //                                 Total:{" "}
  //                                 <span>
  //                                   ₹{data?.total_giftcard_value}
  //                                 </span>{" "}
  //                               </p>
  //                               </div>
  //                             </div>
  //                           </div>
  //                         );
  //                       })}
  //                   </div>
  //                 </div>
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </>
  // );
};

export default GiftCard1;
