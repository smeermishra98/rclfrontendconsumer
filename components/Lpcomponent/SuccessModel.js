import React from 'react'

function SuccessModel({ number , close }) {
    return (

        <div className="SuccessMsg_upload">
            <h2>
                We have received your information. We shall call you in few minutes to
                confirm the details. For any queries please call us at &nbsp;
                <a href={`tel:+91-${number}`} style={{ color: "blue" }}>
                    {number}
                </a>{" "}
                - Team Redcliffe Labs
            </h2>
        </div>
    );


}

export default SuccessModel

