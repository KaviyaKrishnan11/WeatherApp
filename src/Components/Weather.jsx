import React, { useState } from "react";
import weatherJson from "./weatherData.json";
import "./Weather.css";

function Weather() {
  const [weatherData] = useState(weatherJson);
  const [filteredData, setFilteredData] = useState(weatherJson);

  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");

  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const handleSearch = () => {
    const result = weatherData.filter((item) => {

      let selectedDay = "";
      let selectedMonth = "";
      let selectedYear = "";

      if (selectedDate !== "") {
        const dateObj = new Date(selectedDate);
        selectedDay = dateObj.getDate();
        selectedMonth = months[dateObj.getMonth()];
        selectedYear = dateObj.getFullYear();
      }

      return (
        (year === "" || item.year.toString().includes(year)) &&
        (month === "" || item.month === month) &&
        (selectedDate === "" ||
          (item.date === selectedDay &&
           item.month === selectedMonth &&
           item.year === selectedYear)) &&
        (temperature === "" || item.temperature >= Number(temperature)) &&
        (humidity === "" || item.humidity >= Number(humidity))
      );
    });

    setFilteredData(result);
  };

  const formatFullDate = (year, month, date) => {
    const monthIndex = new Date(`${month} 1, ${year}`).getMonth() + 1;
    const day = date.toString().padStart(2, "0");
    const monthNumber = monthIndex.toString().padStart(2, "0");
    return `${day}/${monthNumber}/${year}`;
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Delhi Weather ForeCast (20 Years)</h2>

      <div style={{ marginBottom: "20px" }}>

        <input
          type="text"
          placeholder="Search Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          style={{ marginLeft: "10px" }}
        >
          <option value="">Select Month</option>
          {months.map((m, index) => (
            <option key={index} value={m}>{m}</option>
          ))}
        </select>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <input
          type="number"
          placeholder="Temperature"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <input
          type="number"
          placeholder="Humidity"
          value={humidity}
          onChange={(e) => setHumidity(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <button
          onClick={handleSearch}
          style={{
            marginLeft: "10px",
            padding: "5px 10px",
          }}
        >
          Search
        </button>
      </div>

      <table
        border="1"
        style={{
          margin: "20px auto",
          borderCollapse: "collapse",
          width: "95%",
        }}
      >
        <thead>
          <tr>
            <th>Date (DD/MM/YYYY)</th>
            <th>Temperature (°C)</th>
            <th>Humidity (%)</th>
            <th>Pressure (hPa)</th>
            <th>Heat Index</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item) => (
            <tr key={item.id}>
              <td>{formatFullDate(item.year, item.month, item.date)}</td>
              <td>{item.temperature}</td>
              <td>{item.humidity}</td>
              <td>{item.pressure}</td>
              <td>{item.heatIndex}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Weather;