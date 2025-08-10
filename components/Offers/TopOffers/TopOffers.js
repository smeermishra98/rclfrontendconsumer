import Image from "next/image";
import styles from "./TopOffers.module.css";  

export default function TopOffers({topOffers}) {

  function Redirect(banner) {
    if (banner?.link && banner?.link_type) {
      if (banner.link_type === "package") {
        router.push(`/${city.toLowerCase()}/package/${banner.link}`);
      } else if (banner.link_type === "test") {
        router.push(`/${city.toLowerCase()}/tests/${banner.link}`);
      } else {
        window.location.href = banner.link;
      }
    }
    //---------------Event--------------------------------
    window?.gtag("event", "rcl_top_offers_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      banner_name: banner?.name
    });
  
    window?.Moengage?.track_event("rcl_top_offers_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`,
      banner_name: banner?.name
    });
  }


  return (
    <>
    <div className={styles.container}>
      <div className={styles.sub_container}>
      <h2>Top Offers</h2>
      <div className={styles.offerContainer}>
        {topOffers.map((item, index) => (
          <div key={index} className={styles.image_container}  >
            <Image
             src={item.web}
             alt="Picture of the author"
              sizes="100vw"
              style={{
                width: "100%",
                height: "auto",
                cursor: "pointer"
              }}
              width={500}
              height={300}
              onClick={()=>Redirect(item)}
            />
          </div>
        ))}
        </div>
      </div>
    </div>
    </>
  );
}
