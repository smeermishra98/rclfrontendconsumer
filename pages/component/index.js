import React from 'react'

function index() {
    return (

        <div className='container '>
            <form className='border  w_50 my-2 p-2'>
                <h4 className='font_2ren font_bold text_dark'>Enter Details</h4>

                <div className='normal_text my-1'>
                    <label
                    className='text_dark'
                    >NAME*</label>
                    <div className='  d_flex d_JSB'>
                        <select className='p-1 normal_text border'>
                            <option>Mr.</option>
                            <option>Mrs.</option>
                        </select>
                        <input
                        className='normal_text w_80 border p-1'
                            placeholder='Enter Name'
                        />
                    </div>
                </div>

                <div className='d_flex d_JSB'>
                <div className='normal_text w_38 my-1'>
                        <label  className='text_dark'>GENDER</label>

                        <div className=' '>
                            <input
                              className='normal_text w-100 p-1 border'
                                placeholder='Gender'
                            />

                        </div>
                    </div>
                    <div className='normal_text w_38 my-1'>
                        <label  className='text_dark'>AGE</label>

                        <div className='  '>
                            <input
                              className='normal_text p-1 w-100 border'
                                placeholder='Enter your age'
                            />

                        </div>
                    </div>
                </div>
                <div className='normal_text'>
                    <label  className='text_dark'>BOOKING FOR</label>
                    <div>
                    <select className='border p-1 w-100 normal_text' >
                        <option>Select</option>
                    </select>
                    </div>
                 
                </div>
                <div className='  my-2 mx_auto w_80 d_flex d_JSB'>
                    <button className='  btn w_38 text_secondary border'>CANCEL</button><button className='text_white w_38 btn_blue btn text_secondary border'>SAVE</button>
                </div>
            </form>
        </div>

    )
}

export default index