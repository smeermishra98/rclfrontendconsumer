import React, { useState } from "react";
import AddMorePrescription from "../add-more-prescription/addMorePrescription";
import ChooseFrom from "../choose-from/chooseFrom";

function UploadFile({ filtteredPrescriptions }) {
  const [files, setFiles] = useState([]);
  let time = new Date();

  return (
    <div>
      {files?.length < 1 ? (
        <ChooseFrom
          filtteredPrescriptions={filtteredPrescriptions}
          files={files}
          setFiles={setFiles}
          time={time}
        />
      ) : (
        <AddMorePrescription files={files} setFiles={setFiles} time={time} />
      )}
    </div>
  );
}

export default UploadFile;
