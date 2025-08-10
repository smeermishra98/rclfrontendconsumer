import { SwipeableDrawer } from "@mui/material";
import { getDrawerAnchor, getDrawerBorderRadius, getDrawerHeight } from "../../../shared/utils";
import AddEditAddress from "../AddEditAddress/AddEditAddress";

const AddEditAddressDrawer = ({ open, setOpen, head, submitButtonText, addressDetails }) => {
  return (
    <SwipeableDrawer
      anchor={getDrawerAnchor()}
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      sx={{
        "& .MuiDrawer-paper": {
          height: getDrawerHeight("85vh"),
          borderRadius: getDrawerBorderRadius(),
        },
      }}
    >
      <AddEditAddress
        head={head}
        submitButtonText={submitButtonText}
        addressDetails={addressDetails}
        setOpen={setOpen}
        backButton={true}
      />
    </SwipeableDrawer>
  )
}

export default AddEditAddressDrawer;