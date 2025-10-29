import React, { useState } from "react"
import api from "../api/api"
import { Link } from "react-router-dom"

export default function InstitutionLogin() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState(null)

  async function handleLogin(e) {
    e.preventDefault()
    try {
      const res = await api.post("/auth/institution/login/", { email, password })
      setMessage({ type: "success", text: "Logged in. (Update to redirect to Institution dashboard.)" })
      console.log("institution login:", res.data)
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.detail || err.message })
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container py-16">
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Institution Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 w-full px-3 py-2 border rounded" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="mt-1 w-full px-3 py-2 border rounded" />
            </div>

            <button className="w-full bg-yellow-600 text-white py-2 rounded hover:bg-yellow-700">Login</button>
          </form>

          {message && <p className={`mt-4 ${message.type === "error" ? "text-red-600" : "text-green-600"}`}>{message.text}</p>}

          <p className="mt-4 text-sm text-slate-600">
            Institutions must be verified by Government before full access. <br />
            <Link to="/" className="text-indigo-600 hover:underline">Back home</Link>
          </p>
        </div>
      </div>
    </div>
  )
}