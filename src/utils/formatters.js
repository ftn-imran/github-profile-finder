const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatJoinDate(isoDateString) {
  if (!isoDateString) return "";
  const [year, month, day] = isoDateString.split("T")[0].split("-");
  return `Joined ${day} ${MONTHS[parseInt(month, 10) - 1]} ${year}`;
}

export function formatWebsiteUrl(url) {
  if (!url) return "#";
  return url.startsWith("http://") || url.startsWith("https://") ? url : `https://${url}`;
}