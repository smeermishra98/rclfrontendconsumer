import { useEffect, useState } from "react";
export const useOnScreen = (ele: HTMLElement): boolean => {
  const [isIntersecting, setIntersecting] = useState<boolean>(false);
  useEffect(() => {
    const observer: IntersectionObserver = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting)
    );
    if (ele) {
      observer.observe(ele);
    }
  }, [])
  return isIntersecting;
}
