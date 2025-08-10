import React, { useState } from "react";
import Head from "next/head";
import { SwipeableDrawer } from "@mui/material";
import AddEditMemberV5 from "./AddEditMemberV5";

import { useDeviceType } from "../../customHooks";
import { useSelector } from "react-redux";

import { selectMemberLoading } from "../../src/slice/userSlice";
import { getDrawerAnchor, getDrawerBorderRadius } from "../../shared/utils";
import SelfRelation from "./SelfRelation/SelfRelation";

const AddEditMemberDrawerV5 = ({
  open,
  setOpen,
  memberDetails,
  setMemberDetails,
  head,
  submitButtonText,
  addPackagesForMember,
  showDelete,
}) => {
  const deviceType = useDeviceType();
  const memberLoading = useSelector(selectMemberLoading);
  const [openSelf, setOpenSelf] = useState(false);
  const [relation, setRelation] = useState("");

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
          if (!memberLoading) {
            setOpen(false);
            // setMemberDetails && setMemberDetails(null);
          }
        }}
        sx={{
          "& .MuiDrawer-paper": {
            // height: getDrawerHeight(),
            borderRadius: getDrawerBorderRadius(),
            overflowY: deviceType === "mobile" ? "visible" : "scroll",
          },
          "&.MuiDrawer-modal": {
            zIndex: "2100",
          },
        }}
        // ModalProps={{ keepMounted: false, disablePortal: true }}
      >
        <AddEditMemberV5
          open={open}
          setOpen={setOpen}
          openSelf={openSelf}
          setOpenSelf={setOpenSelf}
          memberDetails={memberDetails}
          setMemberDetails={setMemberDetails}
          head={head}
          submitButtonText={submitButtonText}
          addPackagesForMember={addPackagesForMember}
          backButton={true}
          showDelete={showDelete}
          relation={relation}
          setRelation={setRelation}
        />
      </SwipeableDrawer>

      {/* Self relation flow Drawer */}
      <SwipeableDrawer
        anchor={getDrawerAnchor()}
        open={openSelf}
        onOpen={() => setOpenSelf(true)}
        onClose={() => {
          setOpenSelf(false);
          setOpen(true);
        }}
        sx={{
          "& .MuiDrawer-paper": {
            // height: getDrawerHeight(),
            borderRadius: getDrawerBorderRadius(),
            overflowY: deviceType === "mobile" ? "visible" : "scroll",
          },
          "&.MuiDrawer-modal": {
            zIndex: "2100",
          },
        }}
      >
        <SelfRelation
          open={openSelf}
          setOpen={setOpenSelf}
          setFormOpen={setOpen}
          setMemberDetails={setMemberDetails}
          memberDetails={memberDetails}
          setMainRelation={setRelation}
        />
      </SwipeableDrawer>
    </>
  );
};

export default AddEditMemberDrawerV5;
