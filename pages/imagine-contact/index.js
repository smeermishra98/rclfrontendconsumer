import PageHeading from '../../components/PageHeading'
import AppLayout from '../../layout/appLayout'
import styles from './index.module.css'
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaPinterest,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa'
import { useState } from 'react'
import { FieldError } from '../../components/FieldError'
import { useGetCityListQuery } from '../../src/services/getCityApi'
import { Grid } from '@mui/material'
import { validation } from '../../common/utils'
import { useAddCallMutation } from '../../src/services/addFeedback'
import { useRouter } from 'next/router'
function ImagineContact() {
    const router = useRouter()
  const { data: CityList, isLoading: cityLoading } = useGetCityListQuery()
  const [addCall] = useAddCallMutation()
  var url = `https://redcliffelabs.com` + router.pathname;
  const [cityFocus, setCityFocus] = useState(false)
  const [state, setState] = useState({
    name: '',
    phone_no: '',
    email: '',
    city: '',
    message: '',
    optin: true,
  })
  const [error, setError] = useState()
  const onChange = (e) => {
    if (e.target.name === 'optin') {
      setState({
        ...state,
        [e.target.name]: e.target.checked,
      })
    } else {
      setState({
        ...state,
        [e.target.name]: e.target.value,
      })
    }
  }
  const onSubmit = (e) => {
    e.preventDefault()
    const error = validation(state)
    setError(error)
    if(!Object.keys(error)?.length){
      addCall({ ...state, source: 'Ecommerce', url })
      setState({
        name: '',
        phone_no: '',
        email: '',
        city: '',
        message: '',
        optin: true,
      })
    }
  }
  return (
    <AppLayout>
      <PageHeading text="Contact US" link="Contact" />
      <div className={styles.ContactUsWrapper}>
        <div className={styles.section}>
          <h5 className={styles.head}>MESSAGE US</h5>
        </div>
        <div className={`${styles.container} ${styles.contentContainer}`}>
          <div className={styles.content}>
            <h2 className={styles.title}>We’d Love to hear from you</h2>
            <p>
              If you have any questions or queries, our customer support team is
              always there to assist you. Feel free to contact us and we will
              get back to you as soon as possible.
            </p>
          </div>
        </div>
        <div className={styles.formContainer}>
          <form className={`${styles.form} container`} onSubmit={onSubmit}>
            <Grid container spacing={2}>
              <Grid sm={6} xs={12}>
                <div className={styles.inputContainer}>
                  {/* <input value={name} type="text"  placeholder="Your Name*" onChange={(e) => setName(e.target.value)} /> */}
                  <input
                    placeholder="Enter Name"
                    onChange={onChange}
                    name='name'
                    value={state.name}
                  ></input>
                  <FieldError text={error?.name} />
                </div>
              </Grid>
              <Grid sm={6} xs={12}>
                <div className={styles.inputContainer}>
                  <input
                    value={state.email}
                    type="email"
                    name='email'
                    placeholder="Your Email*"
                    onChange={onChange}
                  />
                  <FieldError text={error?.email} />
                </div>
              </Grid>
              <Grid sm={6} xs={12}>
                <div className={styles.inputContainer}>
                  {/* <input value={tel} required type="tel"  placeholder="Enter Phone*" onChange={(e) => setTel(e.target.value)} /> */}
                  <input
                    placeholder="Enter Phone*"
                    name='phone_no'
                    onChange={onChange}
                    value={state.phone_no}
                  ></input>
                  <FieldError text={error?.phone_no} />
                </div>
              </Grid>
              <Grid sm={6} xs={12}>
                <div
                  className={styles.inputContainer}
                  style={{ position: 'relative' }}
                >
                  <input
                    value={state?.city}
                    onBlur={() => {
                      setTimeout(() => {
                        setCityFocus(false)
                      }, 500)
                    }}
                    onFocus={() => setCityFocus(true)}
                    type="text"
                    name={'city'}
                    placeholder={`Enter City`}
                    onChange={onChange}
                  />
                  <div className={styles.cityList}>
                    {cityLoading ? (
                      <h5></h5>
                    ) : (
                      cityFocus &&
                      CityList &&
                      CityList.cities
                        .filter((name) => {
                          if (state?.city == '') {
                            return name
                          } else if (
                            name.toLowerCase().includes(state?.city.toLowerCase())
                          ) {
                            return name
                          }
                        })
                        .map((filteredName, index) => {
                          if (index <= 1) {
                            return (
                              <div
                                className={styles.cityItem}
                                key={index}
                                onClick={() =>
                                  setState({
                                    ...state,
                                    city: filteredName,
                                  })
                                }
                              >
                                {' '}
                                <span>{filteredName}</span>{' '}
                              </div>
                            )
                          }
                        })
                    )}
                  </div>
                  <FieldError text={error?.city} />
                </div>
              </Grid>
              <Grid xs={12}>
                <div className={styles.inputContainer}>
                  <textarea
                    name="message"
                    id="message"
                    rows="10"
                    placeholder="Type Your Message Here*"
                    value={state.message}
                    onChange={onChange}
                  ></textarea>
                  <FieldError text={error?.message} />
                </div>
              </Grid>
              <Grid xs={12}>
                <div className={styles.opt_Div}>
                  <input
                    type="checkbox"
                    value={state.optin ? 1 : 0}
                    onChange={onChange}
                    name="optin"
                    defaultChecked
                    style={{ width: '22px', height: '22px' }}
                  />
                  <span className={'watsap'}>
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 24 24"
                      className={'wtsapIcon'}
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g>
                        <path fill="none" d="M0 0h24v24H0z"></path>
                        <path
                          fillRule="nonzero"
                          d="M2.004 22l1.352-4.968A9.954 9.954 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10a9.954 9.954 0 0 1-5.03-1.355L2.004 22zM8.391 7.308a.961.961 0 0 0-.371.1 1.293 1.293 0 0 0-.294.228c-.12.113-.188.211-.261.306A2.729 2.729 0 0 0 6.9 9.62c.002.49.13.967.33 1.413.409.902 1.082 1.857 1.971 2.742.214.213.423.427.648.626a9.448 9.448 0 0 0 3.84 2.046l.569.087c.185.01.37-.004.556-.013a1.99 1.99 0 0 0 .833-.231c.166-.088.244-.132.383-.22 0 0 .043-.028.125-.09.135-.1.218-.171.33-.288.083-.086.155-.187.21-.302.078-.163.156-.474.188-.733.024-.198.017-.306.014-.373-.004-.107-.093-.218-.19-.265l-.582-.261s-.87-.379-1.401-.621a.498.498 0 0 0-.177-.041.482.482 0 0 0-.378.127v-.002c-.005 0-.072.057-.795.933a.35.35 0 0 1-.368.13 1.416 1.416 0 0 1-.191-.066c-.124-.052-.167-.072-.252-.109l-.005-.002a6.01 6.01 0 0 1-1.57-1c-.126-.11-.243-.23-.363-.346a6.296 6.296 0 0 1-1.02-1.268l-.059-.095a.923.923 0 0 1-.102-.205c-.038-.147.061-.265.061-.265s.243-.266.356-.41a4.38 4.38 0 0 0 .263-.373c.118-.19.155-.385.093-.536-.28-.684-.57-1.365-.868-2.041-.059-.134-.234-.23-.393-.249-.054-.006-.108-.012-.162-.016a3.385 3.385 0 0 0-.403.004z"
                        ></path>
                      </g>
                    </svg>
                  </span>
                  <span className={styles.textt}>
                    Opt-in for WhatsApp updates{' '}
                  </span>
                </div>
                <FieldError text={error?.optin} />
              </Grid>
            </Grid>
            <div className='text-center'>
            <button
              className="btn-primary"
              type="submit"
              style={{ margin: 'auto' }}
            >
              Submit
            </button>
            </div>
          </form>
        </div>
        <div className={`${styles.container} ${styles.contentContainer}`}>
          <div className={styles.content}>
            <h2 className={styles.title}>
              Please get in touch and our expert support team will answer your
              questions
            </h2>
            <p>
              Please do not hesitate to get in touch with your inquiry, your
              feedback, or with any comments you might have.
            </p>
            <p className={styles.subHead}>
              Call us for instant assistance to this number
            </p>
            <h2 style={{ textAlign: 'center' }}>
              <a
                href="tel:+918988980101"
                className={styles.title}
                style={{ color: '#0a406b', marginBottom: '1rem' }}
              >
                898 898 0101
              </a>
            </h2>
            <div className={styles['social-icons']}>
              <div>
                <a
                  className={styles.color}
                  target="_blank"
                  rel="noreferrer"
                  href="https://twitter.com/redcliffelab"
                >
                  <FaTwitter fontSize="1.3rem" />
                </a>
              </div>
              <div>
                <a
                  target="_blank"
                  className={styles.color}
                  rel="noreferrer"

                  href="https://www.youtube.com/c/RedcliffeLabs"
                >
                  <FaYoutube fontSize="1.3rem" />
                </a>
              </div>
              <div>
                <a
                  target="_blank"
                  rel="noreferrer"

                  className={styles.color}
                  href="https://in.pinterest.com/Redcliffe_Labs"
                >
                  <FaPinterest fontSize="1.3rem" />
                </a>
              </div>
              <div>
                <a
                  rel="noreferrer"
                  target="_blank"
                  className={styles.color}
                  href="https://www.facebook.com/RedcliffeLabs/"
                >
                  <FaFacebook fontSize="1.3rem" />
                </a>
              </div>
              <div>
                <a
                  rel="noreferrer"
                  target="_blank"
                  className={styles.color}
                  href="https://www.linkedin.com/company/redcliffe-labs/"
                >
                  <FaLinkedin fontSize="1.3rem" />
                </a>
              </div>
              <div>
                <a
                  target="_blank"
                  rel="noreferrer"

                  className={styles.color}
                  href="https://www.instagram.com/redcliffelabs/"
                >
                  <FaInstagram fontSize="1.3rem" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.MapWrapper}>
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0751137405027!2d77.37355871440704!3d28.627510791060597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce523c1c96def%3A0x6010ed62e1a1f0e8!2sRedcliffe%20Lifesciences%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1620140682549!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
          style={{ border: '0' }}
        ></iframe>
      </div>
    </AppLayout>
  )
}
export default ImagineContact
