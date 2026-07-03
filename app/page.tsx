'use client'
import Sidebar from '../components/Sidebar'
import Dashboard from '../components/Dashboard'

export default function Page() {
  return (
    <div className="flex w-full">
      <Sidebar />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <Dashboard />
      </main>
    </div>
  )
}
