import React from "react";
import { SwipeableDrawer } from "@mui/material";
import Head from "next/head";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  isMobile,
} from "../../../shared/utils";
import AddEditMember from "../AddEditMember/AddEditMember";

const AddEditMemberDrawer = ({
  open,
  setOpen,
  head,
  submitButtonText,
  memberDetails,
  product,
  setMemberDetails,
}) => {
  return (
    <>
      {open && (
        <Head>
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, maximum-scale=1 interactive-widget=resizes-content"
          />
        </Head>
      )}
      <SwipeableDrawer
        anchor={getDrawerAnchor()}
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => {
          setOpen(false);
        }}
        sx={{
          "& .MuiDrawer-paper": {
            // height: getDrawerHeight(),
            borderRadius: getDrawerBorderRadius(),
            overflowY: isMobile() ? "visible" : "scroll",
          },
          "&.MuiDrawer-modal": {
            zIndex: "2100",
          },
        }}
      >
        <AddEditMember
          head={head}
          submitButtonText={submitButtonText}
          memberDetails={memberDetails}
          setOpen={setOpen}
          product={product}
          backButton={true}
          setMemberDetails={setMemberDetails}
        />
      </SwipeableDrawer>
    </>
  );
};

export default AddEditMemberDrawer;
