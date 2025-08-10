import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

const useLogin = () => {
  const [showLoginScreen, setShowLoginScreen] = useState<boolean>(false);
  const { userDetails } = useSelector((state: any) => state.loginPageSlice);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user")!);
    if (!user) {
      setShowLoginScreen(true);
    } else {
      setShowLoginScreen(false);
    }
  }, [userDetails]);
  return showLoginScreen;
};

export default useLogin;