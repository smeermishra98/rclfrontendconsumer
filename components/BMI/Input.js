import React from 'react'

import styles from "./bmi.module.css";

const Input = ({ id, label, val, inputChangeHandler, type, placeholder }) => {
    return (
      <div className={styles.bmi__input}>
        <label htmlFor={id}>{label}</label>
        <input
          id={id}
          value={val}
          type={type}
          placeholder={placeholder}
          required
          onChange={inputChangeHandler}
        />
      </div>
    );
  };
  

export default Input