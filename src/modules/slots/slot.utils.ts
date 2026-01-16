export const generateTimeSlots = (
  start: string,
  end: string,
  duration = 60
) => {
  const slots: { start: string; end: string }[] = [];

  let [h, m] = start.split(":").map(Number);
  const [endH, endM] = end.split(":").map(Number);

  while (h < endH || (h === endH && m < endM)) {
    const startTime = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

    m += duration;
    if (m >= 60) {
      h += Math.floor(m / 60);
      m = m % 60;
    }

    const endTime = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

    if (h > endH || (h === endH && m > endM)) break;

    slots.push({ start: startTime, end: endTime });
  }

  return slots;
};

export const isWeekend = (date: Date) => {
  const day = date.getDay();
  return day === 0 || day === 6;
};
