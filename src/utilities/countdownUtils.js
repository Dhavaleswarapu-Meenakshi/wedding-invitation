export const calculateTimeLeft = (targetDateString = '2026-08-20T22:40:00+05:30') => {
  const difference = +new Date(targetDateString) - +new Date();
  let timeLeft = {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false,
  };

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isCompleted: false,
    };
  } else {
    timeLeft.isCompleted = true;
  }

  return timeLeft;
};
