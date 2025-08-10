import { Booking } from "../../src/providers/types";
import { getReportStatus } from "./getReportStatus";

export default function getBookingStatus(booking: Booking) {
  try {
    const mainMemberReportStatus = getReportStatus(booking);

    let partiallyAdditionalReports = 0;
    let completedAdditionalReports = 0;
    let notAdditionalReports = 0;
    let cancelledMemberCount = 0;

    for (let i = 0; i < booking?.additional_members?.length; i++) {
      const additionalMember = booking?.additional_members[i];

      const reportStatus = getReportStatus(additionalMember);

      if (reportStatus === "ready") {
        completedAdditionalReports++;
      } else if (
        additionalMember?.booking_status === "cancelled" ||
        additionalMember?.pickup_status === "cancelled"
      ) {
        cancelledMemberCount++;
      } else if (reportStatus === "partially") {
        partiallyAdditionalReports++;
      } else if (reportStatus === "not") {
        notAdditionalReports++;
      }
    }

    const bookingCompleted =
      mainMemberReportStatus === "ready" &&
      booking?.additional_members?.length - cancelledMemberCount ===
        completedAdditionalReports;

    const reportPartiallyGenerated =
      mainMemberReportStatus === "partially" ||
      partiallyAdditionalReports ||
      (mainMemberReportStatus === "ready" && partiallyAdditionalReports) ||
      ((mainMemberReportStatus === "ready" ||
        completedAdditionalReports ||
        partiallyAdditionalReports) &&
        notAdditionalReports);

    return {
      bookingCompleted,
      partiallyAdditionalReports,
      completedAdditionalReports,
      notAdditionalReports,
      cancelledMemberCount,
      reportPartiallyGenerated,
    };
  } catch (err: any) {
    console.error("isBookingCompleted", err);
  }
}

export const isAdditionalMemberActive = (booking: Booking) => {
  let status = false;
  for (let i = 0; i < booking?.additional_members.length; i++) {
    const mem = booking?.additional_members[i];
    if (mem?.report_status !== "consolidate") {
      if (
        mem?.booking_status !== "cancelled" ||
        mem?.pickup_status !== "cancelled"
      )
        status = true;
      break;
    }
  }
  return status;
};
