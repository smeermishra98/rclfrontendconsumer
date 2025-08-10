import React, { useEffect, useState } from 'react';
import PlaneCrown from "../../assets/svg/PlaneCrown.svg";
import styles from "./bookingConfirmed.module.css";
import TestInstructions from './TestInstructions';

const AddonBookingInfo = ({addMember, bookingDetails}) => {
  const [isVip, setIsVip] = useState(false);
  const [testInstructions, setTestInstructions] = useState([]);
  const [testShowMore, setTestShowMore] = useState(false);

  useEffect(() => {
    if (bookingDetails?.amount?.subscription_discount_amount > 0) setIsVip(true)
  }, [bookingDetails])

  useEffect(() => {
    let instructionObj = {};
    let maxFasting = '';
      let daysFasting = false;

      const packages = addMember?.packages;

      if (packages.length > 0) {
        for (let i = 0; i < packages?.length; i++) {
          const curPackage = packages[i];
          const instruction = curPackage?.specimen_instructions;
          const fasting = curPackage?.fasting_time;

          if(fasting) {
            const fastingArr = fasting.replace(/-/g, " ").split(" ");

            if(fastingArr.includes("day") || fastingArr.includes("days")) {
              daysFasting = true;

              const fastingNumber = fastingArr?.filter(cur => +cur > 0);
              const fastingConverted = fastingNumber.map(cur => +cur);
              const maxNumber = Math.max(...fastingConverted);

              maxFasting = maxNumber;
              instructionObj[`${maxFasting} day/days of fasting required`] = ''
            } else if(!daysFasting) {
              const fastingNumber = fastingArr?.filter(cur => +cur > 0);
              const fastingConverted = fastingNumber.map(cur => +cur);
              const maxNumber = Math.max(...fastingConverted);
  
              if(maxNumber > maxFasting) {
                delete instructionObj[maxFasting];
                maxFasting = maxNumber;
                instructionObj[maxFasting] = ``;
              }
            }

          }

          if (instruction) {
            instructionObj[instruction] = "";
          }
        }

        const instructions = Object.keys(instructionObj);

        setTestInstructions(instructions);
      }
  }, []);

  return (
    <div className={styles.verificationMain}> 
      <h3> {isVip ? <PlaneCrown /> : null} {addMember?.designation} {addMember?.customer_name}</h3>
      <span className={styles.dullText}>TEST / PACKAGE NAME</span>
      <div className={styles.packageNameDiv}>
          {addMember?.packages.map((pack) => {
            return <div key={pack.id} className={styles.packNameDiv}>
              <span className={styles.packName}>{pack?.name}</span>
              <span className={styles.packPrice}>₹{pack?.package_city_prices?.offer_price ?? pack?.offer_price}</span>
            </div>
          })}
      </div>
      {addMember?.packages?.length > 0 && <TestInstructions setShowMore={setTestShowMore} showMore={testShowMore} instructions={testInstructions} />}
      {/* <hr className={styles.horizontalLine} />
      <span className={styles.dullText}>OPTIONAL</span>
      <span className={styles.infoEmail}>You can also send reports to this contact</span>
      <input placeholder='Select from contact List' className={styles.emailInput} /> */}
    </div>
  )
}

export default AddonBookingInfo