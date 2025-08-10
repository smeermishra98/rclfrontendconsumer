import User1 from "../../../assets/svg/memberVIP/2User.svg";
import User2 from "../../../assets/svg/memberVIP/3User.svg";
import User3 from "../../../assets/svg/memberVIP/3+User.svg";
import styles from "./MemberDiscount.module.css";

export default function MemberDiscount() {
  return (
    <>
      <div className={styles.member_container}>
        <h2>Our Member Discount </h2>  
        <div className={styles.members_discount}>
          <div className={styles.box}>
            <div  className={styles.icons}>
              <User1 style={{width:'100%' , height:'100%'}} />
            </div>
            <p>
              Book a test for 2 and get <span style={{color:'red'}}>5% off</span>
            </p>
          </div>
          <div className={styles.box}>
            <div className={styles.icons}>
              {" "}
              <User2 style={{width:'100%' , height:'100%'}}  />
            </div>
            <p>
              Book a test for 3 and get <span  style={{color:'red'}}>10% off</span>
            </p>
          </div>
          <div className={styles.box}>
            <div className={styles.icons}>
              {" "}
              <User3  style={{width:'100%' , height:'100%'}}/>
            </div>
            <p>
              Book a test for 4 and get <span   style={{color:'red'}}>15% off</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
