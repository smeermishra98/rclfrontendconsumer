import { useEffect } from "react";
import styles from "./dynamicPlaceholder.module.css"

const DynamicPlaceHolder = () => {

  useEffect(() => {
    if (window?.screen?.width < 480) {
      if (localStorage.getItem("recentlyViewed")
        && JSON.parse(localStorage.getItem("recentlyViewed"))?.length
      ) {
        let placeholderDiv = document.getElementById('dynamic-placeholder');
        if (placeholderDiv)
          placeholderDiv.style.height = '325px';
        window.RED_RECENTLY_VIEWED = true
      }
    }
  }, [])

  return (
    <>
      <div
        id="dynamic-placeholder"
        className={styles.dynamicPlaceHolder}
      ></div>
      <script
        dangerouslySetInnerHTML={{
          __html: `if (window?.screen?.width < 480) {
              if (localStorage.getItem("recentlyViewed")
                && JSON.parse(localStorage.getItem("recentlyViewed"))?.length
              ) {
                let placeholderDiv = document.getElementById('dynamic-placeholder');
                if (placeholderDiv)
                  placeholderDiv.style.height = '325px';
                window.RED_RECENTLY_VIEWED = true
              }
            }`,
        }}
      ></script>
    </>
  )
}

export default DynamicPlaceHolder;