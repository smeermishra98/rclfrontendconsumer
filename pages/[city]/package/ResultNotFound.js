import React from 'react'
import packageListing from "./packageListing.module.css";
const ResultNotFound = () => {
    return (
        <>
            <div className={packageListing.mainContainer}>
                <h1>
                   page not found
                </h1>
            </div>
        </>
    )
}

export default ResultNotFound