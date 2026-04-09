import React, { useState } from 'react'
import { Download, FileType } from 'lucide-react'
import { exportPresentation } from '../services/api'

function ExportButton({ presentation }) {
  const [loading, setLoading] = useState(false)

  const handleExport = async () => {
    setLoading(true)
    try {
      const blob = await exportPresentation(presentation)
      
      // Crear URL y descargar
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${presentation.title.replace(/\s+/g, '_')}.pptx`
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (err) {
      alert('Error exportando: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleExport}
      disabled={loading}
      className="btn"
      style={{
        background: 'linear-gradient(135deg, #10b981, #06b6d4)',
        color: 'white',
        fontSize: '0.875rem'
      }}
    >
      {loading ? (
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span
            style={{
              width: '16px',
              height: '16px',
              border: '2px solid rgba(255,255,255,0.3)',
              borderTopColor: 'white',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}
          />
          Exportando...
        </span>
      ) : (
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Download size={16} />
          Exportar PPTX
        </span>
      )}
      
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </button>
  )
}

export default ExportButton
