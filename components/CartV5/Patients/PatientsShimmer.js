import ShimmerCard from "../../shimmerCard/shimmerCard";
import styles from "./PatientsShimmer.module.css"

const PatientsShimmer = () => {
  return (
    <div className={styles.cont}>
      {[1, 2, 3].map((val, index) => (
        <div className={styles.bar} key={index}>
          <ShimmerCard
            forceShimmer={true}
            style={{
              height: index === 0 ? '25px' : '20px',
              borderRadius: '5px',
              width: '100%',
              margin: '0'
            }}
          />
          <div className={styles.square} />
        </div>
      ))}
      <hr style={{ height: '1px', background: 'linear-gradient(to right, transparent 18px, #d9d9d9 18px calc(100vw - 12px), transparent calc(100vw - 12px))' }} />
    </div>
  )
}

export default PatientsShimmer;