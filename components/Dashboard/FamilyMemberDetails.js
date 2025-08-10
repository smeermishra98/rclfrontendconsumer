import React, { useState } from "react";
import { FaRegTimesCircle, FaEdit } from "react-icons/fa";
import AddFamilyMember from "./AddFamilyMember";
import Image from "next/legacy/image";
import * as styles from "./Family.module.css";
import { getFamilyMemberDetails } from "../../src/slice/CartPageSlice";
import { useDispatch } from "react-redux";
import { AiFillDelete } from "react-icons/ai";
import { deleteMember } from "../../src/slice/BookingSlice";

function FamilyMemberDetails({
  userPic,
  setShow,
  memberDetails,
  setMemberDetails,
}) {
  const [edit, setEdit] = useState(false);
  const dispatch = useDispatch();
  const [type, setType] = useState("edit");
  const handleCloseWindow = () => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
    };
    setShow(false);
    dispatch(getFamilyMemberDetails(data));
  };
  const deleteMem = (id) => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
      id: id,
    };

    dispatch(deleteMember(data));
    setTimeout(() => {
      handleCloseWindow();
    }, 400);
  };
  return (
    <div className="p-2 w-100">
      {edit ? (
        <>
          <AddFamilyMember
            setEdit={setEdit}
            userPic={userPic}
            memberDetails={memberDetails}
            type={type}
            setMemberDetails={setMemberDetails}
          />
        </>
      ) : (
        <>
          <div className="d_flex  d_JSB font_2ren border_botom py-1">
            <div className="d_flex   ">
              <div className={styles.userProfile}>
                <Image
                  src={memberDetails?.image ? memberDetails?.image : userPic}
                  width={80}
                  height={80}
                  alt="userPik"
                />
              </div>
              <div className={styles.editNdelete}>
                <div
                  className="mx-2 d_flex d_AIC cur_pointer"
                  onClick={() => setEdit(true)}
                >
                  <FaEdit /> <p>Edit</p>
                </div>
                <div
                    style={{ color: "#e71950" }}
                    className="mx-2 d_flex d_AIC cur_pointer"
                    onClick={() => deleteMem(memberDetails?.id)}
                >
                  <AiFillDelete /> <p>Delete</p>
                </div>
              </div>
            </div>

            <FaRegTimesCircle onClick={handleCloseWindow} />
          </div>
          <div className="my-2 d_flex normal_text d_JSB">
            <div className="flex_1">
              <p>First name</p>
              <p className="text_blue font_bold font_2ren">
                {memberDetails?.first_name}
              </p>
            </div>
            <div className="flex_1">
              <p>Date Of Birth</p>
              <p className="text_blue font_bold font_2ren">
                {memberDetails?.dob}
              </p>
            </div>
 
          </div>
          <div className="my-2 d_flex normal_text d_JSB">
            <div className="flex_1">
              <p>Relation</p>
              <p className="text_blue font_bold font_2ren">
                {memberDetails?.relation}
              </p>
            </div>
            <div className="flex_1">
              <p>Gender</p>
              <p className="text_blue font_bold font_2ren">
                {memberDetails?.customer_gender}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default FamilyMemberDetails;
