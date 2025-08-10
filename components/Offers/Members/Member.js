import Image from "next/image";
import styles from "./Member.module.css";
import VipIcon from "../../../assets/svg/memberVIP/Crown.svg";
import OffIcon from "../../../assets/svg/memberVIP/offIcon.svg";
import PremiumIcon from "../../../assets/svg/memberVIP/premiumIcon.svg";
import CashbackIcon from "../../../assets/svg/memberVIP/cashbackIcon.svg";
import { useRouter } from "next/router";
import StarIcon from "../../../assets/svg/star.svg";
const VIP_IMG = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/64167489-a6a6-4775-91ce-9f10080f9fc6.png";

export default function Member() {
  const router = useRouter();

  const benefitsData = [
    {
      id: 1,
      icon: OffIcon,
      title: "10% Off With Every Booking",
      description:
        "Get an additional 10% discount on top of all other benefits and offers",
    },

    {
      id: 2,
      icon: PremiumIcon,
      title: "Free Premium Slots",
      description: "Pay no extra charges for any timeslot for your bookings",
    },
    {
      id: 3,
      icon: CashbackIcon,
      title: "100% cashback in wallet",
      description:
        "Get 100% RedCash cashback on your first booking and 25% cashback from subsequent bookings",
    },
  ];

  //------------------Event------------------------
  const vipMembershipClickEvent = () => {
    window?.gtag("event", "rcl_vip_membership_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
  
    window?.Moengage?.track_event("rcl_vip_membership_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

    router.push(`/subscription`);
  }

  return (
    <>
      <div className={styles.container}>
        <div className={styles.backgroundImage}>
             
        <div className={styles.memberDetails}>
          <div className={styles.vip_section}>
            <div className={styles.icon_style}>
            <VipIcon style={{width:'100%',height:'100%'}}/>
            </div>
            <div className={styles.logo}>
            <Image
                src={VIP_IMG}
                alt="vip logo"
                width={131}
                height={60}
              />
            </div>
            
            <h4>MEMBERSHIP</h4>
            <p>Exclusive membership for healthy India</p>
          </div>
          <div  className={styles.special_offers}>
            <h2>SPECIAL OFFER FOR YOU</h2>
            <div className={styles.amout} >
              <h2> ₹99</h2>
              <div className={styles.amount_subsec}>
                <h4> ₹495/-</h4>
                <p>for 12 months</p>
              </div>
            </div>
              <button
                onClick={() =>{ vipMembershipClickEvent()}}>
                Buy VIP Membership</button>
          </div>
          <div className={styles.exclusive_beneft}>
            <h2>
              <span className={styles.star}><StarIcon/></span> EXCLUSIVE BENEFITS{" "}
              <span className={styles.star}><StarIcon/></span>
            </h2>
            {benefitsData.map((item, index) => (
              <div className={styles.description} key={index}>
                <div className={styles.icon}>
                  <item.icon />
                </div>
                <div className={styles.text}>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
