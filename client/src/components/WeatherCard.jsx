import React from 'react'

export default function WeatherCard({data}){
  if(!data) return null
  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-semibold">Weather: {data.name}</h3>
      <p>{data.weather?.[0]?.description}</p>
      <p>Temp: {Math.round(data.main.temp - 273.15)} °C</p>
    </div>
  )
}
