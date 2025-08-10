import React from "react";
import { useRouter } from "next/router";
import { NoDataAvailable } from "./SelectedMember";

import styles from "./familyMember.module.css";
import UploadedPrescription from "../Prescription/uploaded-prescriptions/uploadedPrescriptions";

type PrescriptionResult = {
  address: any;
  age: any;
  agent: any;
  base64file: any;
  booking: any;
  booking_status: any;
  created_at: string;
  disposition: string;
  error_msg: any;
  family_member: number;
  flag: string;
  gender: any;
  gudmed_status: string;
  id: number;
  image: string;
  lead_id: number;
  mobile: string;
  name: string;
  parent_name: any;
  prescription_images: (null | undefined | any)[];
  prescription_medicine: any[];
  prescription_test: any[];
  status: string;
  testname: any;
  updated_at: string;
  user: string;
  uuid: string;
};

export type Prescription = {
  count: number;
  links: { next: string; previous: string };
  page_size: number;
  results: PrescriptionResult[];
};

interface IProps {
  uploadedPrescriptions: Prescription;
  activeMemberId: string | number;
}

const FamilyPrescription: React.FC<IProps> = ({
  uploadedPrescriptions,
  activeMemberId,
}) => {
  const router = useRouter();

  return (
    <div className={styles["selectedMember__details--prescription"]}>
      {uploadedPrescriptions &&
        uploadedPrescriptions?.results &&
        uploadedPrescriptions?.results?.length === 0 && (
          <>
            <NoDataAvailable text="You don&#39;t have any Prescription" />
            <div
              className={styles.fmPrescrition__uploadPresBtn}
              onClick={() => router.push("/uploadprescription")}
            >
              Upload Prescription
            </div>
          </>
        )}
      {uploadedPrescriptions &&
        uploadedPrescriptions?.results &&
        uploadedPrescriptions?.results?.length > 0 && (
          <div className={styles["selectedMember__prescription--container"]}>
            <UploadedPrescription
              activeMemberId={activeMemberId}
              uploadedPrescriptionsDetails={uploadedPrescriptions?.results}
              page="selectedMember"
            />
          </div>
        )}
    </div>
  );
};

export default FamilyPrescription;
