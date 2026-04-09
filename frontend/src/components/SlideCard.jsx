export default function SlideCard({ slide }) {
  return (
    <div className="border border-slate-800 rounded-xl p-4 bg-slate-900/60 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-slate-50">
          {slide.title}
        </h3>
        <span className="text-xs px-2 py-1 rounded-full bg-slate-800 text-slate-300 uppercase">
          {slide.type}
        </span>
      </div>

      {slide.content && (
        <p className="text-sm text-slate-300 whitespace-pre-line">
          {slide.content}
        </p>
      )}

      {slide.image_prompt && (
        <p className="mt-2 text-xs text-slate-400 italic">
          Imagen: {slide.image_prompt}
        </p>
      )}
    </div>
  );
}
