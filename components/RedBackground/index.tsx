import React from 'react';

import styles from "./red.module.scss";

interface IProps {
    children: React.ReactNode;
    className?: string;
}

const RedBackground:React.FC<IProps> = ({ children, className }) => {
  return (
    <div className={className ? className : styles.red}>{children}</div>
  )
}

export default RedBackground