export const padZero = (num: number, length: number = 2): string => {
  return num.toString().padStart(length, '0');
};

export const formatDateString = (date: Date): string => {
  const year = date.getFullYear();
  const month = padZero(date.getMonth() + 1);
  const day = padZero(date.getDate());
  return `${year}/${month}/${day}`;
};

export const formatTimeString = (date: Date): string => {
  const hours = padZero(date.getHours());
  const minutes = padZero(date.getMinutes());
  const seconds = padZero(date.getSeconds());
  return `${hours}:${minutes}:${seconds}`;
};

export const formatDateTimeString = (date: Date) => {
  return {
    dateStr: formatDateString(date),
    timeStr: formatTimeString(date),
  };
};

