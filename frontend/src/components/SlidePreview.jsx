import React from 'react'
import { Type, Image, Layout, AlignCenter, AlignLeft, AlignRight } from 'lucide-react'

const TYPE_ICONS = {
  title: Type,
  content: Layout,
  image: Image,
  mixed: Image
}

const LAYOUT_ICONS = {
  center: AlignCenter,
  left: AlignLeft,
  right: AlignRight,
  split: Layout
}

const THEME_COLORS = {
  modern: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  minimal: 'linear-gradient(135deg, #64748b, #94a3b8)',
  vibrant: 'linear-gradient(135deg, #ec4899, #f59e0b)',
  elegant: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
  nature: 'linear-gradient(135deg, #10b981, #06b6d4)'
}

function SlidePreview({ slide, index, theme }) {
  const TypeIcon = TYPE_ICONS[slide.type] || Layout
  const LayoutIcon = LAYOUT_ICONS[slide.layout] || Layout
  const gradient = THEME_COLORS[theme] || THEME_COLORS.modern

  return (
    <div
      style={{
        background: 'white',
        borderRadius: 'var(--radius)',
        border: '1px solid var(--border)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow)'
      }}
    >
      {/* Header con número y tipo */}
      <div
        style={{
          background: gradient,
          padding: '0.75rem 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'white' }}>
          <span style={{ fontWeight: '700', fontSize: '0.875rem' }}>
            Slide {index + 1}
          </span>
          <span style={{ opacity: 0.7, fontSize: '0.75rem' }}>
            •
          </span>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', opacity: 0.9 }}>
            {slide.type}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <TypeIcon size={14} color="white" />
        </div>
      </div>

      {/* Contenido */}
      <div style={{ padding: '1rem' }}>
        <h3
          style={{
            fontSize: '1rem',
            fontWeight: '700',
            marginBottom: '0.5rem',
            color: 'var(--text)'
          }}
        >
          {slide.title}
        </h3>
        
        {slide.content && (
          <p
            style={{
              fontSize: '0.875rem',
              color: 'var(--text-muted)',
              lineHeight: '1.5',
              marginBottom: '0.75rem'
            }}
          >
            {slide.content.slice(0, 120)}{slide.content.length > 120 ? '...' : ''}
          </p>
        )}

        {/* Metadatos */}
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            marginTop: '0.75rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--border)'
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <LayoutIcon size={12} />
            {slide.layout}
          </span>
          
          {slide.image_prompt && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--primary)' }}>
              <Image size={12} />
              Imagen
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default SlidePreview
