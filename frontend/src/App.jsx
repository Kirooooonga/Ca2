import React from "react"
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import GovernmentLogin from "./pages/GovernmentLogin"
import BusinessLogin from "./pages/BusinessLogin"
import InstitutionLogin from "./pages/InstitutionLogin"
import OwnerFlow from "./pages/OwnerFlow"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/government" element={<GovernmentLogin />} />
      <Route path="/business" element={<BusinessLogin />} />
      <Route path="/institution" element={<InstitutionLogin />} />
      <Route path="/owner" element={<OwnerFlow />} />
    </Routes>
  )
}