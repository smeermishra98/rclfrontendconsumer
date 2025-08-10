import dynamic from "next/dynamic";

const ZegoCloud = dynamic(
  () => import("../../components/ZegoCloud/ZegoCloud"),
  {
    ssr: false,
  }
);

const Zego = () => {
  let query = null;
  let roomId = null,
    userId = null,
    userName = null;
  if (typeof window === "object") {
    query = new URLSearchParams(window.location.search);
    roomId = query.get("roomId");
    userId = query.get("userId");
    userName = query.get("userName");
  }
  return <ZegoCloud roomId={roomId} userId={userId} userName={userName} />;
};

export default Zego;
