import dynamic from "next/dynamic";
import { useDeviceType } from "../../customHooks";
import BackdropLoader from "../backdropLoader/backdropLoader";
import IsVIPMember from "../homepage/membership/isVIPMember";
const MobileHeader = dynamic(() => import("./MobileHeader"), {
  loading: () => <BackdropLoader />,
  ssr: true,
});

const DesktopHeader = dynamic(() => import("./DesktopHeader"), {
  loading: () => <BackdropLoader />,
  ssr: true,
});

const Header = ({ deviceType, combinedData }) => {
  const clientDeviceType = useDeviceType();
  let device = deviceType || clientDeviceType;

  return (
    <>
      <header style={{ display: "contents" }}>
        {device === "mobile" ? <MobileHeader /> : <DesktopHeader combinedData={combinedData} />}
      </header>
      <IsVIPMember />
    </>
  );
};
Header.defaultProps = {
  deviceType: "",
};

export default Header;
