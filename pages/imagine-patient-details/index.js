import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { validation } from '../../common/utils'
import CartRightBar from '../../components/cartRigthBar'
import { FieldError } from '../../components/FieldError'
import { getCartDetails } from '../../components/Header/headerSlice'
import { Warning } from '../../components/Warning'
import AppLayout from '../../layout/appLayout'
import { store } from '../../src/store'
import cartStyles from '../../styles/Cart.module.css'
import styles from './index.module.css'
function PatientDetail() {
    const router = useRouter()
  const [state, setState] = useState({
    name: '',
    mobile: '',
    year: '',
    gender: '',
    email: '',
    area: '',
  })
  const [error, setError] = useState({})
  const [details,setDetails] = useState([])
  const onChange = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    const error = validation(state)
    setError(error)
    if(!Object.keys(error)?.length){
      localStorage.setItem("patientDetail", JSON.stringify(state));
      router.push({
        pathname: `/imaging/timeSlot`,
        state: 0,
      })
    }
  }
  useEffect(() => {
    store.dispatch(getCartDetails({city:'',center:''})).then((res) => {
      console.log(res,res.payload,'res')
      setDetails(res?.payload[0]?.product)
    })
  }, [])
  
  return (
    <AppLayout footer={false}>
      <div className={styles.backIcon}>Patient Details</div>
      <div className={`${styles.patientDetails} ${styles['patient-detail']}`}>
        <div className={cartStyles.cart_main}>
          <div className={cartStyles.cart_leftSide}>
            <Warning desc="These details will appear on your final test reports" />
            <div className={`${styles.patientForm}  ${styles.neonBox}`}>
              <form onSubmit={handleSubmit}>
                <div className={`${styles.d_flex} ${styles.flex_column}`}>
                  <label className={styles.patientLabel}>PATIENT&#39;S NAME</label>
                  <input
                    type="text"
                    placeholder="Enter Name"
                    className={styles.patentInput}
                    name="name"
                    value={state.name}
                    onChange={onChange}
                  />
                  <FieldError text={error?.name} />
                </div>
                <div className={`${styles.d_flex} ${styles.flex_column}`}>
                  <label className={styles.patientLabel}>MOBILE NUMBER</label>
                  <input
                    type="text"
                    placeholder="Enter Mobile Number"
                    className={styles.patentInput}
                    name="mobile"
                    onChange={onChange}
                    value={state.mobile}
                  />
                  <FieldError text={error?.mobile} />
                </div>
                <div className={styles.bottom_form}>
                  <div className={`${styles.d_flex} ${styles.flex_column}`}>
                    <label className={styles.patientLabel}>AGE</label>
                    <input
                      type="number"
                      placeholder="In Years"
                      min="1"
                      max="104"
                      name="year"
                      value={state.year}
                      className={`${styles.miniInput} ${styles.patentInput}`}
                      onChange={onChange}
                    />
                    <FieldError text={error?.year} />
                  </div>

                  <div
                    className={`${styles.d_flex} ${styles.flex_column} ${styles.patientGenderBox}`}
                  >
                    <label className={styles.patientLabel}>GENDER</label>
                    <div className={styles.d_flex}>
                      <label className={styles.patientLabel}>
                        <input
                          type="radio"
                          placeholder="Male"
                          value="male"
                          name="gender"
                          className={`${styles.miniInput} ${styles.patentInput}`}
                          onChange={onChange}
                          style={{ marginRight: '1rem', height: '2rem' }}
                        />
                        <span
                          className={`${styles.male} ${styles.miniInput} ${styles.patentInput}`}
                        >
                          Male
                        </span>
                      </label>
                      <label className={styles.patientLabel}>
                        <input
                          type="radio"
                          placeholder="Female"
                          value="female"
                          name="gender"
                          className={styles.miniInput}
                          onChange={onChange}
                          style={{ marginRight: '1rem', height: '2rem' }}
                        />
                        <span
                          className={`${styles.female} ${styles.miniInput} ${styles.patentInput}`}
                        >
                          Female
                        </span>
                      </label>
                    </div>
                    <FieldError text={error?.gender} />
                  </div>
                </div>
                <div className={`${styles.d_flex} ${styles.flex_column}`}>
                  <label className={styles.patientLabel}>EMAIL ID</label>
                  <input
                    type="email"
                    className={styles.patentInput}
                    placeholder="EMAIL ID"
                    name="email"
                    value={state.email}
                    onChange={onChange}
                    required
                  />
                  <FieldError text={error?.email} />
                </div>
                <input type="submit" hidden />
              </form>
            </div>
          </div>
          <div className={cartStyles.cart_RightSide}>
            <div className={styles.mobilePatientForm}>
            <CartRightBar details={details} handleSubmit={handleSubmit}/>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
export default PatientDetail
