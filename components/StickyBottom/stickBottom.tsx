import React from 'react'

import styles from "./bottom.module.css";

interface IProps {
  children: React.ReactNode
}

const StickyBottom:React.FC<IProps> = ({ children }) => {
  return (
    <div className={styles.bottom}>
      {children}
    </div>
  )
}

export default StickyBottom