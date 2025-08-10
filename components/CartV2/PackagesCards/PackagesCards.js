import React, { useEffect, useState } from "react";
import { BiChevronDown } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import CartDeleteIcon from "../../../assets/svg/cart-delete.svg";
import { ripple } from "../../../shared/utils";
import { useCart } from "../../../src/providers/cart";
import { selectUserDetails, setloginSliderstate } from "../../../src/slice/LoginPageSlice";
import { getMembers, resetAddedMember, selectAddedMember, selectMembers } from "../../../src/slice/userSlice";
import PackageDetailsDrawer from "../../packageDetailsDrawer/packageDetailsDrawer";
import ConfirmModal from "../../Prescription/confirm-modal/confirmModal";
import AddEditMember from "../AddEditMember/AddEditMember";
import AddEditMemberDrawer from "../AddEditMemberDrawer/AddEditMemberDrawer";
import Members from "../Members/Members";
import styles from "./PackagesCards.module.css";

const PackagesCards = () => {
  const dispatch = useDispatch()

  const { cart, addMembersToPackage, removePackageFromCart, uniqueMappedMembersIds, loading } = useCart();

  const [openAddMemberDrawer, setOpenAddMemberDrawer] = useState(false);
  const [productForMapping, setProductForMapping] = useState(null);
  const [packageDetailsId, setPackageDetailsId] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [packageToRemove, setPackageToRemove] = useState(null)
  const [firstMemberAddedPackages, setFirstMemberAddedPackages] = useState([]);
  const userDetails = useSelector(selectUserDetails);
  const members = useSelector(selectMembers);
  const addedMember = useSelector(selectAddedMember);

  const addMemberHandler = (e, product) => {
    ripple(e, 250);
    if (!userDetails?.user?.token) {
      dispatch(setloginSliderstate(true));
      return;
    }
    if (uniqueMappedMembersIds.length < 5)
      setProductForMapping(product);
    setOpenAddMemberDrawer(true);
  }

  useEffect(() => {
    if (addedMember && productForMapping) {
      (async () => {
        await addMembersToPackage(productForMapping?.id, [addedMember?.id], productForMapping.package);
        setProductForMapping(null)
        dispatch(resetAddedMember())
      })();
    }
  }, [addedMember])

  useEffect(() => {
    if (userDetails?.user?.token && !members) {
      dispatch(getMembers())
      return;
    }
  }, [userDetails])

  useEffect(() => {
    // if (userDetails?.user?.token) {
    let tempFirstMemberAddedPackages = []
    cart.forEach((cartItem) => {
      if (
        !firstMemberAddedPackages.includes(cartItem.product.package.id)
        && members?.length === 1
        && cartItem.product.id !== cartItem.product.package.id
        && !cartItem.members.length
      ) {
        addMembersToPackage(cartItem.product.id, [members[0]?.id], cartItem.product.package)
        tempFirstMemberAddedPackages.push(cartItem.product.package.id)
      }
    })
    setFirstMemberAddedPackages([...firstMemberAddedPackages, ...tempFirstMemberAddedPackages])
    // }
  }, [cart, members?.length])

  const packageNameClickHandler = (e, packageId) => {
    ripple(e, 250);
    setPackageDetailsId(packageId)
  }

  useEffect(() => {
    if (confirmDelete) {
      removePackageFromCart(packageToRemove.productId, packageToRemove.packageId, packageToRemove.cartItem);
      if (!userDetails?.user?.token) {
        setShowConfirmModal(false);
        setConfirmDelete(false);
        setPackageToRemove(null);
      }
    }
  }, [confirmDelete])

  useEffect(() => {
    if (!loading) {
      if (confirmDelete && showConfirmModal) {
        setShowConfirmModal(false);
        setConfirmDelete(false);
        setPackageToRemove(null);
      }
    }
  }, [loading])

  const removePackageHandler = (e, cartItem, productId, packageId, packageName) => {
    setPackageToRemove({
      cartItem,
      productId,
      packageId,
      packageName,
    })
    setShowConfirmModal(true);
  }

  const getPackageDetails = () => {
    if (packageDetailsId) {
      let idx = cart.findIndex((item) => {
        if (item.product.package.id === packageDetailsId)
          return true
        return false
      })
      return cart[idx].product.package;
    } else
      return {}
  }

  const getPackageName = (name) => {
    if (name && name?.match(/recommend/i))
      return 'Your Special Package'
    return (name ?? "");
  }

  return (
    <>
      <div className={styles.cart__package__card__wrapper}>
        {cart?.map((cartItem) => {
          let { product: d } = cartItem
          return (
            <div key={d?.id} className={styles.package__card__parent__div}>
              <div key={d?.id} className={styles.cart__package__mono__card}>
                <div className={styles.cart__package__left__div}>
                  <h6 onClick={(e) => { packageNameClickHandler(e, cartItem.product.package.id) }}>
                    {getPackageName(d?.package.name)}
                    <span>
                      <BiChevronDown />
                    </span>
                  </h6>
                  <p>Includes {d?.package?.parameter} tests</p>

                  <div className={styles.package__card__price__div} style={{ marginBottom: !userDetails?.user?.token || members?.length ? "16px" : "0" }}>
                    <p>₹{d?.package?.package_city_prices?.offer_price || d?.package?.offer_price}</p>

                    {
                      (d?.package?.package_city_prices?.offer_price || d?.package?.offer_price) !== (d?.package?.package_city_prices?.package_price || d?.package?.package_price)
                      && <span>₹ {d?.package?.package_city_prices?.package_price || d?.package?.package_price}</span>
                    }
                  </div>
                </div>
                <div className={styles.cart__package__right__div}>
                  <CartDeleteIcon
                    onClick={(e) => removePackageHandler(e, cartItem, cartItem.product.id, cartItem.product.package.id, cartItem.product.package.name)}
                    color="#E5184E"
                  />
                </div>
              </div>

              {userDetails?.user?.token && members?.length ? (
                <Members cartItem={cartItem} />
              ) : null}

              {!userDetails?.user?.token || members?.length ? (
                <>
                  <hr className={styles.package__card__divider} />
                  <div
                    id={"add-member-item-" + cartItem.product.id}
                    className={styles.package__card__add__member}
                    onClick={(e) => addMemberHandler(e, d)}
                  >
                    + Add Members
                  </div>
                </>
              ) : null}
            </div>
          )
        })}
      </div>

      {userDetails?.user?.token && (members?.length === 0) ? (
        <AddEditMember
          head={"Enter Patient Details"}
          submitButtonText={"Save & Continue"}
        // product={productForMapping}
        />
      ) : null}

      <AddEditMemberDrawer
        open={openAddMemberDrawer}
        setOpen={setOpenAddMemberDrawer}
        head={"Enter Patient Details"}
        submitButtonText={"Save & Continue"}
        product={productForMapping}
      />

      <PackageDetailsDrawer
        showPackageDetailsDrawer={!!packageDetailsId}
        setShowPackageDetailsDrawer={setPackageDetailsId}
        packageDetails={getPackageDetails()}
        showAdd={false}
        name={getPackageName(getPackageDetails().name)}
      />

      <ConfirmModal
        confirmMsg={`Remove <em>${packageToRemove ? getPackageName(packageToRemove.packageName) : ""}</em> from cart?`}
        openConfirmModal={showConfirmModal}
        setOpenConfirmModal={setShowConfirmModal}
        setConfirmModalRes={setConfirmDelete}
        showCircularProgress={confirmDelete && showConfirmModal}
      />
    </>
  );
}

export default PackagesCards;
