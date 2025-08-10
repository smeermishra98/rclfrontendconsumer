import { useState ,useMemo} from "react";
import styles from "./AvailableCoupons.module.css";
import ShareButtn from "../../../assets/svg/ShareButtonWhite.svg";
import CopyIcon from "../../../assets/svg/memberVIP/CopyIcon.svg";
import { RiGroupLine } from "react-icons/ri";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PackageDetailsDrawer from "../../packageDetailsDrawer/packageDetailsDrawer";
import { useCart } from "../../../src/providers/cart";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useRouter } from "next/router";

export default function AvailableCoupon({ couponDetails ,id}) {
 
  
  const [copiedCoupon, setCopiedCoupon] = useState(null);
  const [showPackageDetailsDrawer, setShowPackageDetailsDrawer] = useState(false);
  const { cart } = useCart();
  const router = useRouter();

  const copyToClipboard = (couponCode) => {
    navigator?.clipboard?.writeText(couponCode);
    toast.success(("Coupon Copied"))
    setCopiedCoupon(couponCode);
    setTimeout(() => setCopiedCoupon(null), 2000);
  };
  const shareCoupon = (couponCode) => {
    navigator?.clipboard?.writeText(window?.location?.href);
    toast.success(("Link Copied"))
  };

  const isPackageInCart = useMemo(() => {
    for (let index = 0; index < cart.length; index++) {
      const cartItem = cart[index];
      if (couponDetails?.package?.id === cartItem?.product?.package?.id) return true;
    }
    return false;
  }, [cart]);

  const packageNameClickHandler = () => {
    couponDetails?.package && setShowPackageDetailsDrawer(true);
  }; 

  //-------------------------------------------------Event----------------------------------
  const pdpDrawerClickEvent = () => {
    window?.gtag("event", "rcl_package_name_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      package_name: couponDetails?.package_name
    });

    window?.Moengage?.track_event("rcl_package_name_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      package_name: couponDetails?.package_name
    });
  }
  const couponShareClickEvent = () => {
    window?.gtag("event", "rcl_share_coupon_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      coupon_code: couponDetails?.code
    });

    window?.Moengage?.track_event("rcl_share_coupon_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      coupon_code: couponDetails?.code
    });
  }
  const couponCopyClickEvent = () => {
    window?.gtag("event", "rcl_copy_coupon_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      coupon_code: couponDetails?.code
    });

    window?.Moengage?.track_event("rcl_copy_coupon_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      coupon_code: couponDetails?.code
    });
  }

  return (
    <>
      <div className={styles.available_container}  id={id}>
        <div className={styles.main_container}>
       
          <div className={styles.main_section}>
          <div className={styles.left_section_container}>
            <div className={styles.left_section}>
            
              {couponDetails.discount_type === "percentage" ? (
                <>
                  <h6>UPTO</h6>
                  <h1 >{couponDetails.discount}%</h1>
                  <h6 style={{ textAlign: "center"  }}>OFF</h6>
                </>
              ) : (
                <>
                  <h6>FLAT</h6>
                  <h1 style={{marginRight:'15px'}}>₹{couponDetails.discount}</h1>
                  <h6 style={{ textAlign: "end" ,marginRight:'15px'}}>OFF</h6>
                </>
              )}
            </div>
            </div>
            <div className={styles.right_section}>
              <div className={styles.right_section_Top_Container}>
              <button
                className={styles.share_button}
                onClick={() => {shareCoupon(couponDetails.code),couponShareClickEvent()}}
              >
                <ShareButtn style={{ width: "100%", height: "100%" }} />
              </button>
              <div onClick={()=>{pdpDrawerClickEvent(),packageNameClickHandler()}} style={{cursor: "pointer"}}>
              <div className={styles.expand_more_icon}>
              <ExpandMoreIcon style={{ width: "100%", height: "100%" }} />
              </div>
              <h2> 
                <span >
                  {/* {couponDetails.package_name.length +
                    (couponDetails.discount_type == "percentage"
                      ? "UPTO"
                      : "Flat"
                    ).length +
                    couponDetails.discount.toString().length +
                    2  > // Length of "0n" 
                  20
                    ? couponDetails.package_name.substring(0, 8) + "..."
                    : couponDetails.package_name} */}
                    {couponDetails?.package_name}
                </span>
              </h2>
              </div>
              </div>
              <div className={styles.right_section_Bottom_Container}>
              <span><RiGroupLine/> {couponDetails.times_used} used  today</span>
              <hr className={styles.hr_line} />
              <div className={styles.ul_section} >
                <ul>
                  {couponDetails.tnc.split("\n").map((item, index) => (
                    <li key={index} style={{listStyleType:'disc',listStylePosition:'inside'}}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.coupon_button} onClick={() =>{couponCopyClickEvent(), copyToClipboard(couponDetails.code)}}>
                <p>{couponDetails.code}</p>
                <button className={styles.copy_button} >
                  {<CopyIcon style={{ width: "100%", height: "100%" }} />}
                </button>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PackageDetailsDrawer
        showPackageDetailsDrawer={showPackageDetailsDrawer}
        setShowPackageDetailsDrawer={setShowPackageDetailsDrawer}
        packageDetails={couponDetails?.package}
        showAdd={true}
        isInCart={isPackageInCart}
      />
    </>
  );
}
