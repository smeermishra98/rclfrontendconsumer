import React, { useEffect } from "react";

interface DynamicScriptProps {
  id: string;
  children?: string;
  src?: string;
}

const DynamicScript: React.FC<DynamicScriptProps> = ({ id, children, src }) => {
  useEffect(() => {
    if (typeof window.google === "undefined") {
      const script = document.createElement("script");
      script.id = id;
      if (src) {
        script.src = src;
      }
      if (children) {
        script.innerHTML = children;
      }
      document.body.appendChild(script);
    }
  }, [id, children]);

  return null;
};

export default DynamicScript;
