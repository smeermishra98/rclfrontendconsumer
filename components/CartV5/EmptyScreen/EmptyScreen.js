import Image from "next/image";
import styles from "./EmptyScreen.module.css"

const EmptyScreen = ({ imgSrc, head, subHead, btnText, onClick }) => {
  return (
    <div className={styles.cont}>
      <Image
        src={imgSrc}
        height={128}
        width={128}
        // fill
        // style={{
        //   objectFit: 'contain',
        //   objectPosition: 'center center',
        // }}
      />
      <h6>{head}</h6>
      <p>{subHead}</p>
      <button onClick={() => onClick()}>{btnText}</button>
    </div>
  )
}

EmptyScreen.defaultProps = {
  imgSrc: 'https://staticcdn.redcliffelabs.com/media/gallary-file/None/942208c5-ebe6-4c39-b3e2-7967f21ab95c.png'
}

export default EmptyScreen;