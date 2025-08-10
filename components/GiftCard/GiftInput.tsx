import React from "react";

import styles from "./giftcard.module.css";

interface IProps {
  id: string;
  showRupee: boolean;
  type: string;
  placeholder: string;
  required: boolean;
  style?: object;
  value: string;
  error: string;
  setValue: React.Dispatch<React.SetStateAction<any>>;
  setClickedAmount?: React.Dispatch<React.SetStateAction<boolean>>;
  setErrors: React.Dispatch<React.SetStateAction<any>>;
}

const GiftInput: React.FC<IProps> = ({
  id,
  showRupee = false,
  type,
  placeholder,
  style,
  required,
  value,
  error,
  setValue,
  setClickedAmount,
  setErrors,
}) => {
  return (
    <div className={styles.giftCard__input}>
      {showRupee && (
        <p
          className={styles["giftCard__input--icon"]}
          style={{ top: error ? "37%" : "" }}
        >
          ₹
        </p>
      )}
      <input
        id={id}
        required={required}
        type={type}
        placeholder={placeholder}
        style={style}
        value={value}
        onChange={(e) => {
          let inputValue: string | number = e.target.value;
          if (+inputValue > 10000 && id === "amount") {
            inputValue = 10000;
          }
          if (setClickedAmount) {
            setClickedAmount(false);
          }
          if (id === "amount") {
            setValue(inputValue.toString().replace(/[^0-9]/g, ""));
            if (error && +inputValue >= 500) {
              setErrors((prev: any) => {
                return { ...prev, amount: "" };
              });
            }
          } else {
            setValue((prev: any) => {
              if (id === "name") {
                if (inputValue.toString().trim().length < 25) {
                  setErrors((prev: any) => {
                    return { ...prev, name: "" };
                  });
                  return {
                    ...prev,
                    [id]: inputValue.toString().replace(/[^A-Za-z ]/g, ""),
                  };
                } else {
                  setErrors((prev: any) => {
                    return { ...prev, name: "" };
                  });
                  return { ...prev, [id]: inputValue.toString().slice(0, 25) };
                }
              } else if (id === "phone") {
                if (inputValue.toString().trim().length < 10) {
                  setErrors((prev: any) => {
                    return { ...prev, phone: "" };
                  });
                  return {
                    ...prev,
                    [id]: inputValue.toString().replace(/[^0-9]/g, ""),
                  };
                } else {
                  setErrors((prev: any) => {
                    return { ...prev, phone: "" };
                  });
                  return { ...prev, [id]: inputValue.toString().slice(0, 10) };
                }
              } else if (id === "email") {
                setErrors((prev: any) => {
                  return { ...prev, email: "" };
                });
                return { ...prev, [id]: e.target.value };
              }
            });
          }
        }}
      />
      {error && <p className={styles.giftCard__error}>{error}</p>}
    </div>
  );
};

export default GiftInput;
