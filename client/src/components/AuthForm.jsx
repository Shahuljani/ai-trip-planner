// src/components/AuthForm.jsx
import React, { useState } from 'react'
import { auth } from '../firebase'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth'

export default function AuthForm(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState('signin')

  async function handleSubmit(e){
    e.preventDefault()
    try{
      if(mode === 'signin'){
        await signInWithEmailAndPassword(auth,email,password)
      } else {
        await createUserWithEmailAndPassword(auth,email,password)
      }
    }catch(err){
      alert(err.message)
    }
  }

  async function forgot(){
    if(!email) return alert('Enter email to reset')
    try{
      await sendPasswordResetEmail(auth,email)
      alert('Password reset sent')
    }catch(err){
      alert(err.message)
    }
  }

  return (
    <div className="max-w-md bg-white p-6 rounded-lg shadow mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="text-xl font-semibold">{mode==='signin' ? 'Sign in' : 'Create account'}</h2>
        <input type="email" className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full p-2 border rounded" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div className="flex items-center gap-2">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{mode==='signin'? 'Sign in' : 'Sign up'}</button>
          <button type="button" onClick={forgot} className="text-sm text-indigo-600">Forgot password?</button>
        </div>
        <div className="text-sm">
          {mode==='signin' ? (
            <>Don't have an account? <button type="button" className="text-blue-600" onClick={()=>setMode('signup')}>Create one</button></>
          ) : (
            <>Have an account? <button type="button" className="text-blue-600" onClick={()=>setMode('signin')}>Sign in</button></>
          )}
        </div>
      </form>
    </div>
  )
}
