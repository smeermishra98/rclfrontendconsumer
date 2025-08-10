import "bootstrap/dist/css/bootstrap.min.css";
import * as styles from "../../pages/styles/scoreboard.module.css";



const Card = (props) => {
  return (
    <>
      <div className={styles.card}>
        <div className={styles.cardname}>
          <p className={styles.cardheading}>{props.name}</p>
        </div>
        <div className={`col-12 ${styles.dos}`}>
          <p className={styles.dosdontlist}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 16.851 16.851"
            >
              <g
                id="Group_15297"
                data-name="Group 15297"
                transform="translate(2865.473 2727.216)"
              >
                <circle
                  id="Ellipse_552"
                  data-name="Ellipse 552"
                  cx="8.425"
                  cy="8.425"
                  r="8.425"
                  transform="translate(-2865.473 -2727.216)"
                  fill="#32ba7c"
                />
                <path
                  id="Path_18014"
                  data-name="Path 18014"
                  d="M188.8,159.176l4.332,4.332a8.42,8.42,0,0,0,6.246-8.133v-.239l-3.4-3.136Z"
                  transform="translate(-3048 -2874.166)"
                  fill="#0aa06e"
                />
                <path
                  id="Path_18015"
                  data-name="Path 18015"
                  d="M91.007,203.281a1,1,0,0,1,0,1.382l-.771.771a1,1,0,0,1-1.382,0l-3.375-3.4a1,1,0,0,1,0-1.382l.771-.771a1,1,0,0,1,1.382,0Z"
                  transform="translate(-2947.842 -2920.185)"
                  fill="#fff"
                />
                <path
                  id="Path_18016"
                  data-name="Path 18016"
                  d="M170.526,125.479a1,1,0,0,1,1.382,0l.771.771a1,1,0,0,1,0,1.382l-5.847,5.821a1,1,0,0,1-1.382,0l-.771-.771a1,1,0,0,1,0-1.382Z"
                  transform="translate(-3024.411 -2848.256)"
                  fill="#fff"
                />
              </g>
            </svg>{" "}
            Total no.of Tests - 80
          </p>
          <p className={styles.dosdontlist}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 16.851 16.851"
            >
              <g
                id="Group_15297"
                data-name="Group 15297"
                transform="translate(2865.473 2727.216)"
              >
                <circle
                  id="Ellipse_552"
                  data-name="Ellipse 552"
                  cx="8.425"
                  cy="8.425"
                  r="8.425"
                  transform="translate(-2865.473 -2727.216)"
                  fill="#32ba7c"
                />
                <path
                  id="Path_18014"
                  data-name="Path 18014"
                  d="M188.8,159.176l4.332,4.332a8.42,8.42,0,0,0,6.246-8.133v-.239l-3.4-3.136Z"
                  transform="translate(-3048 -2874.166)"
                  fill="#0aa06e"
                />
                <path
                  id="Path_18015"
                  data-name="Path 18015"
                  d="M91.007,203.281a1,1,0,0,1,0,1.382l-.771.771a1,1,0,0,1-1.382,0l-3.375-3.4a1,1,0,0,1,0-1.382l.771-.771a1,1,0,0,1,1.382,0Z"
                  transform="translate(-2947.842 -2920.185)"
                  fill="#fff"
                />
                <path
                  id="Path_18016"
                  data-name="Path 18016"
                  d="M170.526,125.479a1,1,0,0,1,1.382,0l.771.771a1,1,0,0,1,0,1.382l-5.847,5.821a1,1,0,0,1-1.382,0l-.771-.771a1,1,0,0,1,0-1.382Z"
                  transform="translate(-3024.411 -2848.256)"
                  fill="#fff"
                />
              </g>
            </svg>{" "}
            Quick Turn Around Time
          </p>
          <p className={styles.dosdontlist}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 16.851 16.851"
            >
              <g
                id="Group_15297"
                data-name="Group 15297"
                transform="translate(2865.473 2727.216)"
              >
                <circle
                  id="Ellipse_552"
                  data-name="Ellipse 552"
                  cx="8.425"
                  cy="8.425"
                  r="8.425"
                  transform="translate(-2865.473 -2727.216)"
                  fill="#32ba7c"
                />
                <path
                  id="Path_18014"
                  data-name="Path 18014"
                  d="M188.8,159.176l4.332,4.332a8.42,8.42,0,0,0,6.246-8.133v-.239l-3.4-3.136Z"
                  transform="translate(-3048 -2874.166)"
                  fill="#0aa06e"
                />
                <path
                  id="Path_18015"
                  data-name="Path 18015"
                  d="M91.007,203.281a1,1,0,0,1,0,1.382l-.771.771a1,1,0,0,1-1.382,0l-3.375-3.4a1,1,0,0,1,0-1.382l.771-.771a1,1,0,0,1,1.382,0Z"
                  transform="translate(-2947.842 -2920.185)"
                  fill="#fff"
                />
                <path
                  id="Path_18016"
                  data-name="Path 18016"
                  d="M170.526,125.479a1,1,0,0,1,1.382,0l.771.771a1,1,0,0,1,0,1.382l-5.847,5.821a1,1,0,0,1-1.382,0l-.771-.771a1,1,0,0,1,0-1.382Z"
                  transform="translate(-3024.411 -2848.256)"
                  fill="#fff"
                />
              </g>
            </svg>{" "}
            Reporting as per NABL ISO guidelines
          </p>
        </div>
        <div className={styles.addcardprice}>
          <div className={styles.price}>
            <div className={styles.originalprice}>
              <del className={styles.oprice}>₹{props.package_price}</del>
              <p className={styles.discount}>
                {props.discount === null ? "0" : props.discount}%
              </p>
            </div>
            <div className={styles.disprice}>
              <p>₹{props.offer_price}</p>
            </div>
          </div>
          <div className={styles.addcard}>
            <button className={` ${styles.add}`}>Add</button>
          </div>
        </div>
      </div>
    </>
  );
};
export default Card;
