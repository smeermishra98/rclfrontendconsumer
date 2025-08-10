export default function PackageList({ styles, handleBookNow, list }) {
  return (
    <div
      className={`${styles.Package_card} ${styles.Package_cardNew} ${
        styles.Package_cardNew2
      } ${list?.is_premium ? styles.bgPremium : styles.bgOrdinary}`}
    >
      <div
        className={`${
          list?.is_premium ? styles.packageTopP : styles.packageTop0
        } ${styles.packageTopHeight}`}
      >
        <div>
          <div
            className={`${styles.Package_cardTitle} ${styles.Package_cardPadding}`}
          >
            <span
              className={list?.is_premium ? styles.textWhite : styles.textBluee}
            >
              <span
                className={
                  list?.is_premium ? styles.textWhite : styles.txtBlack
                }
              >
                {list.name}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className={`${styles.packageBottom} ${styles.packageBottomNew}`}>
        <div
          className={`${styles.Package_cardList} ${styles.Package_cardListNew} ${styles.Package_cardListNewImg} ${styles.Package_cardListNewImg2}`}
        >
          <ul>
            {list?.text_criteria
              ? JSON.parse(list?.text_criteria)?.map((ss,i) => {
                  return (
                    <li key={i}>
                      {' '}
                      <img
                        className={styles.checkIconProductListing}
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8d216596-4708-4fe9-99bd-a51667e929ac.svg"
                        alt=""
                      />
                      {ss}
                    </li>
                  )
                })
              : <>
              <li>
              {' '}
              <img
                className={styles.checkIconProductListing}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8d216596-4708-4fe9-99bd-a51667e929ac.svg"
                alt=""
              />
              Lady technician available
            </li>
            <li>
              {' '}
              <img
                className={styles.checkIconProductListing}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8d216596-4708-4fe9-99bd-a51667e929ac.svg"
                alt=""
              />{' '}
              Parking Facility
            </li>
            <li>
              {' '}
              <img
                className={styles.checkIconProductListing}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8d216596-4708-4fe9-99bd-a51667e929ac.svg"
                alt=""
              />{' '}
              100% Covid safe
            </li>
              </>}
          </ul>
        </div>
        <hr style={{ width: '100%', opacity: '0.3' }} />
        <div
          className={`${styles.Package_cardPrice} ${styles.Package_cardPriceNew}`}
        >
          <span className={`${styles.card_offerPrice} ${list?.is_premium ? styles.textSizeSmall :`${styles.textGrey} ${styles.textSizeSmall}`}`}>
            Offer Price :
            <div
              className={`${styles.newOfferPriceValue} ${list?.is_premium?styles.premOfferColor:null}`}
            >
                &#8377;{" "}
                      {list?.package_city_prices
                        ? list?.package_city_prices?.offer_price
                        : list?.offer_price}{" "}
              <span
                className={`${styles.overlinedPriceNew} ${styles.overlinedPricePrem}`}
              >
                  &#8377;
                        {list?.package_city_prices
                          ? list?.package_city_prices?.package_price
                          : list?.package_price}
              </span>
            </div>
          </span>
        </div>

        <div className={styles.newCardBottom}>
          <div
            className={`${styles.Package_BookButton} ${styles.Package_BookButtonNew}`}
          >
            <span onClick={()=>handleBookNow(list)}>Book Now</span>
          </div>
          <div className={`${styles.cart_div} ${styles.cart_textHeight}`} onClick={()=>handleBookNow(list, "cart")}>
            <div className={list?.is_premium?styles.hover_blue:styles.hover_gray}>
              <img
                className={`${styles.cartImageWidth} ${styles.cartImageWidthBlue}`}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5bb9daa5-5ee2-489c-810d-d7a4dbc9f9aa.svg"
                alt="cart icon"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
