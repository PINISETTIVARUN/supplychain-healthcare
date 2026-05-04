exports.forecastDemand = (history) => {
  if (!history || history.length < 3) return 0;

  const window = 3; // last 3 days
  const recent = history.slice(-window);

  const avg = recent.reduce((sum, v) => sum + v, 0) / window;

  return Math.round(avg);
};
