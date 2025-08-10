import React, { useState } from "react";
import MemberHeader from "../../components/MergeMembers/MemberHeader/MemberHeader";
import MemberSection from "../../components/MergeMembers/MembersSection/MemberSection";

function Index() {
  const [openMergeModal, setOpenMergeModal] = useState(false);

  return (
    <div>
      <MemberHeader
        openMergeModal={openMergeModal}
        setOpenMergeModal={setOpenMergeModal}
      />
      <MemberSection
        openMergeModal={openMergeModal}
        setOpenMergeModal={setOpenMergeModal}
      />
    </div>
  );
}

export default Index;
