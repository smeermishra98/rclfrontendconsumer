import React, { useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";
import * as styles from "./AddAddress-old.module.css";
import { getAddresses } from "../../src/slice/BookingSlice";
import { updateMyAddress } from "../../src/slice/BookingSlice";
import { useSelector, useDispatch } from "react-redux";
import AddAddress from "../../components/Dashboard/AddAddress-old";
import Loader from "../Loader/Loader";
import DeleteModal from "../deleteModal/DeleteModal";
import { AddressForm } from "../checkout/ToggleComponents";
import Drawer from "@mui/material/Drawer";
import { setIsDisableLocality } from "../../src/slice/localcartSlice";

function MyAddress({ setAddressType, addressType }) {
  const dispatch = useDispatch();
  const { addresses, pending } = useSelector((state) => state.BookingSlice);
  const [addAddress, setAddress] = useState(false);
  const [editAddress, setEditAddress] = useState();
  const [show, setShow] = useState(false);
  const [deleteId, setDeleteId] = useState();
  const [openDrawer, setDrawer] = useState({ type: "edit", drawer: false });
  const [editableAddress, setEditableAdress] = useState({});
  // const [addressType,setAddressType]=useState("editAddress")

  let citySel = useSelector((state) => state.city.citySelect);

  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const data = {
      token: userDetails?.token,
    };
    dispatch(getAddresses(data));
  }, [dispatch]);

  const handleEditAddress = (data) => {
    setEditAddress(data);
    setAddress(!addAddress);
    setAddressType("editAddress");
  };

  const [windowWidth, setWidth] = useState();
  useEffect(() => {
    if (window.screen) {
      setWidth(window.screen.width);
    }
  }, []);

  const deleteHandler = (id) => {
    setShow(true);
    setDeleteId(id);
  };

  const handleDeleteAddress = (id) => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      body: { is_active: false },
      id: id,
      token: token,
    };
    dispatch(updateMyAddress(data));
    setTimeout(() => {
      dispatch(getAddresses(data));
    }, 1000);
  };

  const modalData = {
    head: "Delete an address?",
    sub: "Are you sure you want to delete this address?",
  };

  const editHandler = (data) => {
    setDrawer({ drawer: true });
    setEditableAdress(data);
  };

  return (
    <>
      {addAddress ? (
        <div className={`${styles.addnewAddress}  `}>
          <AddAddress
            handelDisplay={setAddress}
            addressType={addressType}
            editAddress={editAddress}
            setAddressType={setAddressType}
          />
        </div>
      ) : (
        <div className={`${styles.addnewAddress}  `}>
          {addresses && addresses?.length > 0 ? (
            addresses?.map((data, index) => {
              if (data.latitude !== null && data?.latitude !== data.longitude) {
                return (
                  <>
                    {pending ? (
                      <Loader />
                    ) : (
                      <div
                        className={styles.add__address__mono__card}
                        key={index}
                      >
                        <div className={styles.add__address__left__panel}>
                          <p className="">
                            {data?.house_number}, {data?.address_line2},{" "}
                            {data?.street_name},{data?.address_line1}
                          </p>
                          <p className="">{data?.areapincode?.pincode}</p>
                        </div>
                        <div className={styles.add__address__right__panel}>
                          <MdDelete
                            className="text_pink"
                            onClick={() => deleteHandler(data.id)}
                          />
                          <div
                            className={styles.add__address__editAddress__btn}
                            // onClick={() => handleEditAddress(data)}
                            onClick={() => {
                              editHandler(data);
                              dispatch(setIsDisableLocality(true));
                            }}
                          >
                            Edit
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                );
              }
            })
          ) : (
            <h1>No Data Available</h1>
          )}
        </div>
      )}

      {show && (
        <DeleteModal
          modalData={modalData}
          setShow={setShow}
          removeItem={handleDeleteAddress}
          id={deleteId}
        />
      )}

      {
        <Drawer
          anchor={windowWidth > 780 ? "right" : "bottom"}
          open={openDrawer.drawer}
          onClose={() => {
            setDrawer({ drawer: false, type: "edit" }), setEditableAdress("");
          }}
        >
          <div />
          {/* {activeToggle === "Address" ? ( */}
          <AddressForm
            windowWidth={windowWidth}
            title={"EDIT ADDRESS"}
            setDrawer={setDrawer}
            openDrawer={openDrawer}
            editableAddress={editableAddress}
            desc={"Your sample will be collected as per details"}
            citySelected={citySel}
          />
        </Drawer>
      }
    </>
  );
}

export default MyAddress;
