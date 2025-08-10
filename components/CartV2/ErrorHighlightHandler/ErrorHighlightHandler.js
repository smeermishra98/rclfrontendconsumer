import { useEffect } from "react";
import { useSelector } from "react-redux";
import { RED_CART_ERROR_MESSAGES } from "../../../shared/variables";
import { useCart } from "../../../src/providers/cart";
import { selectAddresses, selectMembers } from "../../../src/slice/userSlice";
import AlertSnackbar from "../AlertSnackbar/AlertSnackbar";

const ErrorHighlightHandler = () => {

  const { error, setError, errorMessage, setErrorMessage, cart, collectionSlot, collectionDate, availableSlots } = useCart()
  const members = useSelector(selectMembers);
  const addresses = useSelector(selectAddresses);

  const scrollToErrorElement = (ele) => {
    ele.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "center",
    })
  }

  useEffect(() => {
    if (errorMessage) {
      if (errorMessage === RED_CART_ERROR_MESSAGES.add_member) {
        let ele = document.getElementById("add-edit-member")
        if (ele) {
          // console.log(ele);
          scrollToErrorElement(ele);
          let inputEles = ele.getElementsByTagName('input')
          // inputEles.item(0).focus()
          for (const ele of inputEles) {
            if (!ele.value) {
              // ele.classList.add(styles.errorHighlight)
              ele.style.borderColor = "#e5184e"
            }
            // else {
            //   ele.classList.remove(styles.errorHighlight)
            //   ele.style.borderColor = "#f6f6f6"
            // }
          }
          let addMemberButton = ele.getElementsByTagName('button')
          if (addMemberButton) {
            addMemberButton.item(0).style.borderColor = "#e5184e"
          }
        }
        return
      }
      if (errorMessage === RED_CART_ERROR_MESSAGES.map_member) {
        let isScrolled = false
        cart.forEach((item) => {
          if (!item.members.length) {
            members && members.forEach((member) => {
              let memberCard = document.getElementById("item-" + item.product.id + "-member-" + member.id)
              if (memberCard) {
                memberCard.style.borderColor = '#e5184e'
                // let memberCardCheckBox = memberCard.getElementsByTagName('span')
                let memberCardCheckBox = document.getElementById("item-" + item.product.id + "-member-" + member.id + "-checkbox")
                if (memberCardCheckBox?.parentElement) {
                  // memberCardCheckBox.item(0).style.color = '#e5184e'
                  memberCardCheckBox.parentElement.style.color = '#e5184e'
                }
                if (!isScrolled) {
                  scrollToErrorElement(memberCard);
                  isScrolled = true;
                }
              }
            })
            // let membersCont = document.getElementById("members-item-" + item.product.id)
            // if (membersCont) {
            //   let membersCard = membersCont.getElementsByTagName('div')
            //   for (const memberCard of membersCard) {
            //     memberCard.style.borderColor = '#e5184e'
            //     let memberCheckbox = memberCard.getElementsByTagName('span')
            //     memberCheckbox.item(0).style.color = '#e5184e'
            //   }
            // }
            let addMember = document.getElementById("add-member-item-" + item.product.id)
            if (addMember) {
              addMember.style.color = '#e5184e'
            }
          }
        })
        return
      }

      if (errorMessage === RED_CART_ERROR_MESSAGES.address) {
        let firstAddAddr = document.getElementById('first-add-address');
        if (firstAddAddr) {
          firstAddAddr.style.borderColor = '#FFB452'
          scrollToErrorElement(firstAddAddr);
        }

        // let addressForm = document.getElementById("cart-address-form");
        // if (addressForm) {
        //   scrollToErrorElement(addressForm);
        //   let inputElems = addressForm.getElementsByTagName('input')
        //   for (const ele of inputElems) {
        //     if (!
        //       (ele.id === "cart-address-form-locality-input"
        //         || ele.id === "cart-address-form-pincode-input"
        //         || ele.id === "cart-address-form-city-input")
        //       && ele.value === ""
        //     ) {
        //       ele.style.borderColor = '#e5184e'
        //     }
        //   }
        //   let ele = document.getElementById("cart-address-form-locality")
        //   if (ele && !inputElems.item(0).value)
        //     ele.style.borderColor = '#e5184e'
        //   ele = document.getElementById("cart-address-form-submit")
        //   if (ele) {
        //     ele.style.borderColor = '#FFB452'
        //   }
        // }
      }

      if (errorMessage === RED_CART_ERROR_MESSAGES.slot) {
        let slotsContainer = document.getElementById("cart-slots-" + collectionDate);
        if (slotsContainer) {
          scrollToErrorElement(slotsContainer);
          let slots = slotsContainer.getElementsByTagName('div')
          if (slots.length) {
            for (const slot of slots) {
              slot.style.borderColor = '#e5184e'
            }
          }
        } else {
          let collectionDateCont = document.getElementById("cart-collection-date-cont")
          scrollToErrorElement(collectionDateCont)
          let collectionDates = collectionDateCont.getElementsByTagName('div')
          for (const date of collectionDates) {
            date.style.borderColor = '#e5184e'
          }
        }
      }

      if (errorMessage === RED_CART_ERROR_MESSAGES.city_pincode_click || errorMessage === RED_CART_ERROR_MESSAGES.city_pincode_click_no_locality) {
        console.log(errorMessage);
        let ele = document.getElementById("cart-address-form-locality")
        if (ele) {
          ele.style.borderColor = '#e5184e'
          scrollToErrorElement(ele);
        }
        setTimeout(() => {
          let ele = document.getElementById("cart-address-form-locality")
          if (ele)
            ele.style.borderColor = '#F6F6F6'
        }, 5000)
        return;
      }
    } else {
      error && setError(false);
    }
  }, [errorMessage])

  useEffect(() => {
    if (errorMessage === RED_CART_ERROR_MESSAGES.add_member) {
      let allPackagesMapped = true
      cart.forEach((item) => {
        if (!item.members.length) {
          allPackagesMapped = false
        }
      })
      allPackagesMapped && setErrorMessage("");
      return;
    }

    if (errorMessage === RED_CART_ERROR_MESSAGES.map_member) {
      let allPackagesMapped = true
      cart.forEach((item) => {
        if (!item.members.length) {
          allPackagesMapped = false
          members && members.forEach((member) => {
            let memberCard = document.getElementById("item-" + item.product.id + "-member-" + member.id)
            if (memberCard) {
              memberCard.style.borderColor = '#e5184e'
              // let memberCardCheckBox = memberCard.getElementsByTagName('span')
              let memberCardCheckBox = document.getElementById("item-" + item.product.id + "-member-" + member.id + "-checkbox")
              if (memberCardCheckBox?.parentElement) {
                // memberCardCheckBox.item(0).style.color = '#e5184e'
                memberCardCheckBox.parentElement.style.color = '#e5184e'
              }
            }
          })

          let addMember = document.getElementById("add-member-item-" + item.product.id)
          if (addMember) {
            addMember.style.color = '#e5184e'
          }
        } else {
          members && members.forEach((member) => {
            let memberCard = document.getElementById("item-" + item.product.id + "-member-" + member.id)
            if (memberCard) {
              if (memberCard.style.borderColor === 'rgb(229, 24, 78)')
                memberCard.style.borderColor = '#F6F6F6'
              // let memberCardCheckBox = memberCard.getElementsByTagName('span')
              let memberCardCheckBox = document.getElementById("item-" + item.product.id + "-member-" + member.id + "-checkbox")
              if (memberCardCheckBox?.parentElement) {
                let isMappedMember =
                  item.members.some((mappedMember) => {
                    if (mappedMember.id === member.id)
                      return true;
                    return false
                  })
                if (isMappedMember) {
                  // memberCardCheckBox.item(0).style.color = 'rgba(49, 204, 176, 1)'
                  memberCardCheckBox.parentElement.style.color = 'rgba(49, 204, 176, 1)'
                } else {
                  // memberCardCheckBox.item(0).style.color = 'rgba(112, 112, 112, 1)'
                  memberCardCheckBox.parentElement.style.color = 'rgba(112, 112, 112, 1)'
                }
              }
            }
          })
          let addMember = document.getElementById("add-member-item-" + item.product.id)
          if (addMember) {
            if (addMember.style.color = 'rgb(229, 24, 78)')
              addMember.style.color = '#659ac9'
          }
        }
      })
      allPackagesMapped && setErrorMessage("");
    }
  }, [cart])

  useEffect(() => {
    if (errorMessage === RED_CART_ERROR_MESSAGES.address)
      addresses && addresses?.length && setErrorMessage("");
  }, [addresses])

  useEffect(() => {
    if (errorMessage === RED_CART_ERROR_MESSAGES.slot) {

      let collectionDateCont = document.getElementById("cart-collection-date-cont")
      let collectionDates = collectionDateCont.getElementsByTagName('div')
      for (const date of collectionDates) {
        date.style.borderColor = '#a7a7a7'
      }

      let slotsContainer = document.getElementById("cart-slots-" + collectionDate);
      if (slotsContainer) {
        let slots = slotsContainer.getElementsByTagName('div')
        for (const slot of slots) {
          if (collectionSlot && collectionSlot.id)
            slot.style.borderColor = '#f6f6f6'
          else
            slot.style.borderColor = '#e5184e'
        }
      }
      collectionSlot && collectionSlot.id && setErrorMessage("")
    }
  }, [collectionSlot, availableSlots]) //availableSlots

  const getAutoHideTime = () => {
    if (
      errorMessage === RED_CART_ERROR_MESSAGES.add_member ||
      errorMessage === RED_CART_ERROR_MESSAGES.map_member ||
      errorMessage === RED_CART_ERROR_MESSAGES.address ||
      errorMessage === RED_CART_ERROR_MESSAGES.slot
    )
      return 1800000
    if (errorMessage && (errorMessage.includes(RED_CART_ERROR_MESSAGES.booking_failed) || errorMessage === RED_CART_ERROR_MESSAGES.coupon_invalid))
      return 10000
    return 5000
  }

  return (
    <AlertSnackbar message={errorMessage} setMessage={setErrorMessage} id={"cart"} autoHideTime={getAutoHideTime()} />
  )
}

export default ErrorHighlightHandler;