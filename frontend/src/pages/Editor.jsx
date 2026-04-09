import { usePresentationStore } from "../store/presentationStore";
import SlideThumbnail from "../components/SlideThumbnail";
import EditorCanvas from "../components/EditorCanvas";

export default function Editor() {
  const { presentation, selectedSlide, selectSlide } = usePresentationStore();

  if (!presentation)
    return <div className="p-10 text-slate-400">No hay presentación cargada.</div>;

  return (
    <div className="grid grid-cols-[250px,1fr] h-screen">
      {/* Miniaturas */}
      <div className="border-r border-slate-800 p-4 space-y-3 overflow-y-auto">
        {presentation.slides.map((slide, i) => (
          <SlideThumbnail
            key={slide.id}
            slide={slide}
            index={i}
            selected={selectedSlide?.id === slide.id}
            onSelect={() => selectSlide(slide)}
          />
        ))}
      </div>

      {/* Editor */}
      <div className="p-6">
        {selectedSlide ? (
          <EditorCanvas slide={selectedSlide} />
        ) : (
          <div className="text-slate-400">Selecciona una diapositiva.</div>
        )}
      </div>
    </div>
  );
}
