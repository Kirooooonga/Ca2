import React, { useState } from "react"
import api from "../api/api"
import { Link } from "react-router-dom"

export default function BusinessLogin() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState(null)

  async function handleLogin(e) {
    e.preventDefault()
    try {
      const res = await api.post("/auth/business/login/", { email, password })
      setMessage({ type: "success", text: "Logged in. (Update to redirect to HR dashboard.)" })
      console.log("business login:", res.data)
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.detail || err.message })
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container py-16">
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Business / HR Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 w-full px-3 py-2 border rounded" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="mt-1 w-full px-3 py-2 border rounded" />
            </div>

            <button className="w-full bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700">Login</button>
          </form>

          {message && <p className={`mt-4 ${message.type === "error" ? "text-red-600" : "text-green-600"}`}>{message.text}</p>}

          <p className="mt-4 text-sm text-slate-600">
            Registered after government verification. <br />
            <Link to="/" className="text-indigo-600 hover:underline">Back home</Link>
          </p>
        </div>
      </div>
    </div>
  )
}