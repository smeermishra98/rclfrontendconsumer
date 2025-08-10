import React, { useState, useEffect } from "react";
import styles from "./MemberDiscount.module.scss";
import { useCart } from "../../../src/providers/cart";
import TwoMemberIcon from "../../../assets/svg/TwoMemberUnselect.svg";
import TwoMemberSelected from "../../../assets/svg/TwoMemberSelected.svg";
import ThreeMemberIcon from "../../../assets/svg/ThreeMemberUnselected.svg";
import ThreeMemberSelected from "../../../assets/svg/ThreeMemberSelected.svg";
import FourMemberIcon from "../../../assets/svg/FourMemberUnselected.svg";
import FourMemberSelected from "../../../assets/svg/FourMemberSelected.svg";
import DiscountModal from "./Modal/DiscountModal";

function MemberDiscount() {
  const { membersToPackageIds, cartInfo, cart,offer } = useCart();
  const [memberCount, setMemberCount] = useState<number>(0);
  const [open, setOpen] = useState<boolean>(false);
  const [discount, setDiscount] = useState({});
  const [isDiscountApplicable, setIsDiscountApplicable] = useState(false);

  const revokeVipAndMemberDiscount = () => {
    let revoke = false;
    if (cartInfo?.coupon?.coupon?.collection_charge) {
      revoke = true;
    }
    return revoke;
  };

  useEffect(() => {
    let onePlusOnePackagePresent = false;

    for (let i = 0; i < cart?.length; i++) {
      const element = cart[i];
      if (element.product?.package.no_patients > 1) {
        onePlusOnePackagePresent = true;
        break;
      }
    }

    if (
      cartInfo.totalPrice > 798 &&
      ( !offer?.type || offer.type === 'member_discount' ) &&
      cartInfo?.memberShipDiscount?.applied &&
      !onePlusOnePackagePresent &&
      !revokeVipAndMemberDiscount() && 
      !cartInfo?.coupon?.coupon?.should_autoapply
    ) {
      setMemberCount(membersToPackageIds.length);
      setIsDiscountApplicable(true);
    } else {
      setIsDiscountApplicable(false);
      setMemberCount(0);
    }
  }, [membersToPackageIds, cartInfo]);

  const modalHandler = (member: number, percent: number) => {
    setDiscount({
      member,
      percent,
    });
    setOpen(true);
  };

  return (
    <>
      <div className={styles.member__discount__wrapper}>
        <div className={styles.member__discount__container}>
          <div
            className={styles.mono__discount}
            onClick={() => modalHandler(1, 5)}
          >
            <div className={styles.member__svg}>
              {memberCount === 2 && isDiscountApplicable ? (
                <TwoMemberSelected />
              ) : (
                <TwoMemberIcon />
              )}
            </div>

            <p>
              {memberCount === 2 && isDiscountApplicable ? (
                <>
                  <span>5% discount Applied 🎉</span>
                </>
              ) : (
                <>
                  Add tests for 2 members & get <strong>5% off</strong>
                </>
              )}
            </p>
          </div>
          <div
            className={styles.mono__discount}
            onClick={() => modalHandler(2, 10)}
          >
            <div className={styles.member__svg}>
              {memberCount === 3 && isDiscountApplicable ? (
                <ThreeMemberSelected />
              ) : (
                <ThreeMemberIcon />
              )}
            </div>
            <p>
              {memberCount === 3 && isDiscountApplicable ? (
                <>
                  <span>10% discount Applied 🎉</span>
                </>
              ) : (
                <>
                  Add tests for 3 members & get <strong>10% off</strong>
                </>
              )}
            </p>
          </div>
          <div
            className={styles.mono__discount}
            onClick={() => modalHandler(3, 15)}
          >
            <div className={styles.member__svg}>
              {memberCount > 3 && isDiscountApplicable ? (
                <FourMemberSelected />
              ) : (
                <FourMemberIcon />
              )}
            </div>
            <p>
              {memberCount > 3 && isDiscountApplicable ? (
                <>
                  <span>15% discount Applied 🎉</span>
                </>
              ) : (
                <>
                  Add tests for 4 or more members & get <strong>15% off</strong>
                </>
              )}
            </p>
          </div>
        </div>

        <div
          className={styles.min__cart__val}
          style={{
            backgroundColor: cartInfo?.totalPrice > 798 ? "#fff" : "#FFF7E9",
          }}
        >
          <p>*Minimum cart amount ₹800</p>
        </div>
      </div>

      <DiscountModal open={open} setOpen={setOpen} discount={discount} />
    </>
  );
}

export default MemberDiscount;
