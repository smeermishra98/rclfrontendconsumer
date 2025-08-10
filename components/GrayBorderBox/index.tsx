import React from 'react';

import styles from "./gray.module.scss";

interface IProps {
  children: React.ReactNode;
  css?: React.CSSProperties;
  className?: string;
  id?: string;
}

const GrayBorderBox:React.FC<IProps> = ({ children, css, className, id }) => {
  return (
    <div id={id} style={css} className={`${styles.grayBox} ${className}`}>{children}</div>
  )
}

export default GrayBorderBox