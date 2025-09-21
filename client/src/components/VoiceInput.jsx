import React, { useState } from 'react'

export default function VoiceInput({ onText }){
  const [listening, setListening] = useState(false)
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

  async function toggle(){
    if(!SpeechRecognition) return alert('SpeechRecognition not supported in this browser')
    const sr = new SpeechRecognition()
    sr.lang = 'en-US'
    sr.interimResults = false
    sr.onresult = e => {
      const text = e.results[0][0].transcript
      onText(text)
      setListening(false)
      sr.stop()
    }
    sr.onerror = e => { console.error(e); setListening(false) }
    if(!listening){ sr.start(); setListening(true) } else { sr.stop(); setListening(false) }
  }

  return (
    <div>
      <button onClick={toggle} className="px-3 py-1 bg-emerald-500 text-white rounded">
        {listening ? 'Listening...' : 'Start voice input'}
      </button>
    </div>
  )
}
