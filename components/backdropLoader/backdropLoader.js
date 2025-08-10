import { useEffect } from "react";
import { CircularProgress } from "@mui/material";
import styles from "./backdropLoader.module.css"

const BackdropLoader = () => {

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    return () => document.body.style.overflow = 'auto'
  }, [])

  return (
    <div className={styles.backdrop}>
      <CircularProgress className={styles.progress}/>
    </div>
  )
}

export default BackdropLoader;