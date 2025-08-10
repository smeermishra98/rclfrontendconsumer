import React, { useState, useEffect, useRef } from "react";
// import * as styles from "./GiftCard.module.css";

import * as styles from "./giftcards1.module.css";
import { ImCross } from "react-icons/im";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { RWebShare } from "react-web-share";

import DashboardMenu from "../../components/Dashboard/DashboardMenu";
import Header from "../../components/Header";
import { getGiftCardDetails } from "../../src/slice/BookingSlice";
import { useSelector, useDispatch } from "react-redux";

import { FaShare } from "react-icons/fa";
const GiftCard1 = () => {
  const timer = useRef(0);
  const { giftCardDetails } = useSelector((state) => state.BookingSlice);

  const dispatch = useDispatch();
  const [searchName, setSearchName] = useState("");
  const [giftcardData, setGiftcardData] = useState([]);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
    };
    dispatch(getGiftCardDetails(data));
  }, []);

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
      searchName: e.target.value,
    };
    setGiftCardName(e.target.value);
    dispatch(getGiftCardDetails(data));
  };
  const handleSearchGift = () => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
      searchName: giftCardName,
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

  useEffect(() => {

  }, [searchName]);

  return (
    <>
      <Header />
      <div className={styles.activeDashboard}>
        <div className={styles.dashboard_content}>
          <div className={styles.back_btn}></div>
          {/* <BackToscreen title="Gift card" /> */}
          <div className={styles.fleex_rows}>
            <DashboardMenu />

            <div className={styles.dashboard_contentRight44}>
              <div className={styles.dashboard_contentRight}>
                <div className={styles.GiftCard_Main}>
                  <div className={styles.giftcartSearchDiv}>
                    <div className={styles.uppGift}>
                      <img
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2a1bed93-389a-4235-8744-2d73eda8de23.svg"
                        alt="Searchicon"
                      />
                      <input
                        type="text"
                        placeholder="Search for subscription plan"
                        value={giftCardName}
                        onChange={handleSearch}
                      />
                      {giftCardName ? (
                        <ImCross onClick={() => handlecloseGiftCard()} />
                      ) : (
                        ""
                      )}

                      {/* <ImCross onClick={handlecloseGiftCard} /> */}
                    </div>
                    <div className={styles.btnGift}>
                      <button type="button" onClick={handleSearchGift}>
                        View Card
                      </button>
                    </div>
                  </div>
                  <div className={styles.GiftCard_hr}>
                    <hr></hr>
                  </div>
                  <div className={styles.GiftCard_span}>
                  <h1>Purchased Subscription Plan</h1>
                  </div>
                  <div className={styles.GiftCard_CardMain}>
                    {giftCardDetails &&
                      giftCardDetails?.results &&
                      giftCardDetails?.results?.length > 0 &&
                      giftCardDetails?.results.map((data, index) => {

                        return (
                          <div
                            className={styles.GiftCard_Card1_Mobile}
                            key={index}
                          >
                            <div className={styles.GiftCard_2000}>
                              <div className={styles.GiftCard_2000_1_Mobile}>
                                <p>
                                 Subscription Card :{" "}
                                  <span>₹{data?.total_giftcard_value}</span>
                                </p>
                                <div className={styles.vertical_line}></div>
                                <p className={styles.qwerty}>
                                  {data?.code}
                                  <CopyToClipboard
                                    text={data.code}
                                    onCopy={onCopyText}
                                  >
                                    <img
                                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c5e3c928-4693-4d73-a939-59469f55440e.svg"
                                      alt="Searchicon"
                                    />
                                  </CopyToClipboard>
                                  <RWebShare
                                    data={{
                                      title: "Gift Cards",
                                      text: `A gift code  ${data.code} is shared with you you can use this code during booking
                                      you can check the shared code at
                                      `,
                                      url: `https://redcliffelabs.com/gifbbtCard1/`,
                                      sites: `["whatsapp","facebook","twitter","reddit","telegram","linkedin","mail","vk","okru"]`,
                                    }}
                                  >
                                    <FaShare />
                                  </RWebShare>
                                </p>
                              </div>

                              <div className={styles.GiftCard_hr_1_Mobile}>
                                <hr></hr>
                              </div>
                              <div className={styles.GiftCard_2000_2_Mobile}>
                                <p>
                                  Used :{" "}
                                  <span>₹{data?.used_remaining?.used}</span>{" "}
                                </p>
                                <div className={styles.vertical_line1}></div>
                                <p className={styles.qwerty1}>
                                  Remaining:{" "}
                                  <span>
                                    ₹{data?.used_remaining?.remaining}
                                  </span>{" "}
                                </p>
                              </div>
                              <div
                                className={styles.GiftCard_2000_3_Mobile}
                              ></div>
                            </div>
                          </div>
                        );
                      })}

                    {/* apply grid */}

                    <div className={styles.gridForGiftCard}>
                      {giftCardDetails &&
                        giftCardDetails?.results &&
                        giftCardDetails?.results?.length > 0 &&
                        giftCardDetails?.results.map((data, index) => {

                          return (
                            <div className={styles.GiftCard_Card1} key={index}>
                              <div className={styles.GiftCard_2000}>
                                <div className={styles.GiftCard_2000_1}>
                                  <p>
                                    Gift Card :{" "}
                                    <span>₹{data?.total_giftcard_value}</span>{" "}
                                  </p>
                                </div>

                                <div className={styles.GiftIcons_ReactIcoons}>
                                  <p>
                                    {data?.code}
                                    <CopyToClipboard
                                      text={data.code}
                                      onCopy={onCopyText}
                                    >
                                      <img
                                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c5e3c928-4693-4d73-a939-59469f55440e.svg"
                                        alt="Searchicon"
                                      />
                                    </CopyToClipboard>
                                    <RWebShare
                                      data={{
                                        title: "Gift Cards",
                                        text: `A gift code  ${data.code} is shared with you you can use this code during booking
                                        you can check the shared code at
                                        `,
                                        url: `https://redcliffelabs.com/gifbbtCard1/`,
                                        sites: `["whatsapp","facebook","twitter","reddit","telegram","linkedin","mail","vk","okru"]`,
                                      }}
                                    >
                                      <FaShare />
                                    </RWebShare>
                                  </p>
                                </div>

                                <div className={styles.GiftCard_hr_1}>
                                  <hr></hr>
                                </div>
                                <div className={styles.GiftCard_2000_2}>
                                  <p>
                                    Used :{" "}
                                    <span>₹{data?.used_remaining?.used}</span>{" "}
                                  </p>
                                </div>
                                <div className={styles.GiftCard_2000_3}>
                                  <p>
                                    Remaining :{" "}
                                    <span>
                                      ₹{data?.used_remaining?.remaining}
                                    </span>{" "}
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                    <div className={styles.Copied}>
                      <div className={styles.copy2}>
                        <div className={styles.Copiedcolour}></div>

                        {isCopied ? <sub> Code has been copied</sub> : ""}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GiftCard1;
