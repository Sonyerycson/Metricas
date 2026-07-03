import { NextResponse } from 'next/server'

export async function GET() {
  const metrics = [
    { id: 'm1', title: 'Usuários ativos', value: 1245, delta: 4.6 },
    { id: 'm2', title: 'Sessões', value: 8790, delta: -1.2 },
    { id: 'm3', title: 'Taxa de conversão', value: 3.2, delta: 0.4 }
  ]

  return NextResponse.json({ metrics })
}
