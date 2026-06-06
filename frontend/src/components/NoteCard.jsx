const colors = [
  "from-violet-500/20 to-purple-500/20 border-violet-500/30",
  "from-indigo-500/20 to-blue-500/20 border-indigo-500/30",
  "from-pink-500/20 to-rose-500/20 border-pink-500/30",
  "from-emerald-500/20 to-teal-500/20 border-emerald-500/30",
  "from-amber-500/20 to-orange-500/20 border-amber-500/30",
  "from-cyan-500/20 to-sky-500/20 border-cyan-500/30",
];

const getColor = (id) => colors[id.charCodeAt(id.length - 1) % colors.length];

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default function NoteCard({ note, onEdit, onDelete }) {
  const gradient = getColor(note._id);

  return (
    <div
      className={`group relative bg-gradient-to-br ${gradient} border rounded-2xl p-5 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-indigo-500/10 cursor-pointer`}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/5" />

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-white font-semibold text-lg leading-tight line-clamp-2 flex-1">
          {note.title}
        </h3>
        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200 shrink-0">
          <button
            id={`edit-note-${note._id}`}
            onClick={() => onEdit(note)}
            className="p-2 rounded-xl bg-white/10 hover:bg-indigo-500/40 text-white/70 hover:text-white transition-all duration-200"
            title="Edit note"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            id={`delete-note-${note._id}`}
            onClick={() => onDelete(note._id)}
            className="p-2 rounded-xl bg-white/10 hover:bg-red-500/40 text-white/70 hover:text-red-300 transition-all duration-200"
            title="Delete note"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <p className="text-white/60 text-sm leading-relaxed line-clamp-4">{note.content}</p>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-white/40 text-xs">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        {formatDate(note.updatedAt)}
      </div>
    </div>
  );
}
