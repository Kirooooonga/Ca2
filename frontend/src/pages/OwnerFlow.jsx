import React, { useState } from "react"
import api from "../api/api"
import { Link } from "react-router-dom"

export default function OwnerFlow() {
  const [step, setStep] = useState(1)
  const [contact, setContact] = useState("")
  const [otp, setOtp] = useState("")
  const [message, setMessage] = useState(null)

  async function requestOtp(e) {
    e.preventDefault()
    try {
      await api.post("/auth/owner/request-otp/", { contact })
      setMessage({ type: "success", text: "OTP sent to provided contact. Enter it below." })
      setStep(2)
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.detail || err.message })
    }
  }

  async function verifyOtp(e) {
    e.preventDefault()
    try {
      const res = await api.post("/auth/owner/verify-otp/", { contact, otp })
      setMessage({ type: "success", text: "OTP verified. Logged in." })
      console.log("owner verified:", res.data)
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.detail || err.message })
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container py-16">
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Owner Registration & OTP</h2>

          {step === 1 && (
            <form onSubmit={requestOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Phone or Email</label>
                <input value={contact} onChange={e => setContact(e.target.value)} required className="mt-1 w-full px-3 py-2 border rounded" />
              </div>
              <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Request OTP</button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={verifyOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Enter OTP</label>
                <input value={otp} onChange={e => setOtp(e.target.value)} required className="mt-1 w-full px-3 py-2 border rounded" />
              </div>
              <button className="w-full bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700">Verify OTP</button>
            </form>
          )}

          {message && <p className={`mt-4 ${message.type === "error" ? "text-red-600" : "text-green-600"}`}>{message.text}</p>}

          <p className="mt-4 text-sm text-slate-600">
            <Link to="/" className="text-indigo-600 hover:underline">Back home</Link>
          </p>
        </div>
      </div>
    </div>
  )
}