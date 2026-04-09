export default function ThemePreview({ theme, selected, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer p-4 rounded-xl border ${
        selected ? "border-blue-500" : "border-slate-700"
      } bg-slate-900 hover:bg-slate-800 transition`}
    >
      <div
        className="h-20 rounded-lg mb-2"
        style={{
          background: theme.background === "gradient"
            ? `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` 
            : theme.secondary
        }}
      />
      <div className="text-sm text-slate-200 font-semibold">
        {theme.name}
      </div>
    </div>
  );
}
