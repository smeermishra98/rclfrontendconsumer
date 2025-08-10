import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import NPSFeedback from "../../components/NPSFeedback";
import { submitFeedback } from "../../src/slice/BookingSlice";
import { useDispatch } from "react-redux";
import MobileTitleBarV2 from "../../components/MobileTitleBarV2";
import Header from "../../components/HeaderV5/Header";
import { useDeviceType } from "../../customHooks";

// import Header from "../../components/HeaderV5/Header";
const Feedback = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const deviceType = useDeviceType();

  const [answerId, setAnswerId] = useState(1);

  const helpToBack = async () => {
    router.back();
  };

  useEffect(() => {
    const qId = router?.query?.question;
    if (qId) {
      const name = router?.query?.name;
      const email = router?.query?.email;
      const booking = router?.query?.bookingid;
      const answerId = router?.query?.grade;

      const body = {
        name: name,
        email: email,
        booking: booking,
        feedback_ans: [{ feedback_questions: qId, grade: answerId }],
      };

      const data = {
        body: body,
      };
      dispatch(submitFeedback(data));
    }
  }, [router]);

  useEffect(() => {
    setAnswerId(router?.query?.grade);
  }, [router.isReady]);

  return (
    <>
      {deviceType !== "mobile" ? <Header deviceType={deviceType} /> : null}
      <section className="main-container">
        <MobileTitleBarV2
          title={"Share your feedback"}
          onBack={() => helpToBack()}
          showBackButton = {false}
        />
        <NPSFeedback
          answerId={answerId}
          name={router?.query?.name}
          email={router?.query?.email}
          booking={router?.query?.bookingid}
          qId={router?.query?.question}
        />
      </section>
    </>
  );
};



export default Feedback;
