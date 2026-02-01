export function processForecast(list) {
  const dailyMap = {};

  list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];

    if (item.dt_txt.includes("12:00:00")) {
      dailyMap[date] = item;
    }
  });

  return Object.values(dailyMap).slice(0, 5);
}
