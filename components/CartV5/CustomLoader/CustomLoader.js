import { useEffect } from "react"
import styles from "./CustomLoader.module.css"

let count = 0;
let timeToDelay = 0;
let iterationCount = 0;

const INTERVAL_TIME = 10;

const CustomLoader = ({
  style,
  thickness,
  duration,
  delay,
  primaryColor,
  secondaryColor,
  backgroundColor,
  updateVariables,
  innerBorderRadius,
  iterations
}) => {

  useEffect(() => {
    if (updateVariables) {
      let root = document.documentElement;
      root.style.setProperty('--loader-primary-color', primaryColor);
      root.style.setProperty('--loader-secondary-color', secondaryColor);
      root.style.setProperty('--loader-background-color', backgroundColor);
      root.style.setProperty('--loader-thickness', thickness);
      root.style.setProperty('--loader-duration', duration + "ms");

      count = 0;
      timeToDelay = 0;
      iterationCount = 0;

      let id = setInterval(() => {
        if (timeToDelay) {
          timeToDelay -= INTERVAL_TIME
          timeToDelay = Math.max(0, timeToDelay);
        }
        if (timeToDelay) {
          return
        }
        if (root.style.getPropertyValue('--loader-value') == 100) {
          root.style.setProperty('--loader-value', 0);
          count = 0;
          timeToDelay = delay - INTERVAL_TIME;

          iterationCount++;
          if (iterationCount >= iterations) {
            root.style.setProperty('--loader-value', 100);
            clearInterval(id);
          }

          return;
        }
        count++;
        root.style.setProperty('--loader-value', Math.min(count * (100 / (duration / INTERVAL_TIME)), 100));
      }, [INTERVAL_TIME])

      return () => {
        clearInterval(id);
      }
    }
  }, [])

  return (
    <div className={styles.loader} style={style}>
      {/* <progress></progress> */}
      <div
        style={{
          background: backgroundColor,
          height: `calc(${style.height} - ${thickness})`,
          width: `calc(${style.width} - ${thickness})`,
          borderRadius: innerBorderRadius ?? style.borderRadius,
        }}>
      </div>
    </div>
  )
}

CustomLoader.defaultProps = {
  style: {
    height: '100%',
    width: '100%',
    borderRadius: '50%',
  },
  thickness: '10px',
  duration: '1000',
  delay: '500',
  primaryColor: '#e5184e',
  secondaryColor: '#0009',
  backgroundColor: 'white',
  updateVariables: true,
  innerBorderRadius: undefined,
  iterations: 1000,
}

export default CustomLoader;