import moment from "moment";
import Head from "next/head";
import React, { useEffect, useState } from "react";
import { Modal } from "react-responsive-modal";
import { validation } from "../../common/utils";
import { FieldError } from "../../components/FieldError";
import AppLayout from "../../layout/appLayout";
import {
    careerFormSubmit,
    getJobList,
    getjobprofile
} from "../../src/slice/careerSlice";
import { store } from "../../src/store";
import * as styles from "./career.module.css";
import CareerIcon1 from "./careerimg/careerIcon1.svg";
import CareerIcon2 from "./careerimg/careerIcon2.svg";
export const Onecomponent = ({ title, content, para }) => {
  return (
    <div className={styles.buildTogether}>
      <div className={styles.buildTogether_content}>
        <h2>{title}</h2>
        <p>{content}</p>
        <p>{para}</p>
      </div>
    </div>
  );
};
const Career = (props) => {
  const [open, setOpen] = useState(false);
  const [viewMore, setViewMore] = useState([]);
  const [careerData, setCareerData] = useState(null);
  const [jobs, setJobs] = useState(null);
  const [state, setState] = useState({
    name: "",
    job_profile: "",
    email: "",
    experience: "",
    current_organization: "",
    current_designation: "",
    notice_periods: "",
    address: "",
    cv: "",
  });
  const [error, setError] = useState();
  const [fileName, setFileName] = useState("");
  useEffect(() => {
    setCareerData(props?.data?.getJobList);
    setJobs(props?.data?.jobs);
  }, [props?.data]);
  const onOpenModal = () => setOpen(!open);
  const handleViewMore = (i) => {
    setViewMore([...viewMore, i]);
  };
  const handleViewLess = (i) => {
    setViewMore(
      viewMore.filter((x) => {
        i != x;
      })
    );
  };
  const onChange = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    });
  };
  function getBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }
  const handelFilechange = (e) => {
    setFileName(e.target.files[0].name);
    const filePath = e.target.value;
    var allowedExtensions = /(\.doc|\.pdf|\.docx)$/i;
    if (allowedExtensions.exec(filePath)) {
      setFileName(e.target.files[0].name);
      setError({
        ...error,
        cv: "",
      });
      var file = e.target.files[0];
      getBase64(file).then((data) => {
        setState({
          ...state,
          cv: data,
        });
      });
    } else {
      setFileName("");
      setError({
        ...error,
        cv: "invalid file type",
      });
    }
    e.target.value = "";
  };
  const onSubmit = (e) => {
    e.preventDefault();
    let stateC = { ...state };
    delete stateC.address;
    const error = validation(stateC);
    setError(error);
    if (!Object.keys(error)?.length) {
      store.dispatch(careerFormSubmit(state));
      onOpenModal();
    }
  };
  return (
    <AppLayout>
      <Head>
        <title>
          Career – Life and Opportunities @ Redcliffe Labs, Check Job Openings{" "}
        </title>
        <meta
          name="description"
          content="Redcliffe Labs is a great place to work. Life at Redcliffe Labs is really interesting and full of learning and exploring new things. Click & check Opportunities, talent acquisition, and job openings at Redcliffe Labs. "
        />
      </Head>
      <div className={styles.career}>
        <div className={styles.career_banner}>
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/9febfcdf-9f3a-4d1e-9925-d226a5bcc854.png"
            className={styles.desktopBanner}
          />
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/4b287af4-93fe-4998-bd24-21efa787df8c.png"
            className={styles.mobileBanner}
          />
        </div>

        <Onecomponent
          title="Build together, grow together"
          content={
            "Started as a flourishing start-up, Redcliffe Labs has become a team of 1000+ talented professionals with a mission to present a market space that enables you to help people get the right advice for their health. At Redcliffe Labs, we work hard to get candidates interested in our domains and work culture. We galvanize the employees to become a part of our brand to grow with us. We hire on purpose. What’s yours?"
          }
        />

        <div className={styles.lifeRedclifee}>
          <div
            className={`${styles.lifeRedclifee__leftSide} ${styles.careersRedLifeDescHead}`}
          >
            <h2>Life @ Redcliffe</h2>
            <div
              className={`${styles.lifeRedclifee__leftSide__content} ${styles.careersRedLifeDesc}`}
            >
              <p className={styles.paraWidth}>
                Every employee is a valuable part of the Redcliffe family, and
                we celebrate the success of every employee and management staff
                with the same level of gusto. The company is home to more than
                1000+ loyal and passionate team members, and the employees are
                endlessly working towards a common goal. The accomplishment of
                one project is the victory of a communal team that makes the
                brand prominent around the globe.
              </p>
              <p className={styles.paraWidth}>
                At Redcliffe Labs, every team member has one thing in common:
                their dedication to work and offering unrivaled solutions in the
                field of healthcare. We’re thrilled to announce exemplary job
                openings at Redcliffe Labs to bring more industry-driven work to
                leading brands. The entire team of Redcliffe Labs together is
                accountable for the success of the company. We are known for our
                dedication to work to stay one step ahead of the curve.
              </p>
            </div>
          </div>

          <div
            className={`${styles.lifeRedclifee__rightSide} ${styles.careerImagesLifered}`}
          >
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/07ff4a2d-01ed-47a1-a602-e56148bd6754.png"
              className={styles.rightMain}
              alt="right-side-img"
            />
            <img
              src="https://redcliffelabs.com/static/media/minilogo.c466ebfe.jpg"
              alt=""
              className={`${styles.rightMinImg} ${styles.careerImagesLifered2}`}
            />
          </div>
        </div>
        <Onecomponent
          title="Opportunities @ Redcliffe"
          content={
            "The journey to becoming the best is not a cakewalk, but the company sets weekly goals that the team celebrates achieving. Every day the management at Redcliffe Labs comes up with unique ways to make their employees’ days more joyful and productive. When it comes to growth, Redcliffe Labs offers limitless opportunities to its employees. Whether it is about enhancing skills or getting rewarded for good work, its goal is to grow together."
          }
        />

        <div className={styles.currentOpeningsHeading}>
          <h2> Current Job Openings</h2>
        </div>
        {careerData?.results?.map((val, index) => (
          <div
            className={styles.currentOpeningsMainDiv}
            key={index}
            value={val.id}
          >
            <div className={styles.currentOpeningsDiv}>
              {val?.job_description != "" ? (
                <div
                  className={
                    viewMore.includes(index)
                      ? styles.currentOpeningsDivMore
                      : styles.currentOpeningsDivLess
                  }
                >
                  <div className={styles.jobDiv}>
                    <div className={styles.jobLeftDiv}>
                      <h2>{val.headline}</h2>
                      <div className={styles.jobDetailsDiv}>
                        <div className={styles.jobDetails}>
                          <CareerIcon1 className={styles.careerIcons} />{" "}
                          {val.work_from_home ? (
                            <p>Work From Home</p>
                          ) : (
                            <p>Sector 63, Electronic City, Noida</p>
                          )}
                        </div>
                        <div className={styles.jobDetails}>
                          <CareerIcon2 className={styles.careerIcons} />
                          <p>
                            {val.min_work_exp} - {val.max_work_exp} Years
                            Experience{" "}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.jobRightDiv}>
                      <button onClick={onOpenModal}>Apply For This Job</button>
                    </div>
                  </div>
                  <div className={styles.jobDetails2Div}>
                    <div className={styles.Details2box}>
                      <p className={styles.jobPara1}>Posted on: </p>
                      <p className={styles.jobPara2}>
                        {moment(val.created_at).format("Do MMM  YYYY")}
                      </p>
                    </div>
                    <div className={styles.Details2box}>
                      <p className={styles.jobPara1}>Vacancies: </p>
                      <p className={styles.jobPara2}>{val.no_of_vacancy}</p>
                    </div>
                    <div className={styles.Details2box}>
                      <p className={styles.jobPara1}>Employment Type: </p>
                      <p className={styles.jobPara2}> {val.employment_type}</p>
                    </div>
                  </div>
                  <div className={styles.jobDescDiv}>
                    {val.job_description !== null &&
                    val.job_description !== "" ? (
                      <h2>Job Description:</h2>
                    ) : null}
                    {val.job_description.split("\n").map((x, i) => {
                      return <p key={i}>{x}</p>;
                    })}
                  </div>
                  <div className={styles.jobDescDiv}>
                    {val.job_responsibility !== null &&
                    val.job_responsibility !== "" ? (
                      <h2>Job Responsiblities:</h2>
                    ) : null}
                    {val.job_responsibility?.split("\n").map((x, i) => {
                      return <p key={i}>{x}</p>;
                    })}
                  </div>
                  <div className={styles.jobDescDiv}>
                    {val.job_skills !== null && val.job_skills !== "" ? (
                      <>
                        <h2>Skills Required:</h2>
                        <div className={styles.carreersJobSkills}>
                          {val.job_skills?.split(",").map((x, i) => {
                            return (
                              <span className={styles.carreerSkillsBox} key={i}>
                                {x}
                              </span>
                            );
                          })}
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>
              ) : null}
              {viewMore.includes(index) ? (
                <button
                  onClick={() => {
                    handleViewLess(index);
                  }}
                  className={`${styles.careerViewMoreLessBtn} ${styles.viewMoreLessTiggleCareer}`}
                >
                  View More
                </button>
              ) : (
                <button
                  onClick={() => {
                    handleViewMore(index);
                  }}
                  className={`${styles.careerViewMoreLessBtn} ${styles.viewMoreLessTiggleCareer}`}
                >
                  View Less
                </button>
              )}
            </div>
          </div>
        ))}
        <div className={styles.jobRightDiv}>
          {/* <button onClick={onOpenModal}>
                          Apply For This Job
                        </button> */}
          <Modal
            classNames={{
              overlay: "careerPageModalOverlay",
              modal: "careerPageModal",
            }}
            // styles={{ marginTop: "500px"}}
            open={open}
            onClose={onOpenModal}
            center
          >
            <div className={styles.workWithUs}>
              <h2>Work with us</h2>
              <p>
                Fill in your details and know about the current job openings.
              </p>
            </div>
            <div className={styles.formDiv}>
              <form onSubmit={onSubmit}>
                <div className={styles.forPartition}>
                  <div className={styles.formDiv__left}>
                    <div className={styles.inputField}>
                      <div className={styles.errorDIV}>
                        <label>Your Full Name*</label>{" "}
                        <FieldError text={error?.name} />
                      </div>
                      <input
                        type="text"
                        onChange={onChange}
                        name="name"
                        placeholder="Enter Your Full Name"
                      />
                    </div>
                    <div className={styles.inputField}>
                      <div className={styles.errorDIV}>
                        <label>Your Email Address*</label>
                        <FieldError text={error?.email} />
                      </div>
                      <input
                        type="email"
                        name="email"
                        className={state.email !== "" ? "errorOccur" : null}
                        onChange={onChange}
                        placeholder="Enter Your Email Address"
                      />
                    </div>

                    <div className={styles.inputField}>
                      <div className={styles.errorDIV}>
                        <label>Select Job Profile*</label>
                        <FieldError text={error?.job_profile} />
                      </div>
                      <select name="job_profile" onChange={onChange}>
                        <option value="" disabled selected>
                          Select Job Profile
                        </option>
                        {jobs?.results?.map((val, index) => (
                          <option key={index} value={val.id}>
                            {val.area}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className={styles.inputField}>
                      <div className={styles.errorDIV}>
                        <label>Total Experience (in Years)*</label>
                        <FieldError text={error?.experience} />
                      </div>
                      <input
                        type="text"
                        name={"experience"}
                        onChange={onChange}
                        placeholder="Enter Your Total Experience (in Years)"
                      />
                    </div>
                    <div className={styles.inputField}>
                      <div className={styles.errorDIV}>
                        <label>Current Organization*</label>
                        <FieldError text={error?.current_organization} />
                      </div>
                      <input
                        type="text"
                        name={"current_organization"}
                        onChange={onChange}
                        placeholder="Enter Your Current Organization"
                      />
                    </div>
                  </div>
                  <div className={styles.formDiv__right}>
                    <div className={styles.inputField}>
                      <div className={styles.errorDIV}>
                        <label>Current Designation*</label>
                        <FieldError text={error?.current_designation} />
                      </div>
                      <input
                        type="text"
                        name={"current_designation"}
                        onChange={onChange}
                        placeholder="Enter Your Current Designation"
                      />
                    </div>
                    <div className={styles.inputField}>
                      <div className={styles.errorDIV}>
                        <label>Notice Period (in Months)*</label>
                        <FieldError text={error?.notice_periods} />
                      </div>
                      <input
                        type="text"
                        name={"notice_periods"}
                        onChange={onChange}
                        placeholder="Enter Notice Period"
                      />
                    </div>
                    <div className={styles.inputField}>
                      <label>Address</label>

                      <textarea
                        rows="3"
                        onChange={onChange}
                        name="address"
                        cols="50"
                        placeholder="Enter Your Address"
                      ></textarea>
                    </div>
                    <div className={styles.inputField}>
                      <label>Upload CV (Doc, Docx and PDF format only)</label>

                      <div className={styles.uploadDiv}>
                        <label
                          htmlFor="uploadLabel"
                          className={styles.uploadLabel}
                        >
                          Choose File
                        </label>
                        <input
                          id="uploadLabel"
                          className={styles.uploadFile}
                          // ref={formRef}
                          accept=".doc,.pdf,.docx"
                          onChange={handelFilechange}
                          hidden
                          type="file"
                        />
                        <span id="file-chosen">
                          {fileName ? (
                            <span>{fileName}</span>
                          ) : (
                            "No file chosen"
                          )}
                        </span>
                      </div>
                      <FieldError text={error?.cv} />
                    </div>
                  </div>
                </div>
                {/* <div className={styles.successDiv}>
                <p className={styles.success}>
                  {successMsg
                    ? 'Your form has been submitted successfully'
                    : null}
                </p>
              </div> */}
                <div className={styles.subMitDiv}>
                  <button
                    type="submit"
                    // disabled={disable ? 'disabled' : ''}
                    className={styles.submitButton}
                  >
                    SUBMIT
                  </button>
                </div>
              </form>
            </div>
          </Modal>
        </div>
      </div>
    </AppLayout>
  );
};
export async function getServerSideProps() {
  await store.dispatch(getJobList());
  await store.dispatch(getjobprofile());
  return {
    props: {
      data: store.getState()?.careerSlice,
    },
  };
}
export default Career;
