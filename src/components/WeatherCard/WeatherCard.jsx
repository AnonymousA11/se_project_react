import "../WeatherCard/WeatherCard.css";
import {
  filterWeatherData,
  defaultWeatherOptions,
} from "../../utils/weatherApi.js";
import CurrentTemperatureUnitContext from "../../contexts/currentTemperatureUnitContext.js";
import { useContext } from "react";
import { weatherOptions } from "../../utils/constants.js";

function WeatherCard({ weatherData }) {
  const { currentTemperatureUnit } = useContext(CurrentTemperatureUnitContext);

  const filteredOptions = weatherOptions.filter((option) => {
    return (
      option.day === weatherData.isDay &&
      option.condition === weatherData.condition
    );
  });

  let weatherOption;
  if (filteredOptions.length === 0) {
    weatherOption = defaultWeatherOptions[weatherData.isDay ? "day" : "night"];
  } else {
    weatherOption = filteredOptions[0];
  }


  return (
    <section className="weatherCard">
      <p className="weather-card__temp">
        Today is {weatherData.temp[currentTemperatureUnit]} &deg;
        {currentTemperatureUnit}{" "}
      </p>
      <img
        className="weather-card__image"
        src={weatherOption.url}
        alt={`Card Showing ${weatherOptions?.day ? "day" : "night"} time ${weatherOptions?.condition}`}
      />
    </section>
  );
}

export default WeatherCard;
