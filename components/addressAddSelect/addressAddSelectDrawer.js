import { SwipeableDrawer } from "@mui/material";
import AddressAddSelect from "./addressAddSelect";
import { getDrawerAnchor, getDrawerHeight, getDrawerBorderRadius } from "../../shared/utils";

const AddressAddSelectDrawer = ({ open, setOpen, address }) => {

  return (
    <SwipeableDrawer
      anchor={getDrawerAnchor()}
      open={open}
      onClose={() => setOpen(false)}
      sx={{
        '& .MuiDrawer-paper': {
          height: getDrawerHeight(),
          borderRadius: getDrawerBorderRadius(),
        }
      }}
    >
      <AddressAddSelect
        address={address}
      />
    </SwipeableDrawer>
  )
}

export default AddressAddSelectDrawer;