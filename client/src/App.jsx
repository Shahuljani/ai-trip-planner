import React, { useState, useEffect } from 'react'
import AuthForm from './components/AuthForm'
import Planner from './components/Planner'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'

export default function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u)
    })
    return () => unsubscribe() // clean up listener on unmount
  }, [])

  return (
    <div className="min-h-screen p-6">
      <header className="max-w-4xl mx-auto py-6">
        <h1 className="text-3xl font-bold">AI Trip Planner</h1>
      </header>

      <main className="max-w-6xl mx-auto">
        {!user ? (
          <AuthForm />
        ) : (
          <>
            <div className="mb-6">
              <button
                onClick={() => auth.signOut()}
                className="px-4 py-2 bg-red-500 text-white rounded-lg"
              >
                Sign out
              </button>
            </div>
            <Planner user={user} />
          </>
        )}
      </main>
    </div>
  )
}
