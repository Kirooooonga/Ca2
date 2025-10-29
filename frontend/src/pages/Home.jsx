import React from "react"
import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="container py-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-800">CredAuth</h1>
            <p className="text-slate-600 mt-1">Certificate accreditation & verification platform</p>
          </div>
        </div>

        <main className="mt-8">
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link to="/government" className="tab">
              <h2 className="text-lg font-medium">Government</h2>
              <p className="text-sm text-slate-500 mt-2">Verify & approve registrations</p>
            </Link>

            <Link to="/business" className="tab">
              <h2 className="text-lg font-medium">Business / Company</h2>
              <p className="text-sm text-slate-500 mt-2">HR: request educational verifications</p>
            </Link>

            <Link to="/institution" className="tab">
              <h2 className="text-lg font-medium">Institution</h2>
              <p className="text-sm text-slate-500 mt-2">Add and edit certificates</p>
            </Link>

            <Link to="/owner" className="tab">
              <h2 className="text-lg font-medium">Owner</h2>
              <p className="text-sm text-slate-500 mt-2">Register & verify by OTP</p>
            </Link>
          </section>

          <section className="bg-white mt-8 p-6 rounded-lg border border-slate-200 shadow-sm">
            <h3 className="text-xl font-semibold">How it works</h3>
            <ol className="list-decimal list-inside mt-3 text-slate-600 space-y-2">
              <li>Government verifies and approves institutions/business registrations.</li>
              <li>Business HRs send verification requests after approval.</li>
              <li>Institutions issue and manage certificates.</li>
              <li>Owners register and verify via OTP to confirm ownership.</li>
            </ol>
          </section>
        </main>
      </header>
    </div>
  )
}