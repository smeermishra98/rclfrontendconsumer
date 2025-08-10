import React, { useEffect } from "react";

function Blog() {
  useEffect(() => {
    window.location.href = "https://redcliffelabs.com/myhealth/";
  }, []);

  return (
    <>
      <h1>Redirecting</h1>
    </>
  );
}

export default Blog;
