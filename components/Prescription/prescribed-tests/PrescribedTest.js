import React, { useState, useEffect } from "react";
import styles from "./Prescribed.module.css";
import PackageDetailsDrawer from "../../packageDetailsDrawer/packageDetailsDrawer";
import AlertModal from "../alert-modal/alertModal";

import { useDispatch, useSelector } from "react-redux";
import { setloginSliderstate } from "../../../src/slice/LoginPageSlice";
import CircularProgress from "@mui/material/CircularProgress";
import { useCart } from "../../../src/providers/cart";
import DownArrow from "../../../assets/svg/downArr.svg";
import PlusIcon from "../../../assets/svg/PlusAdd.svg";
import HelpIcon from "../../../assets/svg/Help_pres.svg";
import CartBottomStripe from "../../search-v5/SearchMobile/CartBottomStripe/CartBottomStripe";

function PrescribedTest({ availablePackage, unavailablePackage, loading }) {
  const dispatch = useDispatch();
  const [packDetails, setPackDetails] = useState();
  const [openAlertModal, setOpenAlertModal] = useState(false);
  const [showPackageDetailsDrawer, setShowPackageDetailsDrawer] =
    useState(false);

  const { cart } = useCart();

  const stateToken = useSelector(
    (state) => state?.loginPageSlice?.userDetails?.user
  );

  useEffect(() => {
    let arr = [];

    if (typeof window !== undefined) {
      let user = JSON.parse(window.localStorage.getItem("user"));

      if (!user && !stateToken) {
        dispatch(setloginSliderstate(true));
      }
    }

    if (availablePackage && availablePackage.length) {
      availablePackage?.map((pack) => {
        arr.push(pack.id);
      });
    }

    let header = document.getElementById("mobile_title_bar");

    if (window.innerWidth < 768) {
      header.style.position = "fixed";
    }

    setCheckedState([...arr]);
  }, [availablePackage, stateToken]);

  return (
    <>
      <section
        className={styles.prescribedTest__container}
        id="perscribed_test"
      >
        <h2 className={styles.main__head}>My Prescriptions</h2>

        <h4 className={styles.head}>
          We’ve found these test based on your prescription
        </h4>

        {stateToken ? (
          <>
            {availablePackage.length > 0 && (
              <div className={styles.PrescribedTest__available__test}>
                <div className={styles.availableTest__wrapper}>
                  {availablePackage?.map((pack) => (
                    <div
                      key={pack?.id}
                      className={styles.available__test__card}
                    >
                      <PackageCard
                        pack={pack}
                        packDetails={packDetails}
                        setPackDetails={setPackDetails}
                        setShowPackageDetailsDrawer={
                          setShowPackageDetailsDrawer
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {unavailablePackage.length > 0 && (
              <div className={styles.PrescribedTest__unavailable__test}>
                <div className={styles.unavailable__test__wrapper}>
                  {unavailablePackage?.map((pack) =>
                    pack?.name === "Not available" ||
                    pack?.name === "N/A" ||
                    pack?.name === "(N/A)" ? null : (
                      <div
                        key={pack?.id}
                        className={styles.unavailablePackage__card}
                      >
                        <h4>{pack?.name}</h4>

                        <p>Not Available</p>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <div
              className={styles.prescribed__test__overlay}
              onClick={() => dispatch(setloginSliderstate(true))}
            >
              <h4>Log In to see your Prescription</h4>

              <p>You can see your uploaded Prescription when you log in</p>
              <button>Log In</button>
            </div>
          </>
        )}

        {unavailablePackage?.length > 0 && availablePackage?.length === 0 && (
          <a href="tel:+918988980606" className={styles.need__help__btn}>
            <HelpIcon />

            <p>Need Help</p>
          </a>
        )}

        <CartBottomStripe showOnDesktop={false} />

        {/* Package Detail Drawer */}
        <PackageDetailsDrawer
          showPackageDetailsDrawer={showPackageDetailsDrawer}
          setShowPackageDetailsDrawer={setShowPackageDetailsDrawer}
          packageDetails={packDetails}
          showAdd={false}
          isInCart={false}
        />
      </section>

      {openAlertModal && (
        <AlertModal
          iconSrc="https://staticcdn.redcliffelabs.com/media/gallary-file/None/1a8cd4b9-6085-4b45-8c10-e56a1d50075e.png"
          imgWidth={43}
          imgHeight={40}
          drawerDesc={`<strong>Please select atleast one package.</strong>`}
          altText="Warn"
          btnText="OK"
          setOpenAlertModal={setOpenAlertModal}
          openAlertModal={openAlertModal}
        />
      )}
    </>
  );
}

export default PrescribedTest;

PrescribedTest.defaultProps = {
  availableId: [],
  availablePackage: [],
  unavailablePackage: [],
};

function PackageCard({ pack, setPackDetails, setShowPackageDetailsDrawer }) {
  const [addedToCart, setAddedToCart] = useState(false);
  const [loading, setLoading] = useState(false);
  const { addPackageToCart, cart } = useCart();

  // console.log(cart);

  //Listens to cart update, if the package has been added to cart
  useEffect(() => {
    cart.map((p) => {
      if (p?.product?.package?.id === pack?.id) {
        setLoading(false);
        setAddedToCart(true);
      }
    });
  }, [cart]);

  const addToCartHandler = () => {
    if (loading || addedToCart) return;

    setLoading(true);

    let packData = {
      id: pack?.id,
      package: pack,
    };
    addPackageToCart(packData);
  };

  return (
    <>
      <div className={styles.available__test__card__left}>
        <div className={styles.test__card__left__details}>
          <div
            className={styles.available__test__card__left_para}
            onClick={() => {
              setPackDetails(pack);
              setShowPackageDetailsDrawer(true);
            }}
          >
            <p>
              {pack?.name}

              <DownArrow className={styles.downArrow} />
            </p>
          </div>
          <div className={styles.available__test__card__price}>
            <p>
              <span>₹</span>
              <strong>{pack?.offer_price}</strong>
            </p>
            <p> ₹{pack?.package_price} </p>
          </div>
        </div>
        <p>
          Test . <span>Includes {pack?.parameter} Parameters</span>
        </p>

        <div className={`${styles.available__test__card__book__count}`}>
          <div className={styles.test__card__left}>
            <div>
              <p>Report in</p>
              <p>8 Days</p>
            </div>
            <div className={styles.vertical} />
            <div>
              <p>Tests</p>
              <p>83</p>
            </div>
          </div>

          <div
            className={styles.test__card__right}
            onClick={() => addToCartHandler()}
          >
            {loading ? (
              <>
                <CircularProgress size={21} thickness={6} />
              </>
            ) : (
              <>
                {addedToCart ? (
                  <span>Added</span>
                ) : (
                  <>
                    <span>Add</span>
                    <PlusIcon />{" "}
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
