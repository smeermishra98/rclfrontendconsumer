import React, { Component } from "react";
// import Actions from "./ChatbotConstant";
import Axios from "axios";
import { PrefixApi } from "../../src/slice/PrefixApi";

import { Hash256 } from "../../common/utils";

class Post extends Component {
  constructor(props) {
    super(props);
    const { steps } = this.props;
    const { phone, name, city } = steps;
    this.state = { phone, name, city };

    const body = {
      phone_no: this.state?.phone?.value,
      name: this.state?.name?.value,
      city: this.state?.city?.value,
      source: "web_chatbot",
      url: ''
    };

    const generateLead = async (data) => {
      await Axios.post(`${PrefixApi}lead/generate-lead-by-user/`, data).then((res) => {
      window.dataLayer = window.dataLayer || [];

       Hash256(this?.state?.phone?.value).then((hash) =>
          window.dataLayer.push({ event: "ei_form_submit", ph256: `${hash}` })
        );
        console.log("res", res)
      })
    }
    // this.props.getCallAction(body)
   generateLead(body)
  }

  render() {

    return (
      <div>
        Thank you! We have received your details, our support team shall
        get back to you shortly. In case of any further assistance, please call
        us at 898 898 8787
      </div>
    );
  }
}





export default Post;
