import { useEffect } from "react";
import { useRouter } from "next/router";

const Index = () => {
  const router = useRouter();

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const isIOS = /iPad|iPhone|iPod/.test(userAgent) && !window.MSStream;
    const isAndroid = /android/i.test(userAgent);

    if (isIOS) {
      router.push('https://apps.apple.com/in/app/redcliffe-labs/id1602990503');
    } else if (isAndroid) {
      router.push('https://play.google.com/store/apps/details?id=com.redcliffelabs');
    } else {
      router.push('/');
    }
  }, []);

  return null;
};

export default Index;
