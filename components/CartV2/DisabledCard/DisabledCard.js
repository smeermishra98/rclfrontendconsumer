import { setloginSliderstate } from "../../../src/slice/LoginPageSlice";
import { useDispatch } from "react-redux";
import styles from "./DisabledCard.module.css"
import { ripple } from "../../../shared/utils";

const DisabledCard = ({ head, subHead }) => {

  const dispatch = useDispatch()
  const disabledCardClickHandler = (e) => {
    ripple(e, 250);
    dispatch(setloginSliderstate(true))
  }

  return (
    <div
      className={styles.disabledCard}
      onClick={disabledCardClickHandler}
      style={{
        marginBottom: head === "Payment" ? "20px" : "10px"
      }}
    >
      <h6>{head}</h6>
      <span>{subHead}</span>
    </div >
  )
}

DisabledCard.defaultProps = {
  head: "Log In Required",
  subHead: "Please Log In To Continue"
}

export default DisabledCard;