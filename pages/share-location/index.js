import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { SelectMMILocationDrawer } from "../../components/CartV2/AddEditAddressV2/SelectMMILocation";
import FetchMMIScript from "../../components/CartV2/Address/FetchMMIScript";

const ShareLocationPage = ({ hash, phone }) => {
  const [openSelectMMILocationDrawer, setOpenSelectMMILocationDrawer] =
    useState(true);
  const [openAddressDetailsDrawer, setOpenAddressDetailsDrawer] =
    useState(false);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [addressToEdit, setAddressToEdit] = useState(null);

  const router = useRouter();

  useEffect(() => {
    if (!hash) {
      router.replace("/");
    }
  }, []);

  return (
    <>
      <SelectMMILocationDrawer
        openSelectMMILocation={openSelectMMILocationDrawer}
        setOpenSelectMMILocation={setOpenSelectMMILocationDrawer}
        setOpenAddressDetails={setOpenAddressDetailsDrawer}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        addressDetails={addressToEdit}
        setAddressDetails={setAddressToEdit}
        shareLocation={true}
        hash={hash}
        phone={phone}
      />
      <FetchMMIScript />
    </>
  );
};

export const getServerSideProps = async (context) => {
  const { hash, phone } = context.query;

  return {
    props: {
      hash,
      phone
    },
  };
};

export default ShareLocationPage;
