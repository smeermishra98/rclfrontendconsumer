import React from 'react'
import { AiFillPlusCircle } from "react-icons/ai"
import * as styles from "./Component.module.css"

function AddMore() {
    return (
        <div className={`${styles.addMoreDiv} my-1`}>
            <h3 className='font_weight_600 font_2ren mx-2'>Add More</h3>
            <AiFillPlusCircle />
        </div>
    )
}

export default AddMore