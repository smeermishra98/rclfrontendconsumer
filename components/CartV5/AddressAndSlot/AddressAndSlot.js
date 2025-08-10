import Address from "./Address";
import Slot from "./Slot";

import { useSelector } from "react-redux";

import { selectAddresses } from "../../../src/slice/userSlice";

import styles from "./AddressAndSlot.module.css"

const AddressAndSlot = ({ currentStep, cartErrorMessage, showAlertModal, message }) => {

  const addresses = useSelector(selectAddresses);

  return (
    <div id='cart-v5-address-slot-cont'>
      <div className={styles.head} style={{ marginBottom: addresses?.length === 0 ? '30px' : '20px' }}>
        <h6>Sample Collection Address</h6>
        <p>Select an address from where the sample <br />will be picked</p>
      </div>
      <Address
        currentStep={currentStep}
        cartErrorMessage={cartErrorMessage}
        showAlertModal={showAlertModal}
      />
      <Slot
        currentStep={currentStep}
        cartErrorMessage={cartErrorMessage}
        showAlertModal={showAlertModal}
        message={message}
      />
    </div>
  )
}

export default AddressAndSlot;