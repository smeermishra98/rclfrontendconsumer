import React, { useState } from "react";
import { AdditionalMembers, Booking } from "../../src/providers/types";
import GrayBorderBox from "../GrayBorderBox";
import PackageDetailsDrawer from "../packageDetailsDrawer/packageDetailsDrawer";
import styles from "./booking.module.scss";
import useInstructions from "./useInstructions";
import { useDeviceType } from "../../customHooks";
import ViewEditBooking from "../ViewBooking/vieweditbooking";

interface IProps {
  bookingDetails: Booking;
}

interface TitleProps {
  title: string;
  gender?: string;
  age?: string | number;
}

interface MemberPackageProps {
  item: any;
  setShowPDP: React.Dispatch<React.SetStateAction<boolean>>;
  setPdpInfo: React.Dispatch<React.SetStateAction<any>>;
}

interface AdditionalMemberProps {
  member: AdditionalMembers;
  setShowPDP: React.Dispatch<React.SetStateAction<boolean>>;
  setPdpInfo: React.Dispatch<React.SetStateAction<any>>;
}

// component to display member name
const Title: React.FC<TitleProps> = ({ title, age, gender }) => {
  return (
    <p className={styles["bookingDetails__name"]}>
      {capitalizeName(title)} {age && `| ${age}`} {gender && `| ${gender}`}
    </p>
  );
};

// component to list all the packages
const MemberPackage: React.FC<MemberPackageProps> = ({
  item,
  setPdpInfo,
  setShowPDP,
}) => {
  return (
    <div className={styles["bookingDetails__package"]}>
      <span />
      <p
        onClick={() => {
          setShowPDP(true);
          setPdpInfo(item);
        }}
      >
        {item?.name}
      </p>
    </div>
  );
};

// component for additional Displaying additional member
const AdditionalMember: React.FC<AdditionalMemberProps> = ({
  member,
  setPdpInfo,
  setShowPDP,
}) => {
  const { testInstructions, showMore, setShowMore } = useInstructions(
    member?.packages
  );

  return (
    <div className={styles["bookingDetails__members__additional--member"]}>
      <Title
        title={member.customer_name}
        age={member.customer_age}
        gender={member.customer_gender}
      />
      <div className={styles.bookingDetails__packages}>
        {member.packages.map((item, index) => {
          return (
            <MemberPackage
              key={index}
              setShowPDP={setShowPDP}
              setPdpInfo={setPdpInfo}
              item={item}
            />
          );
        })}
      </div>
      {testInstructions?.length > 0 && (
        <div className={styles.bookingDetails__instructions}>
          <Title title="Test Preparations" />
          <div className={styles.bookingDetails__instructions__container}>
            <ul>
              {testInstructions.length === 1 && <li>{testInstructions[0]}</li>}
              {testInstructions.length > 1 && !showMore && (
                <>
                  <li>
                    {testInstructions[0]}{" "}
                    <span
                      className={styles.bookingDetails__instructions__toggle}
                      onClick={() => setShowMore(true)}
                    >
                      more
                    </span>{" "}
                  </li>
                </>
              )}
              {testInstructions.length > 1 &&
                showMore &&
                testInstructions.map((instruction, index) => (
                  <li key={index}>
                    {instruction}{" "}
                    {index === testInstructions.length - 1 && (
                      <span
                        onClick={() => setShowMore(false)}
                        className={styles.bookingDetails__instructions__toggle}
                      >
                        less
                      </span>
                    )}{" "}
                  </li>
                ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

const capitalizeName = (name: string) =>
  name?.slice(0, 1).toUpperCase() + name?.slice(1);

const BookingDetails: React.FC<IProps> = ({ bookingDetails }) => {
  const [showPDP, setShowPDP] = useState<boolean>(false);
  const [pdpInfo, setPdpInfo] = useState<any>("");
  const deviceType = useDeviceType();
  const results = bookingDetails;
  const additionalMembers = results?.additional_members?.filter(
    (member: AdditionalMembers, index: number) => {
    return member?.booking_status === "order booked" || member?.booking_status==="phlebo assigned";
    }
  );

  //Additional Member Sorting
  const sortedBookingIds = additionalMembers?.map((member: AdditionalMembers) => member?.id).sort((a: number, b: number) => a - b);
  const additionalMemberSorting = (members: AdditionalMembers[], sortedBookingIds: number[]) => {
    let finalMembers = [];
    sortedBookingIds?.map((bookingid) => {
      let tempMember = members?.find((member) => { return member?.id === bookingid });
      tempMember && finalMembers.push(tempMember);
    });

    return finalMembers;
  };
  const sortedAdditionalMembers = additionalMemberSorting(additionalMembers, sortedBookingIds);


  const { testInstructions, showMore, setShowMore } = useInstructions(
    results?.packages
  );
  
  return (
    <>
      <div className={styles.bookingDetails}>
        <div className={styles.editbooking}>
        <h3>Booking Details</h3>
        {deviceType==="mobile" && bookingDetails?.booking_type!=="b2b" && !bookingDetails?.center && !bookingDetails?.phlebo_start_time && bookingDetails?.booking_status !== "cancelled" && bookingDetails?.pickup_status !== "cancelled" && !bookingDetails?.phlebo_end_time && <ViewEditBooking bookingDetails={bookingDetails} />}
        </div>
        <GrayBorderBox className={styles.bookingDetails__members}>
          {/* main member */}
          <div
            className={styles.bookingDetails__members__main}
            style={{
              borderBottom:
                additionalMembers?.length > 0 ? "1px solid #d9d9d9" : "",
              padding: additionalMembers?.length === 0 ? "0px" : "",
            }}
          >
            <Title
              title={results?.customer_name}
              age={results?.customer_age}
              gender={results?.customer_gender}
            />
            <div className={styles.bookingDetails__packages}>
              {results?.packages?.map((item, index) => {
                return (
                  <MemberPackage
                    key={index}
                    setShowPDP={setShowPDP}
                    setPdpInfo={setPdpInfo}
                    item={item}
                  />
                );
              })}
            </div>

            {testInstructions?.length > 0 && (
              <div className={styles.bookingDetails__instructions}>
                <Title title="Test Preparations" />
                <div className={styles.bookingDetails__instructions__container}>
                  <ul>
                    {testInstructions.length === 1 && (
                      <li>{testInstructions[0]}</li>
                    )}
                    {testInstructions.length > 1 && !showMore && (
                      <>
                        <li>
                          {testInstructions[0]}{" "}
                          <span
                            className={
                              styles.bookingDetails__instructions__toggle
                            }
                            onClick={() => setShowMore(true)}
                          >
                            more
                          </span>{" "}
                        </li>
                      </>
                    )}
                    {testInstructions.length > 1 &&
                      showMore &&
                      testInstructions.map((instruction, index) => (
                        <li key={index}>
                          {instruction}{" "}
                          {index === testInstructions.length - 1 && (
                            <span
                              onClick={() => setShowMore(false)}
                              className={
                                styles.bookingDetails__instructions__toggle
                              }
                            >
                              less
                            </span>
                          )}{" "}
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* additional members */}
          {sortedAdditionalMembers?.length > 0 && (
            <div className={styles.bookingDetails__members__additional}>
              {sortedAdditionalMembers?.map(
                (member: AdditionalMembers, index: number) => {
                  return (
                    <AdditionalMember
                      key={index}
                      member={member}
                      setPdpInfo={setPdpInfo}
                      setShowPDP={setShowPDP}
                    />
                  );
                }
              )}
            </div>
          )}
        </GrayBorderBox>
      </div>
      {/* @ts-ignore */}
      <PackageDetailsDrawer
        packageDetails={pdpInfo}
        showPackageDetailsDrawer={showPDP}
        setShowPackageDetailsDrawer={setShowPDP}
      />
    </>
  );
};

export default BookingDetails;
