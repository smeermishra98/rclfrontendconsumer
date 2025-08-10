import React, { useState, useEffect } from "react";
import { SwipeableDrawer } from "@mui/material";
import { useSelector } from "react-redux";
import {
  getDrawerAnchor,
  getDrawerHeight,
  getDrawerBorderRadius,
} from "../../../../shared/utils";

import { useCart } from "../../../../src/providers/cart";
import { selectUserDetails } from "../../../../src/slice/LoginPageSlice";

// components
import ConfirmModalV5 from "../../../CartV5/ConfirmModalV5/ConfirmModalV5";

// styles
import styles from "./CartItemsDrawer.module.scss";

// imported SVG's
import CrossIcon from "../../../../assets/svg/crossIcon4.svg";
import DeleteIcon from "../../../../assets/svg/deleteIcon.svg";

const DeleteCartItemCard = ({ packDetails, cartItem }) => {
  // states
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [packageToRemove, setPackageToRemove] = useState(null);

  const userDetails = useSelector(selectUserDetails);

  // cart operations
  const { removePackageFromCart, loading } = useCart();

  useEffect(() => {
    if (confirmDelete) {
      removePackageFromCart(
        packageToRemove.productId,
        packageToRemove.packageId,
        packageToRemove.cartItem
      );
      if (!userDetails?.user?.token) {
        setShowConfirmModal(false);
        setConfirmDelete(false);
        setPackageToRemove(null);
      }
    }
  }, [confirmDelete]);

  useEffect(() => {
    if (!loading) {
      if (confirmDelete && showConfirmModal) {
        setShowConfirmModal(false);
        setConfirmDelete(false);
        setPackageToRemove(null);
      }
    }
  }, [loading]);

  const removePackageHandler = (
    e,
    cartItem,
    productId,
    packageId,
    packageName
  ) => {
    setPackageToRemove({
      cartItem,
      productId,
      packageId,
      packageName,
    });
    setShowConfirmModal(true);
  };

  const getPackageName = (name) => {
    if (name && name?.match(/recommend/i)) return "Your Special Package";
    return name ?? "";
  };

  // offerPrice
  const offerPrice =
    packDetails?.package_city_prices?.offer_price ?? packDetails?.offer_price;

  // mainPrice
  const packagePrice =
    packDetails?.package_city_prices?.package_price ??
    packDetails?.package_price;

  return (
    <>
      <div className={styles.deleteCartItemCard}>
        <div className={styles.deleteCartItemCard__name}>
          {packDetails?.name}
        </div>
        <div className={styles.deleteCartItemCard__priceAndDelete}>
          <div className={styles.deleteCartItemCard__priceAndDelete__price}>
            <span
              className={
                styles.deleteCartItemCard__priceAndDelete__price__offerPrice
              }
            >
              &#8377;
              {offerPrice}
            </span>
            {offerPrice !== packagePrice && (
              <span
                className={
                  styles.deleteCartItemCard__priceAndDelete__price__mainPrice
                }
              >
                &#8377;
                {packagePrice}
              </span>
            )}
          </div>
          <DeleteIcon
            className={styles.deleteCartItemCard__priceAndDelete__deleteIcon}
            onClick={(e) =>
              removePackageHandler(
                e,
                cartItem,
                cartItem.product.id,
                cartItem.product.package.id,
                cartItem.product.package.name
              )
            }
          />
        </div>
      </div>

      {/* Confirm Modal for Delete Cart Item Confirmation */}
      <ConfirmModalV5
        confirmMsg={`Remove <em>${
          packageToRemove ? getPackageName(packageToRemove.packageName) : ""
        }</em> from cart?`}
        openConfirmModal={showConfirmModal}
        setOpenConfirmModal={setShowConfirmModal}
        setConfirmModalRes={setConfirmDelete}
        showCircularProgress={confirmDelete && showConfirmModal}
      />
    </>
  );
};

const CartItemsDrawer = ({ showCartItemsDrawer, setShowCartItemsDrawer }) => {
  // cart operations
  const { cart } = useCart();
  return (
    <SwipeableDrawer
      open={showCartItemsDrawer}
      onOpen={() => setShowCartItemsDrawer(true)}
      onClose={() => setShowCartItemsDrawer(false)}
      anchor={getDrawerAnchor()}
      sx={{
        "& .MuiDrawer-paper": {
          height: getDrawerHeight(),
          borderRadius: getDrawerBorderRadius(),
        },
      }}
      ModalProps={{ keepMounted: false, disablePortal: true }}
    >
      <div className={styles.cartItemsDrawer}>
        <div className={styles.cartItemsDrawer__header}>
          <h2 className={styles.cartItemsDrawer__header__heading}>
            Selected {cart?.length === 1 ? " Test" : " Tests"}
          </h2>
          <div
            className={styles.cartItemsDrawer__header__crossContainer}
            onClick={() => setShowCartItemsDrawer(false)}
          >
            <CrossIcon
              className={styles.cartItemsDrawer__header__crossContainer__cross}
            />
          </div>
        </div>

        {cart?.map((cartItem) => {
          let { product: d } = cartItem;
          return (
            <DeleteCartItemCard
              packDetails={d?.package}
              key={d?.id}
              cartItem={cartItem}
            />
          );
        })}
      </div>
    </SwipeableDrawer>
  );
};

export { CartItemsDrawer as default, DeleteCartItemCard };
