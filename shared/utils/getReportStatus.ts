export const getReportStatus = (data: any) => {
    if (data?.report_status == "partial") {
      return "partially";
    } else if (data?.report_status == "consolidate") {
      return "ready";
    } else {
      return "not";
    }
  };