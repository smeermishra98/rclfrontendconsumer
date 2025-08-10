export const reportDaysDifference = (report) => {
  const latestReportStatus = report?.booking_report[0];

  if (latestReportStatus) {
    const { created_at } = latestReportStatus;

    const timeDifferenceInHrs =
      (new Date() - new Date(created_at)) / (1000 * 60 * 60);

    return timeDifferenceInHrs <= 60;
  }

  return false;
};
