import React, { useEffect, useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { AiOutlineDownload } from "react-icons/ai";
import { getPrescriptionData } from "../../src/slice/BookingSlice";
import { useSelector, useDispatch } from "react-redux";
import Link from "next/link";
import moment from "moment";
import * as styles from "./Prescription.module.css";
import { Modal } from "react-responsive-modal";
function Prescription() {
  const [PdftoView, setPdftoView] = useState("");
  const [updateDate, setUpdateDate] = useState("");
  const [open, setOpen] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const dispatch = useDispatch();
  const { prescrptionData, pending } = useSelector(
    (state) => state.BookingSlice
  );

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const data = {
      token: user.token
    }
    dispatch(getPrescriptionData(data));
  }, []);


  return (
    <div className={styles.prescription}>
      <div className={styles.main_div}>
        <>
          {prescrptionData &&
            prescrptionData?.results && prescrptionData?.results.length > 0 ? (
            prescrptionData?.results.map((item) => {
              const totalCount = prescrptionData?.results.filter((data) => data?.image && data?.image != "")
              if (item?.image && item?.image != "") {
                return (
                  <>
                    {totalCount?.length !== 0 ? (
                      <div className="my-1">
                        <div className="box normal_text w-100">
                          <div className="   d_flex d_JSB d_AIC">
                            <p className="font_bold text_dark">{item.name}</p>
                            <p className="font_bold text_dark">PDF</p>
                            <div className="d_flex d_AIC ">
                              <div className="cur_pointer  d_AIC mx-1 text_secondary miniBox">
                                <FaRegEye
                                  onClick={() => {
                                    setPdftoView(item?.image);
                                    setUpdateDate(item?.updated_at);
                                    setTimeout(() => {
                                      onOpenModal();
                                    }, 200);
                                  }}
                                />
                              </div>
                              <div className="miniBox cur_pointer d_AIC text_secondary">
                                <a
                                  href={item?.image}
                                  rel="noreferrer"
                                  target="_blank"
                                  download
                                >
                                  <AiOutlineDownload />
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="normal_text">
                          Last Updated on :{" "}
                          {moment(item?.updated_at).format("DD/MM/YYYY")}
                        </p>
                      </div>
                    ) : "No prescription plese update"}

                  </>
                );
              }
            })
          ) : (<h1>No Prescription Added</h1>)
          }
        </>
      </div>
      <div className="d_flex d_AIC d_JCC w_100 my-1">
        <Link href="/uploadprescription">
          <button className="btn bg_neon text_white">
            Upload Prescription
          </button>
        </Link>
      </div>
      <div className="prescriptionModel">
        <Modal
          open={open}
          onClose={onCloseModal}
          center
          classNames={{
            modal: "footerPopModal",

          }}
        >
          <div className="modalContent">
            <iframe src={PdftoView} className="prescripIframe"></iframe>
            <div className="popupFooter">
              <div className="leftSideF">
                <span>
                  Format :{" "}
                  {PdftoView &&
                    PdftoView.split(".")[PdftoView.split(".").length - 1]}
                </span>
                {/* <span>Size : 500KB</span> need to make it dynamic */}
              </div>
              <div className="rightSideF">
                {/* <button>Download</button> */}
                <span>Date : {moment(updateDate).format("DD/MM/YYYY")}</span>
              </div>
            </div>
          </div>
        </Modal>
      </div>

    </div>
  );
}

export default Prescription;
