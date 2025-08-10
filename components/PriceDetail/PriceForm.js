import React from 'react'
import * as styles from "./Price.module.css"
import Discount from "../../pages/cart/assets/discount.jpg";
import wallet from "../../pages/cart/assets/wallet.jpg"
import { AiFillDelete } from "react-icons/ai"
import Image from 'next/legacy/image';
function PriceForm() {
    return (
        <div className="">
            <h3 className='font_weight_600 font_2ren'> Cart</h3>
            <p className='font_weight_600 normal_text my-1'>2 Item(s) in your cart</p>
            <div className='box  '>
                <div className='w-100'>
                    <div className='d_flex d_JSB d_AIC'>
                        <p>Address </p>
                        <p>Edit</p>
                    </div>

                    <div className=' d_flex d_JSB d_AIC normal_text'>
                        <p>076298443, D-1/79 ,</p> <p>sector-16
                            Change Address</p>
                    </div>
                </div>
            </div>
            <div className='box  '>
                <div className='w-100'>
                    <div className='d_flex d_JSB d_AIC'>
                        <p>Smart Full Body Checkup </p>
                        <p>₹699</p>
                    </div>

                    <div className=' d_flex d_JSB d_AIC normal_text'>
                        <p>ankur, self,</p> <p className=' d_flex d_JSB d_AIC normal_text danger' >
                            <AiFillDelete className='danger' /></p>
                    </div>
                </div>


            </div>
            <div className='btn text_secondary font_weight_600 normal_text'>
                ADD MORE TEST
            </div>
            <div className={`${styles.dot_box} my-2 normal_text d_flex d_JSB d_AIC`}>
                <Image
                    src={Discount}
                    width={30}
                    height={30}
                    alt="banner"
                />
                <div className='mid flex_1 mx-2 d_flex d_JSB d_AIC'>
                    <span>Select Coupon Code</span>

                </div>
                <div className='d_flex d_JSB d_AIC font_bold text_secondary'>
                    Apply
                </div>
            </div>

            <div className={`box my-1  d_flex d_JSB d_AIC`}>
                <Image
                    src={wallet}
                    width={30}
                    height={30}
                    alt="passHref"
                />
                <div className='mid flex_1 mx-2  '>
                    <p className='normal_text'>Pay Via Redcash</p>
                    <p className='normal_text text_warning'>Available Redcash Balance ₹1000</p>
                </div>
                <div className='d_flex d_JSB d_AIC font_bold text_secondary'>
                    <input
                        type="checkbox"
                    />
                </div>
            </div>

            <div className=' box homeCollection normal_text'>
                <div className='d_flex d_JSB  my-1  d_AIC'>
                    <p className='normal_text d_flex d_JSB d_AIC'>Sample collection charges </p>
                    <p className='normal_text d_flex d_JSB d_AIC'>₹200 FREE</p>
                </div>
                <div className='normal_text  my-1  d_flex d_JSB d_AIC'><p>Offer Price</p><p>₹1898</p> </div>
                <div className='normal_text  my-1  d_flex d_JSB d_AIC'><p>Sample Collection Charges</p>
                    <p>₹0</p></div>
                <div className='normal_text  my-1  d_flex d_JSB d_AIC'><p>Discount</p>
                    <p>  -₹3200</p></div>
            </div>

            <div className={`${styles.floating_dinner} my-2`}>

                <div className='box  d_flex d_JSB d_AIC'>
                    <div>
                        <p className='normal_text'>To Pay </p>
                        <p className='small_text'>*inclusive of all the taxes, fees and subject to availability</p>
                    </div>
                    <p>₹1898</p>
                </div>
                <div
                    className='form__div '
                >
                    <button className='font_2ren' >CHECKOUT</button>

                </div>



            </div>
        </div>
    )
}

export default PriceForm