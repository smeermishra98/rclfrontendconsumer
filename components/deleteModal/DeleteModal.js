import React from "react";
import { IoCloseCircleSharp } from "react-icons/io5";
import styles from "./deleteModal.module.css"

function DeleteModal({ modalData, setShow, id, removeBothItem, removeItem }) {
  const clickHandler = () => {
    if (typeof id === "object") {
      removeBothItem(id.cartIdLogin, id.id);
    } else {
      removeItem(id);
    }

    setShow(false);
  };

  return (
    <div className={styles.delete__modal__container__parent}>
      <div className={styles.delete__modal__container}>
        <div className={styles.delete__modal__head__text}>
          <h4>{modalData.head}</h4>
          <p>{modalData.sub}</p>
        </div>

        <div
          className={styles.delete__modal__modal__close__btn}
          onClick={() => setShow(false)}
        >
          <IoCloseCircleSharp color="black" />
        </div>

        <div className={styles.delete__modal__btn__conatiner}>
          <button
            className={styles.delete__modal__delete__cancel__btn}
            onClick={() => setShow(false)}
          >
            No
          </button>
          <button
            className={styles.delete__modal__delete__btn}
            onClick={() => clickHandler()}
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
