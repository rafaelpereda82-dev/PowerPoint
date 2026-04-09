import React, { useState } from 'react'
import { Sparkles, FileText, Palette, Layers } from 'lucide-react'

const TONES = [
  { value: 'corporate', label: 'Corporativo', icon: 'Briefcase' },
  { value: 'educational', label: 'Educativo', icon: 'GraduationCap' },
  { value: 'marketing', label: 'Marketing', icon: 'Megaphone' }
]

const THEMES = [
  { value: 'modern', label: 'Moderno', color: '#6366f1' },
  { value: 'minimal', label: 'Minimalista', color: '#64748b' },
  { value: 'vibrant', label: 'Vibrante', color: '#ec4899' },
  { value: 'elegant', label: 'Elegante', color: '#8b5cf6' },
  { value: 'nature', label: 'Naturaleza', color: '#10b981' }
]

function PresentationForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    topic: '',
    slides_count: 7,
    tone: 'corporate',
    theme: 'modern'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Sparkles size={20} />
        Nueva Presentación
      </h2>

      <div className="flex flex-col" style={{ gap: '1.25rem' }}>
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text)' }}>
            <FileText size={16} />
            Tema de la presentación
          </label>
          <input
            type="text"
            className="input"
            placeholder="Ej: Inteligencia Artificial en Marketing"
            value={formData.topic}
            onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
            required
          />
        </div>

        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>
            <Layers size={16} />
            Número de slides
          </label>
          <input
            type="number"
            className="input"
            min="3"
            max="15"
            value={formData.slides_count}
            onChange={(e) => setFormData({ ...formData, slides_count: parseInt(e.target.value) })}
          />
        </div>

        <div>
          <label style={{ fontWeight: '600', marginBottom: '0.5rem', display: 'block' }}>Tono</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
            {TONES.map((tone) => (
              <button
                key={tone.value}
                type="button"
                onClick={() => setFormData({ ...formData, tone: tone.value })}
                style={{
                  padding: '0.75rem',
                  borderRadius: 'var(--radius)',
                  border: `2px solid ${formData.tone === tone.value ? 'var(--primary)' : 'var(--border)'}`,
                  background: formData.tone === tone.value ? '#eef2ff' : 'white',
                  cursor: 'pointer',
                  fontWeight: formData.tone === tone.value ? '600' : '400',
                  color: formData.tone === tone.value ? 'var(--primary)' : 'var(--text)'
                }}
              >
                {tone.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>
            <Palette size={16} />
            Tema visual
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.5rem' }}>
            {THEMES.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setFormData({ ...formData, theme: t.value })}
                style={{
                  padding: '0.75rem 0.5rem',
                  borderRadius: 'var(--radius)',
                  border: `2px solid ${formData.theme === t.value ? t.color : 'var(--border)'}`,
                  background: formData.theme === t.value ? `${t.color}15` : 'white',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: formData.theme === t.value ? '600' : '400',
                  color: formData.theme === t.value ? t.color : 'var(--text)'
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary mt-4"
          disabled={loading}
          style={{ justifyContent: 'center', fontSize: '1rem' }}
        >
          {loading ? (
            <>
              <span className="spinner" style={{ width: '20px', height: '20px', border: '3px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
              Generando...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generar Presentación
            </>
          )}
        </button>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </form>
  )
}

export default PresentationForm
