/**
 * Format an ISO timestamp into a readable time string.
 * e.g. "2:35 PM"
 */
export function formatTime(isoString) {
  if (!isoString) return "";
  return new Date(isoString).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Format an ISO timestamp into a short date label.
 * Returns "Today", "Yesterday", or "Jan 5" etc.
 */
export function formatDateLabel(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
}

/**
 * Truncate a string to a max length with ellipsis.
 */
export function truncate(str, maxLength = 40) {
  if (!str) return "";
  return str.length > maxLength ? str.slice(0, maxLength) + "…" : str;
}

/**
 * Scroll a DOM element to the bottom smoothly.
 */
export function scrollToBottom(element) {
  if (!element) return;
  element.scrollTo({ top: element.scrollHeight, behavior: "smooth" });
}
