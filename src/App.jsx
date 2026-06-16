import { useState, useEffect, useCallback } from 'react'
import { getTasks, createTask, updateTask, deleteTask } from './api/tasks.js'
import { useAuth } from './context/AuthContext.jsx'
import AuthPage from './pages/AuthPage.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import EditModal from './components/EditModal.jsx'

export default function App() {
  const { isLoggedIn, user, logout } = useAuth()

  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editingTask, setEditingTask] = useState(null)
  const [page, setPage] = useState(0)
  const [sortBy, setSortBy] = useState('default')
  const [filterBy, setFilterBy] = useState('all')

  const fetchTasks = useCallback(async () => {
    try {
      setError(null)
      const data = await getTasks()
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (isLoggedIn) {
      setLoading(true)
      fetchTasks()
    }
  }, [isLoggedIn, fetchTasks])

  if (!isLoggedIn) return <AuthPage />

  const handleAdd = async (taskData) => {
    const newTask = await createTask(taskData)
    setTasks((prev) => [newTask, ...prev])
    setPage(0)
  }

  const handleUpdate = async (id, updates) => {
    const updated = await updateTask(id, updates)
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)))
  }

  const handleToggle = async (id, completed) => {
    const task = tasks.find((t) => t.id === id)
    if (!task) return
    await handleUpdate(id, { ...task, completed })
  }

  const handleDelete = async (id) => {
    await deleteTask(id)
    setTasks((prev) => prev.filter((t) => t.id !== id))
    setPage(0)
  }

  const completedCount = tasks.filter((t) => t.completed).length

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Task Manager</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              {completedCount}/{tasks.length} completed
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-700">{user?.name}</p>
              <p className="text-xs text-gray-400">{user?.email}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
              {user?.name?.[0]?.toUpperCase() ?? '?'}
            </div>
            <button
              onClick={logout}
              className="text-xs border border-gray-300 text-gray-600 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>


      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <TaskForm onAdd={handleAdd} />

        {loading && (
          <div className="text-center py-12 text-gray-400 text-sm">Loading tasks…</div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm flex items-center justify-between">
            <span>{error}</span>
            <button
              onClick={fetchTasks}
              className="ml-4 underline text-red-600 hover:text-red-800 text-xs"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <TaskList
            tasks={tasks}
            onDelete={handleDelete}
            onEdit={setEditingTask}
            onToggle={handleToggle}
            page={page}
            setPage={setPage}
            sortBy={sortBy}
            setSortBy={setSortBy}
            filterBy={filterBy}
            setFilterBy={setFilterBy}
          />
        )}
      </main>

      {editingTask && (
        <EditModal
          task={editingTask}
          onSave={handleUpdate}
          onClose={() => setEditingTask(null)}
        />
      )}
    </div>
  )
}
