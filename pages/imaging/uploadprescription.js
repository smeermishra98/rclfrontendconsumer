import React, { useState } from 'react'
import AppLayout from '../../layout/appLayout'
import { RiWhatsappFill } from 'react-icons/ri'
import { FaPlusSquare } from 'react-icons/fa'
import { Modal } from 'react-responsive-modal'
import { AiOutlineDoubleRight } from 'react-icons/ai'
import * as styles from './index.module.css'
import { FieldError } from '../../components/FieldError'
import { onKeyPress, validation } from '../../common/utils'
import Address from '../../components/Address'
import { store } from '../../src/store'
import { addUploadPrescription } from '../../src/slice/uploadPrescriptionSlice'
import SuccessModel from '../../components/Lpcomponent/SuccessModel'

const Uploadprescription = () => {
  const [state, setState] = useState({
    name: '',
    age: '',
    address: '',
    testname: '',
    mobile: '',
    gender: '',
    parent_name: '',
    url: '/imaging',
    image: '',
  })
  const [error, setError] = useState()
  const [open, setOpen] = useState(false)
  const [openSuccModel, setSucc] = useState(false)
  const onOpenModal = () => setOpen(true)
  const onCloseModal = () => setOpen(false)
  const [previewName, setPreview] = useState('')
  const [previewError, setFileError] = useState('')
  const handelUpload = (e) => {
    e.preventDefault()
    const error = validation(state)
    setError(error)
    if (!Object.keys(error).length) {

      var form_data = new FormData()
      for (var key in state) {
        form_data.append(key, state[key])
      }
      store.dispatch(
        addUploadPrescription({ data: form_data, type: 'imaging' }),
      )
      setState({
        name: '',
        age: '',
        address: '',
        testname: '',
        mobile: '',
        gender: '',
        parent_name: '',
        url: '/imaging',
        image: '',
      })
      setSucc(true)
    }
  }
  function getBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result)
      reader.onerror = (error) => reject(error)
    })
  }

  const bg = {
    modal:{
    with:"100%"
  }
  };
 
  const handelfile = (e) => {
    setState({
      ...state,
      image: e.target?.files[0],
    })
    const filePath = e.target.value
    var allowedExtensions = /(\.png|\.pdf|\.jpg|\.jpeg)$/i
    if (e.target?.files[0]?.size > 5000000) {
      setFileError('File size should be less then 5 MB')
    } else if (allowedExtensions.exec(filePath)) {
      var myTruncatedString =
        e.target?.files[0]?.name.substring(0, 10) +
        '.' +
        e.target?.files[0]?.type

      setPreview(myTruncatedString)
      setFileError('')
      var file = e.target?.files[0]
      getBase64(file).then((data) => {
        // setFilename(data)

      })
    } else {
      setFilename('')

      setFileError('invalid file type')
    }
  }
  const onChange = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    })
  }
  return (
    <AppLayout>
      <div
        className={styles.img1}
        style={{
          backgroundImage: `url(https://www.pexels.com/photo/concrete-road-between-trees-1563356/)`,
          width: '100%',
          height: '100%',
          backgroundColor: '#ded4d4',
          padding: '1rem 0',
        }}
      >
        <div className={styles.Upload}>
          <div className={styles.logoDiv}>
            <div className="com__Logo">
              <img
                style={{ marginBottom: '15px', marginLeft: '-15px' }}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e297bdda-8a10-4cf2-b567-c0d2d911e32c.webp"
              ></img>
              <span className={styles.text_pink}>
                Healthy India Ki Trusted Lab
              </span>
            </div>
          </div>
          <div className={styles.first_text}>
            <span>
              A speciality division of steadfast radiology services,
              well-equipped with over 100+ physicians and medical experts in
              state-of-the-art laboratories. Our graduates of accredited
              radiology residencies are committed to providing quality image
              interpretations in which procedures are performed following NABL,
              ISO and ICMR guidelines.
            </span>
          </div>
          <div className={styles.first_text}>
            <p>
              {' '}
              <span className={styles.subKeyHead}>Popular tests:</span> PET
              Scan, CT Scan, Mammography, MRI Scan, ECHO, X-Ray, TMT, Ultrasound
            </p>
          </div>
          <div className={styles.waBtn_container}>
            <a href="https://api.whatsapp.com/send?phone=918988980101">
              <span className={styles.watsap}>
                <RiWhatsappFill className={styles.wtsapIcon} />
              </span>
              <span className={styles.textt}>
                You can also upload your prescription through WhatsApp.
              </span>
            </a>
          </div>

          <form
            className={styles.uploadform__prescription}
            id="myForm"
            onSubmit={handelUpload}
          >
            <div className={styles.formSection_upload}>
              <span>What is your contact information?</span>
              <div className={styles.formparent_upload}>
                <div className={styles.inputFields__input}>
                  <input
                    type="text"
                    name="name"
                    onChange={onChange}
                    placeholder="Enter Full Name"
                  />
                  <FieldError text={error?.name} />
                </div>
                <div className={styles.inputFields__input}>
                  <input
                    type="text"
                    className="typeNumber"
                    name="mobile"
                    onKeyPress={onKeyPress}
                    onChange={onChange}
                    placeholder="Enter Phone Number"
                  />
                  <FieldError text={error?.mobile} />
                </div>
              </div>
            </div>
            {/**Section 2 */}
            <div className={styles.formSection_upload} >
              <span>Add patient & test details</span>
              <div className={styles.inputFields__input}>
                <input
                  type="text"
                  onChange={onChange}
                  name="parent_name"
                  placeholder="Enter Full Name"
                />
                <FieldError text={error?.parent_name} />
              </div>
              <div className={styles.ageInputs}>
                <div className={styles.divideTwo}>
                  <input
                    type="text"
                    className="ageInputDiv  typeNumber"
                    onKeyPress={onKeyPress}
                    placeholder="Age"
                    onChange={onChange}
                    name={'age'}
                  />
                  <FieldError text={error?.age} />
                </div>
                <div className={styles.divideTwo}>
                  <select
                    onChange={onChange}
                    name={'gender'}
                    className={styles.ageInputDiv}
                  >
                    <option value="" disabled selected>
                      Gender
                    </option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                  <FieldError text={error?.gender} />
                </div>
              </div>

              <div className={styles.inputFields__input}>
                <input
                  type="text"
                  name={'testname'}
                  onChange={onChange}
                  placeholder="Enter Test Details like: RTPCR, Vitamin D, CBC, B12.."
                ></input>
                <FieldError text={error?.testname} />
              </div>

              <div className={styles.upload_presDivfile}>
                <span>
                  {previewName == '' ? 'Upload Prescription' : previewName}{' '}
                </span>
                <div className={styles.uploadButton_html}>
                  <label
                    htmlFor="uploadpres"
                    className={styles.uploadButton_htmlUP}
                  >
                    Browse File <FaPlusSquare />
                  </label>

                  <input
                    id="uploadpres"
                    type="file"
                    name="image"
                    // accept='.png,.pdf,.jpg,.jpeg'
                    hidden
                    onChange={handelfile}
                    placeholder="upload prescription"
                  ></input>
                </div>
              </div>
              <p className={styles.formError}>
                {previewError == '' ? null : previewError}
              </p>
              <div></div>
            </div>
            {/**Section 3 */}
            <div className={styles.formSection_upload}>
              <span> Address for collection?</span>
              <div
                className={styles.inputFields__input}
                style={{
                  width: '98%',
                  border: ' 1px solid #E3E3E3',
                  background: 'white',
                }}
              >
                <input
                  style={{
                    width: '90%',
                    height: '47px',
                    border: 'none',
                    margin: '0',
                    color: 'red',
                  }}
                  className={styles.addDress}
                  onChange={onChange}
                  value={state.address}
                  name="address"
                  placeholder="+ Add Address"
                  onClick={onOpenModal}
                ></input>
                {/* <img src={homePin} alt="pinImg"></img> */}
                <div className={styles.uploadpRes} >
                  {/**showCloseIcon={false} */}
                  <Modal
                    open={open}
                    onClose={onCloseModal}
                    showCloseIcon={false}
                    center
                    styles={bg}
                     classNames={{
                        overlay: 'addressModalOverlay',
                        modal: 'addressModal',
                        // width: '100%',

                    
                     }}
                    //className={styles.address_modal}
                    
                  >
                    <div >
                    <Address

                      closeModel={onCloseModal}
                      setPatientMapAddress={(data) =>
                        setState({ ...state, address: data })
                      }
                    />
                    </div>
                  </Modal>
                </div>
              </div>
            </div>
            {/**SUBMIT bUTTON */}
            <button
              // disabled={disable ? 'disabled' : null}
              className={'submitUpload'}
              type="submit"
              style={{
                backgroundColor: '#e5184e',
                height: '57px',
                border: 'none',
                padding: '0 2rem',
                width: '90%',
                fontWeight: '600',
                display: 'flex',
                fontSize: '2rem',
                color: '#fff',
                justifyContent: 'space-between',
                textAlign: 'center',
                alignItems: 'center',
                margin: 'auto',
              }}
            >
              Book Test <AiOutlineDoubleRight />
            </button>
          </form>
        </div>
      </div>
      <Modal
        open={openSuccModel}
        onClose={() => setSucc(!openSuccModel)}
        center
        style={{with:"100%"}}
      >
        <SuccessModel />
      </Modal>
    </AppLayout>
  )
}
export default Uploadprescription
