// import { AddNewMember } from "../components/Prescription/add-new-member/addNewMember";
import CustomLoader from "../components/CartV5/CustomLoader/CustomLoader";
import { useState } from "react";

const TestPage = () => {
  const [selectedValue, setSelectedValue] = useState("Male");

  return (
    <>
      {/* <ShimmerCard /> */}
      {/* <BackdropLoader /> */}
      {/* <DotsLoader /> */}
      {/* <ShimmerPageLoader /> */}
      {/* <MobileTitleBar /> */}
      {/* <AddNewMember /> */}
      {/* <Patient /> */}
      {/* <Members /> */}
      {/* <CouponDrawer /> */}
      {/* <Address /> */}
      {/* <AddEditAddress /> */}
      {/* <EmptyCart /> */}
      {/* <Select selectedValue={selectedValue} setSelectedValue={setSelectedValue} /> */}
      <CustomLoader style={{ height: '50px', width: '50px', borderRadius: '5px' }} />
    </>
  )
}

export default TestPage