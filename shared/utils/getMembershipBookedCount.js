import { RED_MEMBERSHIP_BOOKED_COUNT } from "../variables";

const resetCount = (date1, date2) => {
  date2 = new Date(date2);
  if (date1.getYear() > date2.getYear())
    return true;
  if (date1.getMonth() > date2.getMonth())
    return true;
  if (date1.getDate() > date2.getDate())
    return true;
  return false;
}

export const getMembershipBookedCount = (id, goodCount, isPopular) => {

  const booked_base = RED_MEMBERSHIP_BOOKED_COUNT.BASE;
  const popular_booked_base = RED_MEMBERSHIP_BOOKED_COUNT.POPULAR_BASE;
  const range = RED_MEMBERSHIP_BOOKED_COUNT.RANGE;
  const hourly_range = RED_MEMBERSHIP_BOOKED_COUNT.HOURLY_RANGE;
  const popular_hourly_range = RED_MEMBERSHIP_BOOKED_COUNT.POPULAR_HOURLY_RANGE;

  const membership_booked_count = JSON.parse(localStorage.getItem("membership_booked_count"));
  RED_MEMBERSHIP_BOOKED_COUNT.membership_booked_count = membership_booked_count ?? {};

  if ((!RED_MEMBERSHIP_BOOKED_COUNT.membership_booked_count[id])
    || resetCount(new Date(), RED_MEMBERSHIP_BOOKED_COUNT.membership_booked_count[id].date)) {

    let count = 0;
    let date = new Date();
    count = isPopular ? popular_booked_base : booked_base;
    count += Math.ceil(range * Math.random());
    count += Math.ceil((isPopular ? popular_hourly_range : hourly_range) * Math.random()) * date.getHours();
    count += (goodCount || 0);
    RED_MEMBERSHIP_BOOKED_COUNT.membership_booked_count[id] = {
      date: new Date(),
      count_for_day: count,
      hours_of_day: date.getHours(),
    }
  } else {
    let count = RED_MEMBERSHIP_BOOKED_COUNT.membership_booked_count[id].count_for_day;
    let date = new Date();
    let hoursDiff = date.getHours() - RED_MEMBERSHIP_BOOKED_COUNT.membership_booked_count[id].hours_of_day;
    count += Math.ceil((isPopular ? popular_hourly_range : hourly_range) * Math.random()) * hoursDiff;
    RED_MEMBERSHIP_BOOKED_COUNT.membership_booked_count[id] = {
      date: new Date(),
      count_for_day: count,
      hours_of_day: date.getHours(),
    }
  }
  localStorage.setItem("membership_booked_count", JSON.stringify(RED_MEMBERSHIP_BOOKED_COUNT.membership_booked_count));
  return RED_MEMBERSHIP_BOOKED_COUNT.membership_booked_count[id].count_for_day;
}