import Image from "next/legacy/image";
import Link from "next/link";
import { ripple } from "../../../shared/utils";
import styles from "./EmptyCart.module.css";

const EmptyCart = () => {
  return (
    <div className={styles.emptyCart}>
      <div>
        <Image
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c2c568b0-91ac-4da6-8a8f-c79b16051e71.png"
          height={256}
          width={256}
          loading="eager"
          layout="intrinsic"
        // style={{
        //   height: "220px",
        //   width: "220px",
        // }}
        // className={styles.emptyCartImg}
        />
      </div>
      <h6>Your Cart is empty</h6>
      <span>Please Add Packages To Continue</span>
      <Link href="/search">
        <a>
          <button onClick={(e) => ripple(e, 250)}>Explore Packages</button>
        </a>
      </Link>
    </div>
  )
}

export default EmptyCart;