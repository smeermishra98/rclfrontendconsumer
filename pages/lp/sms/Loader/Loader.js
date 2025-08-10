import React from 'react'
// import './Loader.css'
import * as styles from './index.module.css'

const Loader = () => {
    return (
        <React.Fragment>
        <div className={styles.loaderContainer}>
            <div className={styles.loader}></div>
        </div>
        </React.Fragment>
    )
}

export default Loader
