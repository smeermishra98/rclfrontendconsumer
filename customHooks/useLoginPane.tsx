import { useRouter } from "next/router";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setloginSliderstate, selectloginSlider, selectVerifySlider } from "../src/slice/LoginPageSlice";

export const useLoginPane = () => {
  const router = useRouter()
  const dispatch = useDispatch();

  const loginSliderState = useSelector(selectloginSlider);
  const verifySliderState = useSelector(selectVerifySlider);

  const showLoginPane = () => {
    router.push(router.asPath + '#login=true')
    dispatch(setloginSliderstate(true));
  }

  useEffect(() => {
    if (loginSliderState !== true && verifySliderState !== true && router.asPath.includes('login=true')) {
      router.back();
    }
  }, [loginSliderState, verifySliderState, router])

  return showLoginPane
}
