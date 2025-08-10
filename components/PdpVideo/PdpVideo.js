import styles from "./PdpVideo.module.css"
const PdpVideo=({video})=>{
  return (
    <div className={styles.div}>
      <video
        className={styles.video}
        autoPlay
        loop
        muted
        controls={true} // Set to true if you want to display video controls
      >
        <source className={styles.src} src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}


export default PdpVideo;