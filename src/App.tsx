import { useEffect, useState } from "react"
import { APIkey } from "./config.js"

function App() {
  interface Location {
    lat: number,
    lon: number
  }
  interface WeatherDataType {
    main: {
      temp: number,
      feels_like: number
    }
  }

  const [weatherData, setWeatherData] = useState<WeatherDataType>()

  const getWeatherData = (loc: Location) => {
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${loc.lat}&lon=${loc.lon}&appid=${APIkey}`)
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
            <p className="text-lg">Temperature: {weatherData.main.temp}&deg;C</p>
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