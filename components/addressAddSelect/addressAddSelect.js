import { useState } from "react"
import { AddAddressV2, AddAddressV2Drawer } from "./addAddressV2"
import SavedAddresses from "./savedAddresses"
import AddressFormDrawer from "../addressFormDrawer/addressFormDrawer"
import AddIcon from '@mui/icons-material/Add';
import styles from "./addressAddSelect.module.css"
import { Divider } from "@mui/material"

const AddressAddSelect = ({
  head,
  subHead,
  showAddButton,
  onAddButtonClick,
  address,
  showAddAddressV2Bar
}) => {

  const [addressToEdit, setAddressToEdit] = useState(address);
  const [openAddAddressV2Drawer, setOpenAddAddressV2Drawer] = useState();

  const addClickHandler = () => {
    if (onAddButtonClick)
      onAddButtonClick()
    else
      setAddressToEdit({})
  }



  return (
    <>
      <div className={styles.cont}>
        {showAddAddressV2Bar &&
          <AddAddressV2 setAddressToEdit={setAddressToEdit} />
        }
        <SavedAddresses
          head={head}
          subHead={subHead}
          showAddButton={showAddButton}
          setAddressToEdit={setAddressToEdit}
        />
        {showAddButton &&
          <>
            <Divider className={styles.divider} />
            <button className={styles.addButton} onClick={addClickHandler}>
              <AddIcon className={styles.addIcon} />
              <span className={styles.addText}>Add Address</span>
            </button>
          </>
        }
      </div>

      <AddressFormDrawer
        title={(addressToEdit && addressToEdit?.id) ? "Edit Address" : "Add Address"}
        desc={'Your sample will be collected as per details'}
        address={addressToEdit ?? {}}
        open={!!addressToEdit}
        onClose={() => setAddressToEdit(null)}
      />

      <AddAddressV2Drawer
        open={openAddAddressV2Drawer}
        setOpen={setOpenAddAddressV2Drawer}
        setAddressToEdit={setAddressToEdit}
      />
    </>
  )
}

AddressAddSelect.defaultProps = {
  head: "Saved Addresses",
  subHead: "",
  showAddButton: true,     //false in new flow
  address: null,
  showAddAddressV2Bar: false,     //true in new flow
  onAddButtonClick: undefined,
}

export default AddressAddSelect;