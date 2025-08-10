import React from 'react'
import * as styles from "./Component.module.css"
function Card() {
    return (
        <div className={`${styles.card_table}`}>
            <div className={styles.card_top}>
                <h3 className='font_weight_600 font_2ren text_blue  '>Vitamin Profile test</h3>
                <span className='danger'>
                    <form>
                        <input
                            type="checkbox"
                        />
                    </form>
                </span>
            </div>
            <div className={styles.card_content}>
                <div>
                    <h5 className='normal_text'>Inclusions : 5 Tests</h5>
                </div>
                <p className='normal_text'>Vitamin D Total 25 hydroxy (1 Test), Vitamin B 12 (1 Test), T3 (1 Test), T4 (1 Test), TSH (1 Test)</p>
            </div>
            {/* <div className={styles.card_footer}>
                <p className='packagePrice danger font_weight_600'>
                    ₹3599/-
                </p>
                <p className='text_blue font_weight_600'>
                    ₹1199/-
                </p>

                <span className='btn_neon'>
                    Get 66% OFF
                </span>


            </div> */}
        </div>
    )
}

export default Card