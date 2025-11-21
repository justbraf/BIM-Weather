import { useEffect, useState } from "react"
import { APIkey } from "./config.js"
import { cardinalFromDegree, CardinalSubset } from "cardinal-direction"

function App() {
  interface Location {
    lat: number,
    lon: number
  }
  interface WeatherDataType {
    main: {
      temp: number,
      feels_like: number
    },
    weather: Array<{
      description: string,
      icon: string
    }>,
    wind: {
      speed: number,
      deg: number,
      gust: number
    }
  }

  const [weatherData, setWeatherData] = useState<WeatherDataType>()

  const getWeatherData = (loc: Location) => {
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${loc.lat}&lon=${loc.lon}&appid=${APIkey}&units=metric`)
      .then(resp => resp.json())
      .then(data => {
        setWeatherData(data)
      })
  }

  useEffect(() => {
    getWeatherData({lat:13, lon:-59})
  }, [])

  return (
    <>
      {weatherData ?
        <div className="flex flex-col items-center">
          < p className="text-4xl my-6" > Welcome to BIM Weather App</p >
          <div>
            <p className="text-lg"> Current Condtion: <img src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} /> {weatherData.weather[0].description}</p>
            <p className="text-lg">Current Temperature: {weatherData.main.temp} &deg;C</p>
            <p className="text-lg">Feels Like: {weatherData.main.feels_like} &deg;C</p>
            <p className="text-lg">Wind Speed is {weatherData.wind.speed} m/s with gust up to {weatherData.wind.gust} m/s in a {cardinalFromDegree(weatherData.wind.deg, CardinalSubset.Intercardinal)} direction</p>
          </div>
        </div >
        :
        <div className="flex items-center justify-center h-screen w-screen">
          <p className="text-6xl">Loading...</p>
        </div>
      }
    </>
  )
}

export default App