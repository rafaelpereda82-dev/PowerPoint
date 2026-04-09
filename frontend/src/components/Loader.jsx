export default function Loader({ label = "Procesando..." }) {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-300">
      <span className="h-3 w-3 rounded-full bg-blue-500 animate-pulse" />
      <span>{label}</span>
    </div>
  );
}
