import { useCart } from "../../../src/providers/cart"
import { useDeviceType } from "../../../customHooks"
import { cartSteps } from "../CartStepsCont/CartStepsCont"
import styles from "./Stepper.module.css"

const GreenTickIcon = ({ duration, delay, id }) => {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id}>
          <stop offset="0" stopColor="#31CCB0">
            <animate dur={duration} attributeName="offset" fill="freeze" from="0" to="1" />
          </stop>
          <stop offset="0" stopColor="#fff">
            <animate dur={duration} attributeName="offset" fill="freeze" from="0" to="1" />
          </stop>
        </linearGradient>
      </defs>
      <path fillRule="evenodd" clipRule="evenodd" d="M5.71107 12.5773L0.508592 7.28964C-0.203657 6.56573 -0.162775 5.42041 0.599541 4.74405C1.36186 4.06768 2.56794 4.10661 3.28019 4.83041L7.29316 8.90902L13.6452 3.27315C13.7023 3.22241 13.762 3.17593 13.8237 3.13317L16.8108 0.482919C17.5731 -0.193446 18.7793 -0.154517 19.4914 0.569392C20.2037 1.29319 20.1627 2.43862 19.4005 3.11499L10.2771 11.2098L10.2674 11.1999L7.11149 14L5.71107 12.5773Z" fill={`url(#${id})`} />
    </svg>
  )
}

const Stepper = ({ currentStep, setCurrentStep, onClick }) => {

  const { setErrorMessage } = useCart()
  const deviceType = useDeviceType();

  const handleStepClick = (e, index) => {
    // console.log(currentStep, index, "clicked")
    if (currentStep > index) {
      window.history.go(index - currentStep)
    } else if (index > currentStep) {
      setErrorMessage("Please complete the current step")
    }
  }

  return (
    <div className={styles.cont} id={'cart-stepper'}>
      <div className={styles.stepsCont}>
        {cartSteps.map((step, index) => {
          return (
            <div key={step.name} className={styles.stepCont}>
              <div
                className={`${styles.step} `}
                onClick={(e) => handleStepClick(e, index)}
                style={{
                  background: (index === currentStep)
                    ? '#164A7A'
                    : (index < currentStep)
                      ? '#F5F5F5'
                      : '#9D9FA1',
                  transition: index === currentStep ? 'all 0ms linear 250ms' : '',
                  cursor: deviceType === 'mobile' ? 'none' : (currentStep > index ? 'pointer' : (currentStep === index ? 'default' : 'not-allowed'))
                }}
              >
                {currentStep > index ? (
                  <GreenTickIcon duration={"100ms"} id={step.name} />
                ) : (
                  <span className={styles.number}>{index + 1}</span>
                )}
              </div>
              <span dangerouslySetInnerHTML={{ __html: step.name }}></span>
            </div>
          )
        })}
      </div>

      <hr
        className={styles.line}
        style={{
          backgroundPosition: 100 - (Math.max(0, currentStep) * 33) + "%" + " 0"
        }}
      />
    </div>
  )
}

export default Stepper;