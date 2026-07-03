'use client'
import React from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export default function ExportPdf({ targetId, fileName }: { targetId: string, fileName?: string }) {
  const exporting = React.useRef(false)

  async function handleExport() {
    if (exporting.current) return
    exporting.current = true
    const el = document.getElementById(targetId)
    if (!el) {
      alert('Elemento não encontrado')
      exporting.current = false
      return
    }

    // Ajustes de escala para melhor qualidade
    const canvas = await html2canvas(el, { scale: 2, useCORS: true })
    const imgData = canvas.toDataURL('image/png')

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: 'a4'
    })

    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()

    // Ajusta imagem para caber na página mantendo proporção
    const imgProps = (pdf as any).getImageProperties(imgData)
    const pdfWidth = pageWidth - 40
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width

    pdf.addImage(imgData, 'PNG', 20, 20, pdfWidth, pdfHeight)
    pdf.save(fileName || 'report.pdf')
    exporting.current = false
  }

  return (
    <div id="export-button">
      <button
        onClick={handleExport}
        className="bg-indigo-600 text-white px-4 py-2 rounded shadow"
      >
        Exportar Dashboard como PDF
      </button>
    </div>
  )
}
