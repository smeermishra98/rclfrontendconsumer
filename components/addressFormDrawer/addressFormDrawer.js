import { Drawer } from "@mui/material";
import { useEffect, useState } from "react";
import { AddressForm } from "../checkout/ToggleComponents";
import { getDrawerAnchor } from "../../shared/utils";

const AddressFormDrawer = ({ open, onClose, title, desc, address }) => {

  const [openDrawer, setDrawer] = useState({ drawer: false });

  useEffect(() => {
    if (open && !openDrawer?.drawer) {
      onClose();
    }
  }, [openDrawer])

  return (
    <Drawer
      open={open}
      onClose={() => setDrawer({ drawer: false })}
      anchor={getDrawerAnchor()}
    >
      <AddressForm
        title={title}
        desc={desc}
        openDrawer={{}}
        setDrawer={setDrawer}
        editableAddress={address}
      />
    </Drawer>
  )
}

export default AddressFormDrawer;