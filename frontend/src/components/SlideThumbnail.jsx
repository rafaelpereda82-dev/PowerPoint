export default function SlideThumbnail({ slide, index, onSelect, selected }) {
  return (
    <div
      onClick={onSelect}
      className={`cursor-pointer border rounded-lg p-3 bg-slate-900/60 hover:bg-slate-800 transition ${
        selected ? "border-blue-500" : "border-slate-700"
      }`}
    >
      <div className="text-xs text-slate-400 mb-1">Slide {index + 1}</div>
      <div className="text-sm font-semibold text-slate-50 truncate">
        {slide.title}
      </div>
      <div className="text-xs text-slate-400 truncate">
        {slide.content}
      </div>
    </div>
  );
}
