import { useEffect, useState } from "react";

export const useBrowserType = (): string => {
  const [browserType, setBrowserType] = useState<string>("");

  useEffect(() => {
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    const isChrome = /chrome/i.test(navigator.userAgent);
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

    if (isSafari) {
      setBrowserType("Safari");
    } else if (isIOS) {
      setBrowserType("SafariIOS");
    } else if (isChrome) {
      setBrowserType("Chrome");
    } else {
      setBrowserType("Unknown");
    }
  }, []);

  return browserType;
};
