export default function TaskItem({ task, onDelete, onEdit, onToggle }) {
  // single task item
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border p-4 flex flex-col gap-2 transition-all ${
        task.completed ? 'border-green-200 bg-green-50/40' : 'border-gray-200'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id, !task.completed)}
            className="mt-1 w-4 h-4 accent-blue-500 shrink-0 cursor-pointer"
          />
          <div className="min-w-0">
            <h3
              className={`font-medium text-gray-800 break-words ${
                task.completed ? 'line-through text-gray-400' : ''
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-gray-500 mt-0.5 break-words">{task.description}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              task.completed
                ? 'bg-green-100 text-green-700'
                : 'bg-yellow-100 text-yellow-700'
            }`}
          >
            {task.completed ? 'Done' : 'Pending'}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-1">
        <span className="text-xs text-gray-400">ID: {String(task.id ?? task._id ?? '').slice(0, 8)}…</span>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(task)}
            className="text-xs px-3 py-1 rounded-lg border border-blue-300 text-blue-600 hover:bg-blue-50 transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="text-xs px-3 py-1 rounded-lg border border-red-300 text-red-600 hover:bg-red-50 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
