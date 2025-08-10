import { Dialog } from "@mui/material";
import { makeStyles } from "@mui/styles";
import React from "react";

interface IProps {
  children: React.ReactNode;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onClose?: () => void;
  preventBackdropClick?: boolean;
}

const useStyles = makeStyles((theme: any) => ({
  dialogPaper: {
    overflowY: "visible",
    borderRadius: "10px",
  },
}));

const Modal: React.FC<IProps> = ({
  children,
  open,
  setOpen,
  onClose,
  preventBackdropClick,
}) => {
  // @ts-ignore
  const classes = useStyles();

  return (
    <Dialog
      open={open}
      onClose={() =>
        onClose ? onClose() : !preventBackdropClick && setOpen(false)
      }
      fullWidth
      classes={{ paper: classes.dialogPaper }}
      maxWidth="xs"
    >
      {children}
    </Dialog>
  );
};

export default Modal;
