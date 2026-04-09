export default function ImagePreview({ slide }) {
  if (!slide.image_prompt) return null;

  return (
    <div className="mt-3">
      <img
        src={`http://127.0.0.1:8000/images/${slide.id}.png`}
        className="rounded-lg shadow-lg border border-slate-800"
      />
      <p className="text-xs text-slate-400 mt-1">
        {slide.image_prompt}
      </p>
    </div>
  );
}
