import { useState } from "react";
import { api } from "../api/client";
import SlideCard from "../components/SlideCard";
import Loader from "../components/Loader";

export default function Generator() {
  const [topic, setTopic] = useState("");
  const [slidesCount, setSlidesCount] = useState(7);
  const [tone, setTone] = useState("corporate");
  const [theme, setTheme] = useState("modern");
  const [loading, setLoading] = useState(false);
  const [presentation, setPresentation] = useState(null);

  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError("Por favor ingresa un tema");
      return;
    }
    setLoading(true);
    setError(null);
    console.log("Generando presentación...", { topic, slides_count: Number(slidesCount), tone, theme });
    try {
      const { data } = await api.post("/api/presentations/generate", {
        topic,
        slides_count: Number(slidesCount),
        tone,
        theme,
      });
      console.log("Respuesta:", data);
      setPresentation(data);
    } catch (err) {
      console.error("Error:", err);
      setError(err.response?.data?.detail || err.message || "Error al generar");
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    if (!presentation) return;
    const { data } = await api.post(
      "/api/presentations/export",
      presentation,
      { responseType: "blob" }
    );

    const url = window.URL.createObjectURL(new Blob([data]));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${presentation.title || "presentation"}.pptx`;
    a.click();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-50">
            AI Presentations Studio
          </h1>
          <span className="text-xs text-slate-400">
            Backend: AI Presentations API PRO
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[1.1fr,1.4fr] gap-8">
        {/* Panel de control */}
        <section className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-2 text-slate-50">
              Configuración
            </h2>
            <p className="text-sm text-slate-400">
              Define el tema, tono y estilo visual de tu presentación.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Tema de la presentación
              </label>
              <input
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ej: Inteligencia Artificial en Marketing"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">
                  Número de diapositivas
                </label>
                <input
                  type="number"
                  min={3}
                  max={25}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-50 text-sm"
                  value={slidesCount}
                  onChange={(e) => setSlidesCount(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-1">
                  Tono
                </label>
                <select
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-50 text-sm"
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                >
                  <option value="corporate">Corporativo</option>
                  <option value="educational">Educativo</option>
                  <option value="marketing">Marketing</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Tema visual
              </label>
              <select
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-50 text-sm"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
                <option value="modern">Moderno</option>
                <option value="minimal">Minimalista</option>
                <option value="vibrant">Vibrante</option>
                <option value="elegant">Elegante</option>
                <option value="nature">Naturaleza</option>
              </select>
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-sm text-red-400">
                {error}
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleGenerate}
                disabled={loading}
                className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-sm font-medium text-white transition"
              >
                {loading ? "Generando..." : "Generar presentación"}
              </button>

              {loading && <Loader label="Hablando con la IA..." />}
            </div>
          </div>
        </section>

        {/* Vista previa */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-50">
              Vista previa
            </h2>
            {presentation && (
              <button
                onClick={handleExport}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-medium text-white transition"
              >
                Descargar PPTX
              </button>
            )}
          </div>

          {!presentation && (
            <div className="h-full border border-dashed border-slate-700 rounded-xl flex items-center justify-center text-slate-500 text-sm">
              Genera una presentación para ver las diapositivas aquí.
            </div>
          )}

          {presentation && (
            <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
              <div className="text-xs text-slate-400">
                {presentation.slides.length} diapositivas generadas para:{" "}
                <span className="text-slate-200 font-medium">
                  {presentation.topic}
                </span>
              </div>

              {presentation.slides.map((slide) => (
                <SlideCard key={slide.id} slide={slide} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
