import { useEffect, useState } from "react";
import {
  Grid,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import style from "./asset-acknowledgement.module.css";
import Image from "next/image";
import moment from "moment";
import logo from "../../assets/images/redcliffe-logo-blue.webp";

const AssetAcknowledgement = () => {
  const [assetIssueData, setAssetIssueData] = useState([]);
  let assetIssueParam;
  const [optRes, setOtpRes] = useState({});
  const [status, setStatus] = useState("Received Asset in Good Condition");
  const [remark, setRemark] = useState("");
  const [entOtp, setEntOtp] = useState("");
  const [submitRes, setSubmitRes] = useState({});

  if (typeof window === "object") {
    assetIssueParam = window && window.location.pathname.split("/");
  }

  useEffect(() => {
    assetIssueApi();
  }, []);

  async function assetIssueApi() {
    const url =
      process.env.API_URL +
      "/api/v1/inventory/assetIssue/" +
      assetIssueParam[2];

    const headers = {
      "Content-Type": "application/json",
    };

    let response,
      responseData = null,
      networkFailed = null;

    try {
      response = await fetch(url, {
        method: "GET",
        headers,
      });

      if (response.status >= 200 && response.status <= 299) {
        responseData = await response.json();
      } else {
        networkFailed = "Something went wrong!";
      }
    } catch (err) {
      networkFailed = err.message;
    }

    let storeData = [];
    if (responseData && responseData?.length > 0) {
      responseData?.map((list) => {
        storeData.push({
          ...list,
        });
      });
    }
    setAssetIssueData(storeData);
  }

  async function assetKnwoledgeOtp(assetOtpPayload) {
    const requestOptions = {
      method: "POST",
      body: assetOtpPayload,
    };
    const response = await fetch(
      `${process.env.API_URL}/api/v1/inventory/asset-knowledge-otp/`,
      requestOptions
    );
    const data = await response.json();
    setOtpRes(data);
  }

  const handleGetOtp = () => {
    const formData = new FormData();
    formData.append("asset_id", assetIssueData[0]?.id);
    formData.append("key", "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9");
    assetKnwoledgeOtp(formData);
  };

  async function assetKnowledgeSubmit(assetOtpPayload) {
    const requestOptions = {
      method: "POST",
      body: assetOtpPayload,
    };
    const response = await fetch(
      `${process.env.API_URL}/api/v1/inventory/asset-knowledge-submit/`,
      requestOptions
    );
    const data = await response.json();
    setSubmitRes(data);
  }

  const submitForm = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("asset_id", assetIssueData[0]?.id);
    formData.append("key", "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9");
    formData.append("otp", entOtp);
    formData.append("remark", remark);
    formData.append("status", status);
    assetKnowledgeSubmit(formData);
  };

  return (
    <div style={{ margin: "50px 250px" }}>
      {/* Div to print page */}
      <div style={{ padding: "10px" }}>
        <div style={{ border: "2px solid #000" }}>
          {/* 1st Section */}
          <Grid
            container
            className={style.centerIt}
            style={{ padding: "5px 5px 0px 5px" }}
          >
            <Grid item xs={3} className={style.centerIt}>
              <Image src={logo} width={100} height={40} alt="redcliffe-logo" />
            </Grid>
            <Grid item xs={6}>
              <h5 style={{ textAlign: "center", fontSize: 20 }}>
                {"Redcliffe Lifetech PVT. LTD.".toUpperCase()}
              </h5>
            </Grid>
            <Grid item xs={3} />
          </Grid>
          {/* 2nd Section */}
          <Grid
            container
            className={style.centerIt}
            style={{ padding: "0 5px" }}
          >
            <Grid item xs={3} />
            <Grid item xs={6}>
              <h6
                style={{
                  textDecoration: "underline",
                  fontSize: 20,
                  textAlign: "center",
                }}
              >
                Asset Acknowledgement
              </h6>
            </Grid>
            <Grid item xs={3}>
              <div style={{ marginTop: 10 }}>
                <b>RCL ID:-</b> {assetIssueData[0]?.employee?.emp_code}
              </div>
            </Grid>
          </Grid>
          {/* 3rd Section */}
          <Grid
            container
            style={{ padding: "0 5px" }}
            className={style.centerIt}
          >
            <p style={{ padding: "10px 0" }}>
              Following Company assets have been handed over to me for
              performing & delivering on my Company duties & responsibilities. I
              confirm that I shall never use these assets for my personal
              purposes & upheld all Company policies.
            </p>
          </Grid>
          {/* 4th Section */}
          <Grid container>
            <TableContainer style={{ minHeight: 400 }}>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell
                      align="center"
                      style={{ backgroundColor: "#b3b3b3", fontSize: 10 }}
                    >
                      Asset Type
                    </TableCell>
                    <TableCell
                      align="center"
                      style={{ backgroundColor: "#b3b3b3", fontSize: 10 }}
                    >
                      Brand of the Asset / Serial or Id Number of the Asset
                      Received
                    </TableCell>
                    <TableCell
                      align="center"
                      style={{ backgroundColor: "#b3b3b3", fontSize: 10 }}
                    >
                      Issued Date (dd/mm/yyyy)
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {assetIssueData[0]?.asset?.length > 0 &&
                    assetIssueData[0]?.asset?.map((list) => (
                      <TableRow key={1}>
                        <TableCell
                          align="center"
                          className={style.tableBodyCell}
                        >
                          {list?.asset_type ?? "-"}
                        </TableCell>
                        <TableCell
                          align="center"
                          className={style.tableBodyCell}
                        >
                          {list?.asset_sl_no +
                            " " +
                            list?.name +
                            " " +
                            list.asset_configuration}
                        </TableCell>
                        <TableCell
                          align="center"
                          className={style.tableBodyCell}
                        >
                          {moment(list?.issue_date).format("DD-MM-YYYY")}
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
          <Grid container style={{ borderBottom: "1.5px solid #000" }}>
            <p style={{ padding: "0 5px" }}>
              <span style={{ fontWeight: "bold" }}>Description : </span>
              <span>{assetIssueData[0]?.issue_descpription}</span>
            </p>
          </Grid>
          {/* 5th Section */}
          <Grid container className={style.centerIt}>
            <p style={{ padding: "0 5px" }}>
              I hereby confirm, agree and accept all the Company Policies
              related to the assets handed over to me. If I am found defying any
              of the related policies (which shall change from time to time)
              then I would be the solely responsible and the Company is in
              complete rights to take any appropriate action whether it’s legal
              or in terms of monetary penalty.
            </p>
          </Grid>
          {/* 6th Section */}
          <Grid
            container
            className={style.centerIt}
            style={{ padding: "0 5px 5px 5px", marginTop: 5 }}
          >
            <Grid item xs={3}>
              <h4>Full Name:</h4>
            </Grid>
            <Grid item xs={3}>
              {assetIssueData[0]?.employee?.name}
            </Grid>

            <Grid item xs={3}>
              <h4>Date of Birth:</h4>
            </Grid>
            <Grid item xs={3}/>
          </Grid>
          <Grid
            container
            className={style.centerIt}
            style={{ padding: "5px 5px" }}
          >
            <Grid item xs={3}>
              <h4>Mobile Number:</h4>
            </Grid>
            <Grid item xs={3}>
              {assetIssueData[0]?.employee?.mobile_number ?? ""}
            </Grid>

            <Grid item xs={3}>
              <h4>Mail Id:</h4>
            </Grid>
            <Grid item xs={3}>
              {assetIssueData[0]?.employee?.email_id ?? ""}
            </Grid>
          </Grid>
          <Grid
            container
            className={style.centerIt}
            style={{ padding: "5px 5px" }}
          >
            <Grid item xs={3}>
              <h3>Date of sign:</h3>
            </Grid>
            <Grid item xs={3} />

            <Grid item xs={3}>
              <h3>Place of sign:</h3>
            </Grid>
            <Grid item xs={3} />
          </Grid>
          <Grid
            container
            className={style.centerIt}
            style={{ padding: "5px 5px" }}
          >
            <Grid item xs={3}>
              <h3>Issued By:</h3>
            </Grid>
            <Grid item xs={3}>
              {assetIssueData[0]?.issue_by?.fullname}
            </Grid>

            <Grid item xs={3}>
              <h3>Issued by Location:</h3>
            </Grid>
            <Grid item xs={3}>
              {assetIssueData[0]?.location_code}
            </Grid>
          </Grid>
          <Grid
            container
            className={style.centerIt}
            style={{ padding: "5px 5px" }}
          >
            <Grid item xs={3}>
              <h3>Delivery Address:</h3>
            </Grid>
            <Grid item xs={9}>
              {assetIssueData[0]?.employee?.address ??
                "" + " " + assetIssueData[0]?.employee?.city ??
                ""}
            </Grid>
          </Grid>
          {/* 7th Section */}
          <form
            style={{ width: "100%" }}
            autoComplete="off"
            onSubmit={submitForm}
          >
            <Grid
              container
              style={{ padding: "0 20px", margin: "10px 0px" }}
              className={style.centerIt}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "centter",
                  alignItems: "center",
                  width: "45%",
                }}
              >
                <label htmlFor="statusId">Status:</label> &nbsp;&nbsp;
                <select
                  id="statusId"
                  name="statusN"
                  style={{ width: "100%" }}
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  disabled={
                    submitRes?.status === true ||
                    assetIssueData[0]?.is_acknowledge
                  }
                  required
                >
                  {/* <option value="">None</option> */}
                  <option value="Received Asset in Good Situation">
                    Received Asset in Good Situation
                  </option>
                  <option value="Received Asset in Damaged Situation">
                    Received Asset in Damaged Situation
                  </option>
                </select>
              </div>
              <div style={{ width: "10%" }} />
              <div
                style={{
                  display: "flex",
                  justifyContent: "centter",
                  alignItems: "center",
                  width: "45%",
                }}
              >
                <label htmlFor="remarkId">Remark:</label> &nbsp;&nbsp;
                <input
                  type="text"
                  id="remarkId"
                  name="fname"
                  style={{ width: "100%" }}
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  disabled={
                    submitRes?.status === true ||
                    assetIssueData[0]?.is_acknowledge
                  }
                />
              </div>
            </Grid>
            <Grid
              container
              style={{ padding: "0 20px", margin: "10px 0px" }}
              className={style.centerIt}
            >
              <div style={{ width: "45%" }} className={style.centerIt}>
                <div
                  style={{
                    width: "65%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <label htmlFor="mobileNumId">Gmail&nbsp;Id:</label>
                  &nbsp;&nbsp;
                  <input
                    type="text"
                    id="mobileNumId"
                    name="fname"
                    style={{ width: "100%" }}
                    value={assetIssueData[0]?.employee?.email_id}
                    disabled
                  />
                </div>

                <div style={{ width: "5%" }} />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "centter",
                    alignItems: "center",
                    width: "30%",
                  }}
                >
                  <input
                    style={{ padding: "0px 10px", width: "100%" }}
                    disabled={
                      !assetIssueData[0]?.employee?.email_id ||
                      Object.keys(optRes).length !== 0 ||
                      assetIssueData[0]?.is_acknowledge
                    }
                    onClick={handleGetOtp}
                    value="Get OTP"
                    type="button"
                  />
                </div>
              </div>

              <div style={{ width: "10%" }} />

              <div style={{ width: "45%" }} className={style.centerIt}>
                <div
                  style={{
                    width: "65%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <label htmlFor="enterOtpId">Enter&nbsp;OTP:</label>
                  &nbsp;&nbsp;
                  <input
                    type="number"
                    id="enterOtpId"
                    name="fname"
                    style={{ width: "100%" }}
                    value={entOtp}
                    onChange={(e) => setEntOtp(e.target.value)}
                    disabled={
                      submitRes?.status === true ||
                      assetIssueData[0]?.is_acknowledge
                    }
                    required
                  />
                </div>

                <div style={{ width: "5%" }} />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "centter",
                    alignItems: "center",
                    width: "35%",
                  }}
                >
                  <input
                    style={{ padding: "0px 10px", width: "100%" }}
                    disabled={
                      Object.keys(optRes).length === 0 ||
                      submitRes?.status === true
                    }
                    type="submit"
                    value="Submit"
                  />
                </div>
              </div>
            </Grid>
          </form>
          {/* 9th Section */}
          <Grid
            container
            className={style.centerIt}
            style={
              Object.keys(optRes).length > 0
                ? {
                    display: "inline-block",
                    padding: "5px 5px 0 5px",
                    borderTop: "2px solid #000",
                    background: "#252629",
                  }
                : {
                    display: "none",
                    padding: "5px 5px 0 5px",
                    borderTop: "2px solid #000",
                    background: "#252629",
                  }
            }
          >
            <div className={style.centerIt}>
              <b
                style={
                  Object.keys(submitRes).length === 0
                    ? { display: "block", color: "#62ec30" }
                    : { display: "none", color: "#62ec30" }
                }
              >
                The OTP has been sent to your mail!
              </b>
              <b
                style={
                  submitRes?.message
                    ? { color: "#fff", display: "block" }
                    : { color: "#fff", display: "none" }
                }
              >
                {"The OTP is incorrect."}
              </b>
              <b
                style={
                  submitRes?.status === true
                    ? { color: "#62ec30", display: "block" }
                    : { color: "#62ec30", display: "none" }
                }
              >
                {"The asset acknowledgement is captured, Thank You!"}
              </b>
            </div>
          </Grid>
          <Grid
            container
            className={style.centerIt}
            style={{ padding: "5px 5px 0 5px", borderTop: "2px solid #000" }}
          >
            <b>Corporate Office:</b>&nbsp;
            <p>H55, 3rd Floor, Sector 63, Electronic City, Noida - 201301</p>
          </Grid>
          <Grid container className={style.centerIt}>
            <b>Company:</b>&nbsp;
            <p>Redcliffe Lifetech Pvt. Ltd.</p>
            &nbsp;|&nbsp;<b>Email:</b>&nbsp;
            <p>hr@redcliffelabs.com</p>
          </Grid>
        </div>
      </div>
    </div>
  );
};

export default AssetAcknowledgement;
