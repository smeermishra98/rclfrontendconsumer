import { useEffect, useState } from 'react';
import { ripple, outsideClickHandler } from '../../shared/utils';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import styles from "./CustomSelectV5.module.css"

const CustomSelectV5 = ({
  options,
  setShowOptions,
  selectedValue,
  setSelectedValue,
  direction,
  placeholder,
  idSuffix,
  animationTime,
  optionHeight,
  selectedValueHeight,
  borderRadius,
  rippleDuration,
  rippleColor,
}) => {

  const [expand, setExpand] = useState(false);

  useEffect(() => {
    if (expand) {
      let optionSpans = document.getElementsByName("option-" + idSuffix);
      let timeInterval = Math.ceil(animationTime / options.length)
      let idx = 0
      for (const option of optionSpans) {
        option.style.transition = `all ${timeInterval}ms linear ${timeInterval * idx}ms`
        option.style.transform = `scaleY(1)`
        option.style.height = optionHeight
        idx += 1;
      }

      let ele = document.getElementById(`select-cont-${idSuffix}`)
      if (ele) {
        outsideClickHandler(ele, () => setExpand(false))
      }
      setShowOptions(true)
    } else {
      let optionSpans = document.getElementsByName("option-" + idSuffix);
      let timeInterval = Math.ceil(animationTime / options.length)
      let idx = options.length - 1;
      for (const option of optionSpans) {
        option.style.transition = `all ${timeInterval}ms linear ${timeInterval * idx}ms`
        option.style.transition = `scaleY(0)`
        option.style.height = '0'
        idx -= 1;
      }
      setShowOptions(false);
    }
  }, [expand])

  return (
    <div
      className={styles.cont}
      style={{
        borderRadius: expand ? (direction === 'down' ? `${borderRadius} ${borderRadius} 0 0` : `0 0 ${borderRadius} ${borderRadius}`) : borderRadius,
        height: selectedValueHeight
      }}
      id={"select-cont-" + idSuffix}
    >
      <div
        className={styles.selected}
        onClick={() => {
          setExpand(!expand)
        }}
        style={{
          borderRadius: expand ? (direction === 'down' ? `${borderRadius} ${borderRadius} 0 0` : `0 0 ${borderRadius} ${borderRadius}`) : borderRadius,
          height: selectedValueHeight,
          // borderBottom: expand ? '1px solid #a7a7a7' : 'none',
          backgroundColor: expand ? '#eee' : '#f6f6f6'
        }}

      >
        <span>{options.find((option) => option.value === selectedValue)?.text ?? placeholder}</span>
        <ExpandMoreIcon
          style={{
            transition: `transform ${animationTime}ms linear 0ms`,
            transform: expand ? 'rotate(180deg)' : 'rotate(0deg)'
          }}
        />
      </div>

      <div
        id={"options-cont-" + idSuffix}
        className={styles.optionsCont}
        style={{
          top: direction === 'down' ? selectedValueHeight : 'unset',
          bottom: direction === 'up' ? selectedValueHeight : 'unset',
          // border: expand ? '1px solid #ccc' : 'none',
          // borderTop: 'none',
          // borderRadius: direction === 'down' ? '0 0 10px 10px' : '10px 10px 0 0',
        }}
      >
        {options?.map((option, index) => (
          <span
            key={option.value || index}
            id={"option-" + idSuffix}
            className={`${styles.option} ${option.value === selectedValue ? styles.optionselected : ""}`}
            onClick={(e) => {
              ripple(e, rippleDuration, rippleColor);
              setSelectedValue(option.value)
              setExpand(false);
            }}
            style={{
              borderRadius: direction === 'down'
                ? (index === (options.length - 1) ? `0 0 ${borderRadius} ${borderRadius}` : '0px')
                : (index === 0 ? `${borderRadius} ${borderRadius} 0 0` : '0px'),
              lineHeight: optionHeight,
              borderBottom: !expand || ((index === (options.length - 1))) ? 'none' : '1px solid #ccc',
              // borderBottom: 'none'
              // borderTop: 'none'
            }}
            name={"option-" + idSuffix}
          >
            {option.text}
          </span>
        ))}
      </div>
    </div>
  )
}

CustomSelectV5.defaultProps = {
  setSelectedValue: () => { },
  selectedValue: "male",
  options: [
    { value: "Male", text: "Male" },
    { value: "Female", text: "Female" },
    { value: "other", text: "Other" },
  ],
  setShowOptions: () => { },
  direction: "down", //down
  placeholder: "Gender",
  idSuffix: "",
  animationTime: 200,
  optionHeight: '40px',
  selectedValueHeight: '48px',
  borderRadius: '10px',
  rippleDuration: 150,
  rippleColor: "",
}

export default CustomSelectV5;