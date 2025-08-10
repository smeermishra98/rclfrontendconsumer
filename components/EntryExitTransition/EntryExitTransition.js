import { useEffect, useState, Children } from "react";
import styles from "./EntryExitTransition.module.css"

const EntryExitTransition = ({ children, maxHeight, entryTransition, exitTransition, duration, delay }) => {
  const [childrenClone, setChildrenClone] = useState([]);

  useEffect(() => {
    if (children?.length !== childrenClone.length) {
      setTimeout((children) => {
        setChildrenClone([...children?.filter?.((child) => !!child)])
      }, duration + delay, children)
    }

    let root = document.documentElement;
    root.style.setProperty('--custom-transition-slide-max-height', maxHeight)
    root.style.setProperty('--custom-transition-duration', duration + 'ms')
    root.style.setProperty('--custom-transition-delay', delay + 'ms')
  }, [children])

  let addedElements = 0;
  let removedElements = 0;

  return (
    <>
      {children?.length >= childrenClone?.length ? (
        Children.map((children?.filter?.((child) => !!child)), (child, index) => {
          if (childrenClone?.length > (index - addedElements)) {
            if (child?.key !== childrenClone[index - addedElements]?.key) {     //means elemnet is added
              addedElements += 1;
              return <div key={child?.key + '-wrapper'} className={styles[entryTransition]}>{child}</div>
            }
            else                                              // means element is unchanged
              return <div key={child?.key + '-wrapper'}>{child}</div>;
          }
          else {
            addedElements += 1;                               //means elemnet is added
            return <div key={child?.key + '-wrapper'} className={styles[entryTransition]}>{child}</div>;
          }
        })
      ) : (
        Children.map((childrenClone), (child, index) => {
          if (children?.length > (index - removedElements)) {
            if (child?.key !== children[index - removedElements]?.key) {         //means elemnet is removed
              removedElements += 1;
              return <div key={child?.key + '-wrapper'} className={styles[exitTransition]}>{child}</div>
            }
            else                                           // means element is unchanged
              return <div key={child?.key + '-wrapper'}>{child}</div>;
          }
          else {                                            //means elemnet is removed
            removedElements += 1;
            return <div key={child?.key + '-wrapper'} className={styles[exitTransition]}>{child}</div>;
          }
        })
      )}
    </>
  )

}

EntryExitTransition.defaultProps = {
  entryTransition: 'slideIn',
  exitTransition: 'slideOut',
  maxHeight: '150px',
  duration: 250,
  delay: 100,
}

export default EntryExitTransition;