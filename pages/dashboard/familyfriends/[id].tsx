import { useState, useEffect } from "react";
import type { NextPage, GetServerSideProps } from "next";
import Header from "../../../components/Header";
import SelectedMember from "../../../components/Family/SelectedMember";
import LoginButton from "../../../components/loginButton/loginButton";
import useLogin from "../../../shared/utils/useLogin";

import styles from "../../../components/Dashboard/Family.module.css";
import MobileTitleBar from "../../../components/mobileTitleBar/mobileTitleBar";

interface IProps {
  memberId: string;
}

const SelectedMemberPage: NextPage<IProps> = ({ memberId }) => {
  const showLogin = useLogin();

  const [isMobile, setIsMobile] = useState<boolean>(true);

  useEffect(() => {
    if(window.screen.width >= 768) {
      setIsMobile(false);
    } else {
      setIsMobile(true);
    }
  }, [])

  return (
    <div style={{ background: "#e5e5e5", height: "100vh" }}>
      {/* @ts-ignore */}
      {!isMobile && <Header />}
      <div className={styles.selectedMember__nav}>
        {/* @ts-ignore */}
        {showLogin && <MobileTitleBar title="My Family & Friends" style={{ marginBottom: 0 }} />}
      </div>
      {showLogin ? (
        <div className={styles.selectedMember__login}>
          <LoginButton message="Please login to see individual member detail." />
        </div>
      ) : (
        <div className={styles.selectedMember}>
          <div className={styles.selectedMember__container}>
            {/* @ts-ignore */}
            <MobileTitleBar
              title="My Family & Friends"
              style={{ marginBottom: 0 }}
            />
            <div>
              <SelectedMember memberId={memberId} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const memberId = context?.params?.id;

  return {
    props: {
      memberId,
    },
  };
};

export default SelectedMemberPage;
