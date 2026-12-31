// weather api
import axios from "axios";
const url = "https://api.openweathermap.org/data/2.5/weather";

// Set REACT_APP_OPENWEATHER_KEY in a local .env file. See the README.
const key = process.env.REACT_APP_OPENWEATHER_KEY;

const fetchWeather = async (query) => {
  const { data } = await axios.get(url, {
    params: {
      q: query,
      units: "metric",
      appid: key,
    },
  });
  return data;
};

export default fetchWeather;
