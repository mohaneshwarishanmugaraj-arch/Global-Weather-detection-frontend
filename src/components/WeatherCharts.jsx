import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

function WeatherCharts({ weather }) {
  const tempChartRef = useRef(null);
  const otherChartRef = useRef(null);

  useEffect(() => {
    if (!weather) return;

    const tempChart = new Chart(tempChartRef.current, {
      type: "line",
      data: {
        labels: ["Temp", "Feels Like", "Min", "Max"],
        datasets: [
          {
            label: "Temperature (°C)",
            data: [
              weather.temperature,
              weather.feelsLike,
              weather.tempMin,
              weather.tempMax
            ],
            borderWidth: 2
          }
        ]
      }
    });

    const otherChart = new Chart(otherChartRef.current, {
      type: "bar",
      data: {
        labels: ["Humidity", "Wind", "Pressure"],
        datasets: [
          {
            label: "Weather Stats",
            data: [
              weather.humidity,
              weather.windSpeed,
              weather.pressure
            ],
            borderWidth: 2
          }
        ]
      }
    });

    return () => {
      tempChart.destroy();
      otherChart.destroy();
    };
  }, [weather]);

  return (
    <div style={{ marginTop: "20px" }}>
      <canvas ref={tempChartRef}></canvas>
      <canvas ref={otherChartRef}></canvas>
    </div>
  );
}

export default WeatherCharts;
