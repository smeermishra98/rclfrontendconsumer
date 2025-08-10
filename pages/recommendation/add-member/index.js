import { useState, useEffect } from "react";
import styles from "./addmember.module.css";
import { useDeviceType } from "../../../customHooks";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import MobileTitleBarV2 from "../../../components/MobileTitleBarV2";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { getMembers } from "../../../src/slice/userSlice";
import AddedMembers from "../../../components/PackageSelector/AddedMembers";
import useLogin from "../../../shared/utils/useLogin";
import Loader from "../../../components/Loader/Loader";
import EmptyScreen from "../../../components/CartV5/EmptyScreen/EmptyScreen";
import { setloginSliderstate } from "../../../src/slice/LoginPageSlice";
import AddEditMemberDrawer from "../../../components/AddEditMemberV5/AddEditMemberDrawerV5";

const AddMember = () => {
  const dispatch = useDispatch();
  const deviceType = useDeviceType();

  const showLogin = useLogin();

  const [addNewMember, setAddNewMember] = useState(false);
  const { memberLoading, members } = useSelector((state) => state.user);
  const { userDetails } = useSelector((state) => state.loginPageSlice);

  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
    };
    dispatch(getMembers(data));
  }, [userDetails]);

  let emptyIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/472bc2ca-6d05-4020-9780-c48abcca23c2.png";

  return (
    <>
      {deviceType !== "mobile" ? <Header /> : null}
      <section className={`${styles.container} main-container`}>
        <MobileTitleBarV2 title={"Package Selector"} />

        {memberLoading ? (
          <div className={styles.loader}>
            <Loader />
          </div>
        ) : showLogin ? (
          <EmptyScreen
            head="log in to launch the package selector"
            btnText="Log In"
            onClick={() => dispatch(setloginSliderstate(true))}
          />
        ) : (
          <div className={styles.container_for_add_member}>
            {members && members.length > 0 ? (
              <>
                <h2 className={styles.select__heading}>
                  Select an Existing Member
                </h2>
                <div className={styles.family__members}>
                  {members.map((member, index) => (
                    <AddedMembers
                      index={index}
                      member={member}
                      members={members}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className={styles.empty_screen}>
                <Image
                  src={emptyIcon}
                  height={128}
                  width={128}
                  alt="No saved members"
                />
                <span>You don’t have any saved member</span>
              </div>
            )}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <button
                type="button"
                className={styles.add_new_member_btn}
                onClick={() => setAddNewMember(true)}
              >
                + Add member
              </button>
            </div>

            <AddEditMemberDrawer
              open={addNewMember}
              setOpen={setAddNewMember}
              submitButtonText={"Add member"}
            />
          </div>
        )}
      </section>
      {deviceType !== "mobile" ? <Footer /> : null}
    </>
  );
};

export default AddMember;
