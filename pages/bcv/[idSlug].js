import { useState, useEffect, useRef } from "react";
import AppLayout from "../../layout/appLayout";
// import { useRouter } from "next/router";
// import { useEffect, useState } from "react";
// import { Smsconfirmbooking } from "../../src/slice/bookingConfirm";
// import { store } from "../../src/store";
import style from "./index.module.css";
// import Loader from "../../assets/Loader/Loader.gif";
import CancelledOrder from "../../components/bookingVerifyCancelledOrder/cancelledOrder";
// import { PrefixApi } from "../../src/slice/PrefixApi";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import { SwipeableDrawer } from "@mui/material";
import { RxCross2 } from "react-icons/rx";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
} from "../../shared/utils";
import { useDeviceType } from "../../customHooks";
const BCV = ({ bookingData }) => {
  const [testInstructions, setTestInstructions] = useState([]);
  const [additionalMembersInstructions, setAdditionalMembersInstructions] = useState({});
  const [additionalShowMore, setAdditionalShowMore] = useState({});
  // const [showMore, setShowMore] = useState(false);
  const [diagnosticDrawerOpen, setDiagnosticDrawerOpen] = useState(false);
  const myRef = useRef();
  const deviceType = useDeviceType();


  let lastValArray = [];
  let maxFasting = 0;


  useEffect(() => {
    if (!myRef.current) {
      myRef.current = true;

      // getting uniques test instructions for the main member
      if (bookingData?.packages?.length > 0) {
        for (let i = 0; i < bookingData?.packages?.length; i++) {
          const current = bookingData?.packages[i];
          const packageFasting =
            current?.fasting_time?.replace(/-/g, " ").split(" ") || [];

          if (
            packageFasting.includes("day") ||
            packageFasting.includes("days")
          ) {
            const packageFastingHrs = packageFasting.filter((cur) => +cur > 0);
            maxFasting = packageFastingHrs[0];
            setTestInstructions((prev) => [
              ...prev,
              `${maxFasting} day/days of fasting required.`,
            ]);
          } else {
            const packageFastingHrs = packageFasting.filter((cur) => +cur > 0);

            if (packageFastingHrs?.length > 0) {
              const maxFastingNumber = packageFastingHrs?.map((cur) => +cur);

              if (maxFasting < Math.max(...maxFastingNumber)) {
                maxFasting = Math.max(...maxFastingNumber);
                setTestInstructions((prev) => [
                  ...prev,
                  `Fasting: ${current?.fasting_time}`,
                ]);
              }
            }
          }

          if (
            current?.specimen_instructions?.trim()?.length > 0 &&
            !lastValArray.includes(current?.specimen_instructions)
          ) {
            const updatedInstructions = current?.specimen_instructions?.replace(/<\/?(?:[ou]l|br)>/g, '').split("</li>").map(item => item.replace(/<li>/g, ''))
            // removing the last empty string
            if (updatedInstructions?.length > 0 && updatedInstructions[updatedInstructions.length - 1]?.trim() === "") {
              updatedInstructions.pop();
            }
          
            setTestInstructions((prev) => [
              ...prev,
              ...updatedInstructions
            ]);
            lastValArray.push(current?.specimen_instructions);
          }
        }
      }

      // checking additional members instructions
      if (bookingData?.additional_members?.length > 0) {
        // looping over additional members
        for (let i = 0; i < bookingData?.additional_members?.length > 0; i++) {
          // selecting current members and his/her packages
          const member = bookingData?.additional_members[i];
          const memberPackages = member?.packages;

          // this obj will store the instructions for addtional members against their customerid
          let obj = {};

          let maxFasting = "";

          // checking packages length
          if (memberPackages?.length > 0) {
            // if a customer's packages has more than one test instruction keeping a state (boolean) to show "show more" and "show less" buttons
            if (memberPackages.length > 1) {
              setAdditionalShowMore((prev) => {
                return { ...prev, [member?.customerid]: false };
              });
            }

            // looping over customer packages
            for (let j = 0; j < memberPackages?.length; j++) {
              // selecting currentpackage and package's instruction
              const currentPackage = memberPackages[j];
              const curInstruction = currentPackage?.specimen_instructions;
              const fastingInstruction = currentPackage?.fasting_time;

              const fastingArr =
                fastingInstruction?.replace(/-/g, " ").split(" ") || [];

              if (fastingArr.length > 0) {
                if (
                  fastingArr?.includes("day") ||
                  fastingInstruction.includes("days")
                ) {
                  const fastingNumbers = fastingArr.filter((cur) => +cur > 0);

                  const fastingNumbersConverted = fastingNumbers.map(
                    (cur) => +cur
                  );

                  maxFasting = fastingNumbersConverted[0];
                  obj[`<li>${maxFasting} day/days of fasting required.</li>`] = "";
                } else {
                  const fastingNumbers = fastingArr.filter((cur) => +cur > 0);

                  if (fastingNumbers.length > 0) {
                    const fastingNumbersConverted = fastingNumbers.map(
                      (cur) => +cur
                    );

                    const maxFastingNumber = Math.max(
                      ...fastingNumbersConverted
                    );

                    if (maxFasting < maxFastingNumber) {
                      maxFasting = maxFastingNumber;
                      obj[`<li> Fasting: ${fastingInstruction} </li>`] = "";
                    }
                  }
                }
              }

              // if instruction exists, then adding the instruction as key to the "obj" variable to keep the instruction unique
              if (curInstruction?.trim()?.length > 0) {
                obj[curInstruction] = "";
              }
            }

            // extraction keys for the "obj", since instructions are the keys only
            const objKeys = Object.keys(obj);

            const updatedInstructions = objKeys.join('').replace(/<\/?(?:[ou]l|br)>/g, '').split("</li>").map(item => item.replace(/<li>/g, ''))

            // removing the last empty string
            if (updatedInstructions?.length > 0 && updatedInstructions[updatedInstructions.length - 1]?.trim() === "") {
              updatedInstructions.pop();
            }

            // setting addtional member's instructions against their customerid
            setAdditionalMembersInstructions((prev) => {
              return { ...prev, [member?.customerid]: updatedInstructions };
            });
          }
        }
      }
    }
  }, []);

  const renderCoupon = (data) => {
    let str = "Coupon Discount";

    if (data?.coupon?.code?.startsWith("ADDFAMILY")) {
      str = `Member Discount (${coupon?.discount}%)`;
    }
    return str;
  };


  //Additional Member Sorting
  const additionalMembers = bookingData?.booking_status !== "cancelled" || bookingData?.pickup_status !== "cancelled" ?
    bookingData?.additional_members?.filter(
      (member) => { return member?.booking_status !== "cancelled" || member?.pickup_status !== "cancelled"; })
    : bookingData?.additional_members??[];
  const sortedBookingIds = additionalMembers?.map((member) => member?.id)?.sort((a, b) => a - b);
  const additionalMemberSorting = (members, sortedBookingIds) => {
    let finalMembers = [];
    sortedBookingIds?.map((bookingid) => {
      let tempMember = members?.find((member) => { return member?.id === bookingid });
      tempMember && finalMembers.push(tempMember);
    });

    return finalMembers;
  };
  const sortedAdditionalMembers = additionalMemberSorting(additionalMembers, sortedBookingIds);

  return (
    <>
    <AppLayout>
      {bookingData?.booking_status === "cancelled" ||
      bookingData?.pickup_status == "cancelled" ? (
        <CancelledOrder details={bookingData} />
      ) : (
        <div className={style.bookingSummary}>
          <h1>Booking Summary</h1>

          <div className={style.bookingDiv}>
            {/**HEADER details */}

            <div className={style.bookingHeader}>
              <div className={style.bookingText}>
                <span>Booking ID</span>
                <span>{bookingData?.pk}</span>
              </div>
              <div className={style.bookingText}>
                <span>Patient</span>
                <span>{sortedAdditionalMembers?.length + 1}</span>
              </div>
              <div className={style.bookingText}>
                <span>Grand Total</span>
                <span>
                  ₹
                  {bookingData?.amount?.total_amount +
                    bookingData?.amount?.subscription_amount +
                    bookingData?.amount?.phlebo_cost -
                    bookingData?.amount?.subscription_discount_amount -
                    bookingData?.amount?.coupon_discount -
                    bookingData?.amount?.giftcard -
                    bookingData?.amount?.redcash -
                    bookingData?.amount?.referral}
                </span>
              </div>
            </div>

            {/**Booking Main */}
            <div className={style.bookingMain}>
              <h2>Patient Information</h2>

              <div className={style.bookingMainChild}>
                <div className={style.userInfoCont}>
                  <div className={style.userName}>
                    {bookingData?.customer_name}{" | "} 
                    <span>
                    {bookingData?.customer_age}{" | "}
                    {bookingData?.customer_gender} 
                    </span>
                  </div>
                </div>
                <div className={style.report}>
                    <p>Report Time</p>
                </div>

                    <div className={style.patientNameAndTests}>
                      {/* <h4>Tests</h4> */}
                      {bookingData?.packages?.map((item, index) => {
                        let samples = item?.sample_types?.map(
                          (sample) => {
                            if (sample?.display_name) { return sample?.display_name }
                          }) ?? [];
                        return (
                          <>
                            <div key={index} className={style.testCont}>
                              <h4>
                                {item?.name?.startsWith("Recommendation Package")
                                  ? "Your Special Package"
                                  : item?.name}
                              </h4>

                              <span className={style.colorBlue}>
                                {/* Report Time :{" "} */}
                                {item?.tat_time
                                  ? `${item?.tat_time}`
                                  : "Not Available"}{" "}
                              </span>
                            </div>
                            {samples?.length > 0 &&
                              <div key={index} className={style.sampleType}>
                                <p>Sample Type</p>
                                <span>
                                  {samples?.join(", ")}{" "}
                                </span>
                              </div>
                            }
                          </>
                        );
                      })}
                    </div>

                {testInstructions.length > 0 && (
                  <div className={style.testInstructions}>
                    <h3>Test Instructions</h3>
                    <div className={style.testInstructions__container}>
                      <ul>
                        {/* {testInstructions.length === 1 && (
                          <li>{testInstructions[0]}</li>
                        )}
                        {testInstructions.length > 1 && !showMore && (
                          <li>
                            {testInstructions[0]}{" "}
                            <span
                              className={style.showMoreLess}
                              onClick={() => setShowMore(true)}
                            >
                              more
                            </span>{" "}
                          </li>
                        )}
                        {showMore && */}
                         { testInstructions.map((item, index) => {
                            return (
                              <li key={index}>
                                {item}{" "}
                                {/* {index === testInstructions.length - 1 && (
                                  <span
                                    className={style.showMoreLess}
                                    onClick={() => setShowMore(false)}
                                  >
                                    less
                                  </span>
                                )} */}
                              </li>
                            );
                          })}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {sortedAdditionalMembers?.length>0
                && sortedAdditionalMembers?.map((main, index) => {
                    // getting the instructions and show more value for a particular additional member
                    const instructions =
                      additionalMembersInstructions[main?.customerid];
                    // const showMore = additionalShowMore[main.customerid];

                    return (
                      <div key={main?.id} className={style.bookingMainChild}>
                        <div className={style.userInfoCont}>
                          <div className={style.userName}>
                            {main.customer_name}{" | "}
                            <span>
                            {main?.customer_age}{" | "}{main?.customer_gender}
                            </span>
                          </div>
                        </div>
                        <div className={style.report}>
                          <p>Report Time</p>
                        </div>
                        <div className={style.patientNameAndTests}>
                          {/* <h4>Tests</h4> */}
                          {main?.packages?.map((item, index) => {
                            let samples = item?.sample_types?.map(
                              (sample) => {
                                if (sample?.display_name) { return sample?.display_name }
                              }) ?? [];
                            return (
                              <>
                                <div key={index} className={style.testCont}>
                                  <h4>
                                    {item?.name?.startsWith(
                                      "Recommendation Package"
                                    )
                                      ? "Your Special Package"
                                      : item?.name}
                                  </h4>
                                  <span className={style.colorBlue}>
                                    {/* Report Time :{" "} */}
                                    {item?.tat_time
                                      ? `${item?.tat_time}`
                                      : "Not Available"}{" "}
                                  </span>
                                </div>
                                {samples?.length > 0 &&
                                  <div key={index} className={style.sampleType}>
                                    <p>Sample Type</p>
                                    <span>
                                      {samples?.join(", ")}{" "}
                                    </span>
                                  </div>
                                }
                              </>
                            );
                          })}
                        </div>

                        {instructions?.length > 0 && (
                          <div className={style.testInstructions}>
                            <h3>Test Instructions</h3>
                            <div className={style.testInstructions__container}>
                              <ul>
                                {/* {instructions.length === 1 && (
                                  <li>{instructions[0]}</li>
                                )}
                                {instructions.length > 1 && !showMore && (
                                  <li>
                                    {instructions[0]}{" "}
                                    <span
                                      className={style.showMoreLess}
                                      onClick={() =>
                                        setAdditionalShowMore((prev) => {
                                          return {
                                            ...prev,
                                            [main.customerid]: true,
                                          };
                                        })
                                      }
                                    >
                                      more
                                    </span>
                                  </li>
                                )}
                                {instructions?.length > 1 &&
                                  showMore && */}
                                 { instructions?.map((item, index) => {
                                    return (
                                      <li key={index}>
                                        {item}
                                        {/* {index === instructions.length - 1 && (
                                          <span
                                            className={style.showMoreLess}
                                            onClick={() =>
                                              setAdditionalShowMore((prev) => {
                                                return {
                                                  ...prev,
                                                  [main.customerid]: false,
                                                };
                                              })
                                            }
                                          >
                                            less
                                          </span>
                                        )} */}
                                      </li>
                                    );
                                  })}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
              }

              <div className={style.paymentInfo}>
                <h2>Booking & Payment Information</h2>

                <div className={style.paymentDetails}>
                  <div className={style.paymentTop}>
                    <div className={style.child}>
                      <span>Address</span>
                      <span>
                        {" "}
                        {`${
                          bookingData?.customer_address
                            ? bookingData?.customer_address
                            : ""
                        }${
                          bookingData?.address_line2
                            ? ", " + bookingData?.address_line2
                            : ""
                        }${
                          bookingData?.landmark
                            ? ", " + bookingData?.landmark
                            : ""
                        }${bookingData?.city ? ", " + bookingData?.city : ""}${
                          bookingData?.customer_pincode
                            ? ", " + bookingData?.customer_pincode
                            : ""
                        }`}
                      </span>
                    </div>

                    <div className={style.child}>
                      <span>Sample Collection Date</span>
                      <span>{bookingData?.collection_date}</span>
                    </div>
                    <div className={style.child}>
                      <span>Sample Collection time</span>
                      <span>
                        {bookingData?.collection_slot?.start_time1hr} -{" "}
                        {bookingData?.collection_slot?.end_time1hr}
                      </span>
                    </div>
                  </div>
                      <div className={style.orderDetails}>
                        <h4>Order Details</h4>
                        <div className={style.orderAmount}>
                          <div className={style.child}>
                            <span>Item Total</span>
                            <span>
                              ₹
                              {bookingData?.amount?.total_amount -
                                ((bookingData?.amount?.hard_copy_cost ?? 0) + (bookingData?.amount?.diagnostic_cost ?? 0))}
                            </span>
                          </div>

                          {bookingData?.amount?.phlebo_cost > 0 ? (
                            <div className={style.child}>
                              <span>Sample Collection Charges</span>
                              <span>
                                {bookingData?.amount?.phlebo_cost
                                  ? "₹" + bookingData?.amount?.phlebo_cost
                                  : "Free"}
                              </span>
                            </div>
                          ) : null}

                          {bookingData?.amount?.diagnostic_cost > 0 && (
                            <div className={style.child}>
                              <p>
                                Diagnostic Fee{" "}
                                <InfoRoundedIcon
                                  className={style.infoIcon}
                                  onClick={() => setDiagnosticDrawerOpen(true)}
                                />
                              </p>
                              <p>₹{bookingData?.amount?.diagnostic_cost}</p>
                            </div>
                          )}

                          {bookingData?.amount?.diagnostic_cost > 0 && (
                            <div className={style.child}>
                              <p>Report & Diet Consultation</p>
                              <p> <span style={{ textDecorationLine: "line-through" }}>₹299</span>
                                <span style={{ color: "#31CCB0" }}> &nbsp; Free</span>
                              </p>
                            </div>)}

                          {bookingData?.amount?.hard_copy_cost > 0 ? (
                            <div className={style.child}>
                              <span>Hard Copy Charges</span>
                              <span>₹{bookingData?.amount?.hard_copy_cost}</span>
                            </div>
                          ) : null}

                          {bookingData?.amount?.subscription_amount ? (
                            <div className={style.child}>
                              <span>VIP Membership</span>
                              <span>
                                ₹{bookingData?.amount?.subscription_amount}
                              </span>
                            </div>
                          ) : null}

                          {bookingData?.amount?.subscription_discount_amount ? (
                            <div className={style.child}>
                              <span>VIP Discount</span>
                              <span>
                                -₹
                                {bookingData?.amount?.subscription_discount_amount}
                              </span>
                            </div>
                          ) : null}

                          {bookingData?.amount?.coupon_discount ? (
                            <div className={style.child}>
                              <span>
                                {renderCoupon(bookingData)}
                              </span>
                              <span>
                                -&nbsp;₹{bookingData?.amount?.coupon_discount}
                              </span>
                            </div>
                          ) : null}

                          {bookingData?.amount?.giftcard ? (
                            <div className={style.child}>
                              <span>Giftcard Applied</span>
                              <span>-₹{bookingData?.amount?.giftcard}</span>
                            </div>
                          ) : null}

                          {bookingData?.amount?.redcash ? (
                            <div className={style.child}>
                              <span>Redcash Applied</span>
                              <span>-₹{bookingData?.amount?.redcash}</span>
                            </div>
                          ) : null}

                          {bookingData?.amount?.referral ? (
                            <div className={style.child}>
                              <span>Referral Applied</span>
                              <span>-₹{bookingData?.amount?.referral}</span>
                            </div>
                          ) : null}
                        </div>

                    {/* <div className={`${style.totalPaid} ${style.child}`}>
                        <span>Total paid amount</span>
                        <span>₹{bookingData?.amount?.paid_amount}</span>
                      </div> */}

                    <div className={`${style.totalFinalAmount} ${style.child}`}>
                      <h4>
                        {bookingData?.amount?.receivable_amount !== 0
                          ? "Payable Amount"
                          : " Paid Amount"}
                      </h4>
                      <span>
                        ₹
                        {bookingData?.amount?.receivable_amount > 0
                          ? bookingData?.amount?.receivable_amount
                          : (bookingData?.amount?.paid_amount-bookingData?.amount?.redcash??0)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {(bookingData?.phlebo?.fullname || bookingData?.phlebo?.name) && (
              <div>
                <h2>Sample Collector Information</h2>
                <div className={style.sampleCollect}>
                  <div className={style.child}>
                    {" "}
                    <span>Sample Collector Name</span>
                    {bookingData?.phlebo?.fullname ?? bookingData?.phlebo?.name}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </AppLayout>
    {diagnosticDrawerOpen && (
        <SwipeableDrawer
          open={diagnosticDrawerOpen}
          onOpen={() => { }}
          onClose={() => {
            setDiagnosticDrawerOpen(false);
          }}
          anchor={getDrawerAnchor()}
          sx={{
            "& .MuiDrawer-paper": {
              height: getDrawerHeight("auto"),
              borderRadius: getDrawerBorderRadius("15px 15px 0 0"),
            },
          }}
        >
          <div className={style.diagnosticChargesDrawer} style={{ width: deviceType === 'mobile' &&  "100%"}}>
            <div className={style.diagnosticDrawerHeadCont}>
              <h6>Diagnostic Fee</h6>
              <RxCross2 onClick={() => setDiagnosticDrawerOpen(false)} />
            </div>
            <div className={style.diagnosticChargesMsgCont}>
              <p>
                This fee is collected to ensure the safety, handling and integrity of your sample. We follow the following processes and guidelines to ensure the highest quality standards
              </p>
              <p>
                <ul>
                  <li>Vaccinated phlebotomists</li>
                  <li>Company-provided sanitized sealed kits</li>
                  <li>Special temp control bags with temperature display to protect the sample integrity</li>
                  <li>Internal Lab Quality Control</li>
                  <li>Assured Convenience with Home Sample Collection</li>
                  <li>Safety and Emergency Care Training</li>
                </ul>
              </p>
            </div>
          </div>
        </SwipeableDrawer>
      )}
    </>
  );
};


export async function getServerSideProps(context) {
  let id = context.query.idSlug;
  let bookingData = {};

  const bookingDataRes = await fetch(
    `${process.env.API_URL}/api/v1/communication/bookingverification/${id}/view`
  );
  if (bookingDataRes.status >= 200 && bookingDataRes.status <= 299)
    bookingData = await bookingDataRes.json();

  return {
    props: {
      bookingData,
    },
  };
}

export default BCV;