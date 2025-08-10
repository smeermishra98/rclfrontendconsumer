import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import MobileTitleBarV2 from "../MobileTitleBarV2";
import { CircularProgress } from "@mui/material";

import styles from "./style.module.scss";
import CustomSelectV5 from "../CustomSelectV5/CustomSelectV5";
import Modal from "../Modal/Modal";
import GreenVerified from "../GreenVerified";
import { capitalizeString, getRelation } from "../../shared/utils";
import Prefix from "../../config/ApiPrefix";
import Axios from "../../config/Axios";
import { getMembers } from "../../src/slice/userSlice";
import { useDeviceType } from "../../customHooks";
import CloseIcon from "@mui/icons-material/Close";
import AlertSnackbar from "../CartV2/AlertSnackbar/AlertSnackbar";

interface IProps {
  member: any;
  setOpenDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  token: string;
  bookingId: string | number;
}

interface InputProps {
  id: string;
  labelText: string;
  type: string;
  placeholder: string;
  required: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

interface LabelProps {
  id: string;
  text: string;
}

const Label: React.FC<LabelProps> = ({ id, text }) => {
  return (
    <label className={styles.edit__input__label} htmlFor={id}>
      {text}
    </label>
  );
};

const EditInput: React.FC<InputProps> = ({
  id,
  labelText,
  type,
  placeholder,
  required,
  value,
  onChange,
}) => {
  return (
    <div className={styles.edit__input}>
      <Label id={id} text={labelText} />
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

const EditPatient: React.FC<IProps> = ({ member, setOpenDrawer, token, bookingId }) => {
  const [updateResLoading, setUpdateResLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [successMsg, setSuccessMsg] = useState<string>("");

  const dispatch = useDispatch<any>();

  const [inputValues, setInputValues] = useState<{
    name: string;
    gender: "Male" | "Female";
    age: string;
    relation: string;
  }>({
    name: "",
    gender: "Male",
    age: "",
    relation: "",
  });
  const [consentModal, setConsentModal] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState<boolean>(false);

  const getGenderSelectOptions = () => {
    let options = [
      { value: "Male", text: "Male" },
      { value: "Female", text: "Female" },
    ];
    if (/^Others|Other$/i.test(inputValues.gender))
      options.push({ value: "Others", text: "Others" });
    return options;
  };

  const onChageHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValues((prev) => {
      return { ...prev, [e.target.id]: e.target.value };
    });
  };

  useEffect(() => {
    if (member) {
      setInputValues({
        name: member?.display_name ?? member?.first_name ?? member?.name,
        age: member?.age?.toString(),
        gender: member?.customer_gender,
        relation: getRelation(member?.booking_for),
      });
    }
  }, [member]);

  const updateMemberHandler = async () => {
    const body = {
      id: member?.id,
      first_name: capitalizeString(inputValues.name),
      customer_gender: inputValues.gender,
      customer_age: parseInt(inputValues.age),
      relation: inputValues.relation,
      booking_id: bookingId,
      designation:
        inputValues.gender.toLowerCase() === "male"
          ? "Mr"
          : inputValues.gender.toLowerCase() === "female"
          ? "Ms"
          : "Other",
    };

    const config = {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Token ${token}`,
      },
      data: { ...body },
    };

    try {
      setUpdateResLoading(true);
      const response = await Axios.request(
        // @ts-ignore
        `${Prefix.api}/booking/customer-report-ticket/`,
        // @ts-ignore
        config
      );
      setSuccessMsg(response?.data?.messages);
      setConsentModal(false);
      setUpdateResLoading(false);
      setSuccessModal(true);
    } catch (err: any) {
      console.warn(err);
      setErrorMsg(err?.message);
    } finally {
      setUpdateResLoading(false);
    }
  };

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (successModal) {
      timeout = setTimeout(() => {
        dispatch(getMembers());
      }, 2000);
    }

    return () => clearTimeout(timeout);
  }, [successModal]);

  const isMobile = useDeviceType() === "mobile";

  return (
    <>
      {isMobile ? (
        <MobileTitleBarV2
          title="Correct the patient details"
          onBack={() => setOpenDrawer(false)}
        />
      ) : (
        <div className={styles.edit__head}>
          <p>Correct the patient details</p>
          <CloseIcon
            fontSize="large"
            style={{ cursor: "pointer" }}
            onClick={() => setOpenDrawer(false)}
          />
        </div>
      )}
      <div className={styles.edit}>
        <div className={styles.edit__text}>
          <p>
            <span>Important:</span> We will update this test report with the new
            details.
          </p>
          <p>
            This can be done only once and will be a permanent change on the
            report!
          </p>
        </div>

        <div className={styles.edit__info}>
          <EditInput
            id="name"
            placeholder="Enter full name"
            labelText="Full Name"
            type="text"
            value={inputValues.name}
            onChange={onChageHandler}
            required
          />
          <div className={styles.edit__info__genderAge}>
            <div className={styles.edit__info__gender}>
              <Label id="gender" text="Gender" />
              <CustomSelectV5
                idSuffix="gender"
                direction={"down"}
                options={getGenderSelectOptions()}
                borderRadius={"15px"}
                selectedValue={inputValues.gender}
                setSelectedValue={(value: any) =>
                  setInputValues({ ...inputValues, gender: value })
                }
              />
            </div>

            <EditInput
              id="age"
              placeholder="Enter age"
              labelText="Age"
              type="number"
              value={inputValues.age}
              onChange={onChageHandler}
              required
            />
          </div>
          <div>
            <Label id="relation" text="How are you related" />
            <CustomSelectV5
              idSuffix={"relation"}
              direction={"down"}
              options={[
                { value: "self", text: "Self" },
                { value: "spouse", text: "Spouse" },
                { value: "mother", text: "Mother" },
                { value: "father", text: "Father" },
                {
                  value: "daughter",
                  text: "Daughter",
                },
                { value: "son", text: "Son" },
                { value: "grandparents", text: "GrandParents" },
                { value: "siblings", text: "Siblings" },
                { value: "in-laws", text: "In-laws" },
                { value: "other", text: "Other" },
              ]}
              borderRadius={"15px"}
              selectedValue={inputValues.relation.toLowerCase()}
              setSelectedValue={(value: any) =>
                setInputValues({ ...inputValues, relation: value })
              }
            />
          </div>
          <div className={styles.edit__info__buttons}>
            <button type="button" onClick={() => setOpenDrawer(false)}>
              Cancel
            </button>
            <button type="button" onClick={() => setConsentModal(true)}>
              Update
            </button>
          </div>
        </div>
      </div>
      {/* Consent Modal */}
      <Modal
        open={consentModal}
        setOpen={setConsentModal}
        preventBackdropClick={updateResLoading}
      >
        <div className={styles.consent__modal}>
          <p>Do you provide consent to update your report details?</p>
          <div className={styles.consent__modal__buttons}>
            <button
              type="button"
              disabled={updateResLoading}
              onClick={updateMemberHandler}
            >
              {updateResLoading ? (
                <CircularProgress size={"16px"} color="inherit" />
              ) : (
                "Yes"
              )}
            </button>
            <button
              disabled={updateResLoading}
              type="button"
              onClick={() => setConsentModal(false)}
            >
              No
            </button>
          </div>
        </div>
      </Modal>
      {/* Edit successfull Modal */}
      <Modal open={successModal} setOpen={setSuccessModal}>
        <GreenVerified
          title="Request Initiated"
          subText={successMsg || "You can download your health report with the edited details within 2 days"}
          css={{
            paddingRight: "25px",
            paddingLeft: "25px",
            borderColor: "transparent",
          }}
          iconCss={!isMobile ? { width: '70px', height: '70px' } : {}}
        />
      </Modal>
      {/* @ts-ignore */}
      <AlertSnackbar message={errorMsg} setMessage={setErrorMsg} autoHideTime={3000} elemId={"err-msg"} />
    </>
  );
};

export default EditPatient;
