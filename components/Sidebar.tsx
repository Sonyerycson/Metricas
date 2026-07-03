'use client'
import React from 'react'

const links = [
  { id: 'overview', label: 'Visão Geral' },
  { id: 'users', label: 'Usuários' },
  { id: 'engagement', label: 'Engajamento' },
  { id: 'revenue', label: 'Retenção' }
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r h-screen p-4 sticky top-0">
      <div className="mb-6">
        <div className="text-xl font-semibold">Meu Produto</div>
        <div className="text-sm text-gray-500">subtítulo / v0.1</div>
      </div>

      <nav className="space-y-2">
        {links.map(l => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className="block px-3 py-2 rounded hover:bg-gray-100 text-gray-700"
          >
            {l.label}
          </a>
        ))}
      </nav>

      <div className="mt-8">
        <button
          onClick={() => {
            const el = document.getElementById('export-button')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
          className="mt-2 w-full bg-indigo-600 text-white py-2 rounded"
        >
          Gerar PDF
        </button>
      </div>
    </aside>
  )
}
