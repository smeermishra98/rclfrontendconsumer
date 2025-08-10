import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectMembers } from "../../../src/slice/userSlice";
import MemberCard from "../MemberCard/MemberCard";
import styles from "./Members.module.css"
import { ripple } from "../../../shared/utils";

const Members = ({ cartItem }) => {
  const dispatch = useDispatch()

  const [mappedMembers, setMappedMembers] = useState([]);
  const [showAllMembers, setShowAllMembers] = useState(false);
  const [sortedMembers, setSortedMembers] = useState([]);
  const [alertMessage, setAlertMessage] = useState("");
  const members = useSelector(selectMembers)

  // useEffect(() => {
  //   if (cartItem && cartItem.member) {
  //     let tmpMappedMembers = cartItem.member.map((mappedMem) => mappedMem.id)
  //     setMappedMembers([...tmpMappedMembers]);
  //   }
  // }, [cartItem])

  const isMemberMappedToCartItem = (memberId) => {
    let isMapped = false;
    if (cartItem && cartItem.members) {
      for (let index = 0; index < cartItem.members.length; index++) {
        const mappedMember = cartItem.members[index];
        if (mappedMember.id === memberId) {
          isMapped = true
          break;
        }
      }
    }
    // console.log("member isMapped", memberId, isMapped)

    return isMapped;

    // if (mappedMembers.includes(memberId))
    //   return true;
    // return false;
  }

  // useEffect(() => {
  //   if (!sortedMembers.length && cartItem) {
  //     let tmpMembers = [...members]
  //     // let mappedMembersForItem = [];
  //     tmpMembers.sort((a, b) => {
  //       if (isMemberMappedToCartItem(a.id))
  //         return -1
  //       if (isMemberMappedToCartItem(b.id))
  //         return 1
  //       return 0
  //     })
  //     setSortedMembers([...tmpMembers])
  //   }
  // }, [members])

  const viewMoreHandler = (e) => {
    ripple(e, 250)
    setShowAllMembers(true)
  }

  return (
    <>
      <div className={styles.membersCont} id={"members-item-" + cartItem.product.id}>
        {members && members?.map((member, index) => {
          if (index < 5 || showAllMembers) {
            return (
              <MemberCard
                key={member.id + "-" + index}
                product={cartItem?.product}
                packageName={cartItem?.product?.package?.name}
                member={member}
                isMapped={isMemberMappedToCartItem(member.id)}
              // alertMessage={alertMessage}
              // setAlertMessage={setAlertMessage}
              />
            )
          }
          // else if (isMemberMappedToCartItem(member.id)) {
          //   return (
          //     <MemberCard memberDetails={member} checked={isMemberMappedToCartItem(member.id)} />
          //   )
          // } 
          else
            return null;
        })}
      </div>
      {(members && members?.length > 5 && showAllMembers === false) ? (
        <button className={styles.membersViewMore} onClick={viewMoreHandler}>
          view more
        </button>
      ) : null}
      {/* <AlertSnackbar message={alertMessage} setMessage={setAlertMessage} autoHideTime={5000} elemId={"members"}/> */}
    </>
  )

}

export default Members;