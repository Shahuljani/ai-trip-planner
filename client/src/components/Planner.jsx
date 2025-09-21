import React, { useState } from 'react'
import axios from 'axios'
import VoiceInput from './VoiceInput'
import MapRoute from './MapRoute'
import WeatherCard from './WeatherCard'

export default function Planner({ user }) {
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [promptOutput, setPromptOutput] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)

  // ----------------------------
  // Call backend Gemini API
  // ----------------------------
  async function runGemini(prompt) {
    setLoading(true)
    setPromptOutput('')
    try {
      const res = await axios.post('http://localhost:5000/api/generate', { prompt })
      setPromptOutput(res.data.text || 'No AI response.')
    } catch (err) {
      console.error(err.response?.data || err.message)
      if (err.response?.status === 429) {
        setPromptOutput('Gemini quota exceeded. Please try again later.')
      } else {
        setPromptOutput('Error contacting server: ' + (err.response?.data?.error || err.message))
      }
    } finally {
      setLoading(false)
    }
  }

  // ----------------------------
  // Get weather from backend
  // ----------------------------
  async function getWeatherForLocation(lat, lon) {
    try {
      const res = await axios.get(`http://localhost:5000/api/weather?lat=${lat}&lon=${lon}`)
      setWeather(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  // ----------------------------
  // Handle form submit (trip planning)
  // ----------------------------
  async function handlePlan(e) {
    e.preventDefault()
    if (!origin || !destination) return alert('Please enter origin and destination')

    const prompt = `User wants to travel from ${origin} to ${destination}. Provide a short summary of best route, recommended hotels, restaurants, and local travel tips. Include latitude and longitude of the destination.`

    await runGemini(prompt)

    // Try to parse lat/lon from Gemini output
    const match = (promptOutput || '').match(/(-?\d+\.\d+),\s*(-?\d+\.\d+)/)
    if (match) {
      const lat = match[1]
      const lon = match[2]
      getWeatherForLocation(lat, lon)
    }
  }

  // ----------------------------
  // Handle voice input
  // ----------------------------
  function handleVoice(text) {
    setOrigin(prev => prev)
    setPromptOutput('')
    runGemini(text)
  }

  return (
    <div className="space-y-6">
      {/* Trip form */}
      <div className="bg-white p-4 rounded shadow">
        <form onSubmit={handlePlan} className="space-y-3">
          <div className="flex gap-2">
            <input
              className="flex-1 p-2 border rounded"
              placeholder="Origin (city or address)"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
            />
            <input
              className="flex-1 p-2 border rounded"
              placeholder="Destination (city or address)"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded"
            >
              Plan Trip
            </button>
            <VoiceInput onText={handleVoice} />
            <button
              type="button"
              className="px-4 py-2 bg-green-600 text-white rounded"
              onClick={() =>
                runGemini(`Give me hotels and restaurants in ${destination}`)
              }
            >
              Suggest Places
            </button>
          </div>
        </form>
      </div>

      {/* AI Suggestions & Weather */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <h2 className="font-semibold mb-2">AI Suggestions</h2>
          <div className="bg-white p-4 rounded shadow whitespace-pre-wrap">
            {loading ? 'Loading...' : promptOutput}
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-2">Weather</h2>
          <WeatherCard data={weather} />
        </div>
      </div>

      {/* Map */}
      <div>
        <h2 className="font-semibold mb-2">Map</h2>
        <MapRoute origin={origin} destination={destination} />
      </div>
    </div>
  )
}
