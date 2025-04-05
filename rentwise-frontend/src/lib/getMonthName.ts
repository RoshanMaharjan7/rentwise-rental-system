export function getMonthName(monthNumber: number): string {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // monthNumber should be 1 to 12
  return monthNames[monthNumber - 1] || "Invalid month";
}

export function getWeekdayShortName(isoDate: string): string {
  const date = new Date(isoDate);

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return weekdays[date.getUTCDay()];
}
