import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const ZegoCloudVid = (Props) => {
  const { roomId: roomID, userId: userID, userName: userName } = Props;

  const appID = 393265150;
  const serverSecret = "dd421e69101480fab5cdf1180ff77140";
  const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    roomID,
    userID,
    userName
  );

  // Create instance object from Kit Token.
  let zp = ZegoUIKitPrebuilt.create(kitToken);

  let myMeeting = async (element) => {
    // start the call
    zp.joinRoom({
      container: element,
      turnOnMicrophoneWhenJoining: true,
      turnOnCameraWhenJoining: true,
      showMyCameraToggleButton: true,
      showMyMicrophoneToggleButton: true,
      showAudioVideoSettingsButton: false,
      showScreenSharingButton: false,
      showTextChat: false,
      showUserList: false,
      //   maxUsers: 9,
      maxUsers: 2,
      layout: "Auto",
      showLayoutButton: false,
      sharedLinks: [
        {
          name: "Meeting Link",
          url: `${window.location.origin}${window.location.pathname}?roomID=${roomID}&userId=${userID}&userName=${userName}`,
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.GroupCall, // To implement 1-on-1 calls, modify the parameter here to [ZegoUIKitPrebuilt.OneONoneCall].
      },
    });
  };

  return (
    <div style={{ width: "100vw", height: "100vh" }} ref={myMeeting}></div>
  );
};

export default ZegoCloudVid;
