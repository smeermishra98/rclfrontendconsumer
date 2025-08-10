import React from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { IoMdCall } from 'react-icons/io'
 
import styles from './SubFooter.module.css';

// import ScrolltoTop from '../Scrolltotop/ScrolltoTop'
 
const SubFooter = () => {

    // const location = useLocation()
    // let tel = ""
    // if (location.pathname.includes("/lp/fb/")) {
    //     tel = "898 898 9393"
    // } else if (location.pathname.includes("/lp/")) {
    //     tel = "898 898 8585"
    // } else {
    //     tel = "898 898 8787"
    // }

    const tel = "898 898 8787";
    return (
        // <SubFooterWrapper>
        <div className={styles.SubFooterWrapper}>
            <button>
                <a href={`tel:+91${tel.trim()}`}>
                 <IoMdCall />  call now
                </a>
            </button>
            <button>
               
                <a href="https://api.whatsapp.com/send?phone=918988980606&amp;text=Hi, can you assist me?">
                <FaWhatsapp />  Book Now
                </a>
            </button>
            
            {/* <ScrolltoTop /> */}
            </div>
        // </SubFooterWrapper>
    )
}



export default SubFooter