'use client'
import React, { useEffect, useRef, useState } from 'react'
import ExportPdf from './ExportPdf'

type Metric = {
  id: string
  title: string
  value: number
  delta?: number
}

export default function Dashboard() {
  const [metrics, setMetrics] = useState<Metric[]>([])
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    fetch('/api/metrics')
      .then(r => r.json())
      .then(data => setMetrics(data.metrics))
  }, [])

  return (
    <div ref={containerRef} id="dashboard-root">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {metrics.map(m => (
          <div key={m.id} className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">{m.title}</div>
            <div className="text-2xl font-bold">{m.value}</div>
            {m.delta !== undefined && (
              <div className="text-sm text-green-600">{m.delta >= 0 ? '+' : ''}{m.delta}%</div>
            )}
          </div>
        ))}
      </div>

      <section id="overview" className="mb-8">
        <h2 className="text-lg font-semibold mb-2">Visão Geral</h2>
        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-600">Aqui ficam gráficos e tabelas — substitua pelos seus dados reais.</p>
        </div>
      </section>

      <div className="mt-6">
        <ExportPdf targetId="dashboard-root" fileName="relatorio-dashboard.pdf" />
      </div>
    </div>
  )
}
