// server/index.js
require('dotenv').config()
const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const axios = require('axios')

const app = express()
app.use(cors())
app.use(bodyParser.json())

const PORT = process.env.PORT || 5000

// -----------------------------
// POST /api/generate
// Sends prompt to Gemini API and returns AI-generated trip plan
// -----------------------------
app.post('/api/generate', async (req, res) => {
  const { prompt } = req.body
  if (!prompt) return res.status(400).json({ error: 'prompt required' })

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      }
    )

    const text =
      response.data?.candidates?.[0]?.content?.[0]?.text ||
      JSON.stringify(response.data)

    res.json({ text })
  } catch (err) {
    console.error(err.response?.data || err.message)
    res.status(500).json({ error: err.message })
  }
})

// -----------------------------
// GET /api/weather?lat=&lon=
// Returns weather info from OpenWeather API
// -----------------------------
app.get('/api/weather', async (req, res) => {
  const { lat, lon } = req.query
  if (!lat || !lon)
    return res.status(400).json({ error: 'lat & lon required' })

  try {
    const apikey = process.env.OPENWEATHER_KEY
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apikey}&units=metric`
    const r = await axios.get(url)
    res.json(r.data)
  } catch (err) {
    console.error(err.message)
    res.status(500).json({ error: err.message })
  }
})

// -----------------------------
// Server start
// -----------------------------
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
