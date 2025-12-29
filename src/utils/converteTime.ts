export function converteTime(timeInSeconds: number) {
  const hours = Math.floor(timeInSeconds / 3600);
  const min = Math.floor(timeInSeconds / 60 - (60 * hours));
  const sec = timeInSeconds - (hours >= 1 ? (60 * min) + (3600 * hours) : 60 * min);
  return (
    `${hours < 10 ? `0${hours}` : hours}:${min < 10 ? `0${min}` : min}:${sec < 10 ? `0${sec}` : sec}`
  );
}
