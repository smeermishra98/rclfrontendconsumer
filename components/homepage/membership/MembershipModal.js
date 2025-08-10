import React from 'react';
import { Dialog } from '@mui/material';
import BackdropLoader from "../../../components/backdropLoader/backdropLoader"

import dynamic from 'next/dynamic';
const RedPlus = dynamic(() => import("./RedPlus"), { loading: () => <BackdropLoader />, ssr: false });

const MembershipModal = ({ isOpen, setIsOpen, onBuyMembership }) => {

  return (
    <Dialog
      open={isOpen}
      onClose={() => setIsOpen(false)}
      sx={{
        "& .MuiDialog-paper": {
          overflowX: "hidden",
        },
      }}
    >
      {
        (isOpen === true || isOpen === false) &&
        <RedPlus setIsOpen={setIsOpen} onBuyMembership={onBuyMembership} />
      }
    </Dialog>
  )
}

export default MembershipModal;