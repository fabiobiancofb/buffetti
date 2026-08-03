export const getDurationNumber = (
  start: string | undefined | null,
  end: string | undefined | null,
): number => {
  if (!start || !end || start === 'undefined' || end === 'undefined') return 0;

  const [startH, startM] = start.split(':').map(Number);
  const [endH, endM] = end.split(':').map(Number);

  if (isNaN(startH) || isNaN(endH)) return 0;

  let diffInMinutes = endH * 60 + endM - (startH * 60 + startM);
  if (diffInMinutes < 0) {
    diffInMinutes += 24 * 60;
  }
  return diffInMinutes / 60;
};

export const getDayDiff = (previousDay: string, currentDay: string) => {
  const previousDate = new Date(`${previousDay}T00:00:00`);
  const currentDate = new Date(`${currentDay}T00:00:00`);

  return Math.round(
    (currentDate.getTime() - previousDate.getTime()) / (1000 * 60 * 60 * 24),
  );
};
