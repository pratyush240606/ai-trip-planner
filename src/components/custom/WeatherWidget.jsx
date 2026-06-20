import React, { useEffect, useState } from 'react'
import axios from 'axios'

function WeatherWidget({ location }) {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (location) {
      getWeather()
    }
  }, [location])

  const getWeather = async () => {
    setLoading(true)
    try {
      const res = await axios.get(
        `https://wttr.in/${location}?format=j1`
      )
      setWeather(res.data)
    } catch (e) {
      console.log(e)
    }
    setLoading(false)
  }

  if (!location) return null
  if (loading) return <div className='p-4 text-gray-500'>Loading weather...</div>
  if (!weather) return null

  const current = weather?.current_condition?.[0]
  const temp = current?.temp_C
  const desc = current?.weatherDesc?.[0]?.value
  const humidity = current?.humidity
  const wind = current?.windspeedKmph

  return (
    <div className='p-4 border rounded-xl bg-gradient-to-r from-blue-50 to-sky-100 dark:from-blue-950 dark:to-sky-900 mt-5'>
      <h2 className='font-bold text-lg mb-3'>🌤️ Current Weather in {location}</h2>
      <div className='grid grid-cols-2 gap-3'>
        <div className='bg-white dark:bg-gray-800 p-3 rounded-lg text-center'>
          <p className='text-3xl font-bold text-blue-500'>{temp}°C</p>
          <p className='text-sm text-gray-500'>{desc}</p>
        </div>
        <div className='bg-white dark:bg-gray-800 p-3 rounded-lg'>
          <p className='text-sm'>💧 Humidity: <span className='font-bold'>{humidity}%</span></p>
          <p className='text-sm mt-2'>💨 Wind: <span className='font-bold'>{wind} km/h</span></p>
        </div>
      </div>
    </div>
  )
}

export default WeatherWidget