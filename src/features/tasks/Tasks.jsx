import { useState, useRef, useEffect } from 'react'
import { Plus, X } from 'lucide-react'
import DashboardFooter from '../dashboard/components/DashboardFooter.jsx'
import TasksTopbar from './components/TasksTopbar.jsx'
import ViewToggle from './components/ViewToggle.jsx'
import KanbanColumn from './components/KanbanBoard.jsx'
import CalendarView from './components/CalendarView.jsx'
import { getTasks, createTask, updateTask, deleteTask } from '../../services/api.js'

const COLUMNS = [
  { id: 'todo', title: 'To Do' },
  { id: 'doing', title: 'Doing' },
  { id: 'done', title: 'Done' },
]

const TAG_OPTIONS = [
  { value: 'RESEARCH', label: 'Research' },
  { value: 'URGENT', label: 'Urgent' },
  { value: 'CODING', label: 'Coding' },
  { value: 'WRITING', label: 'Writing' },
]

const STATUS_OPTIONS = [
  { value: 'todo', label: 'To Do' },
  { value: 'doing', label: 'Doing' },
  { value: 'done', label: 'Done' },
]

const EMPTY_TASK_FORM = {
  title: '',
  tag: 'RESEARCH',
  description: '',
  status: 'todo',
  due_date: '',
  progress: 0,
  attachments_count: 0,
}

function flattenTasks(columns) {
  return Object.values(columns).flat()
}

export default function Tasks() {
  const [activeView, setActiveView] = useState('kanban')
  const [columns, setColumns] = useState({ todo: [], doing: [], done: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [creatingTask, setCreatingTask] = useState(false)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [taskForm, setTaskForm] = useState(EMPTY_TASK_FORM)
  const dragTask = useRef(null)

  useEffect(() => {
    let active = true

    getTasks()
      .then((tasksData) => {
        if (active) setColumns(tasksData)
      })
      .catch((err) => {
        console.error('Failed to load tasks:', err)
        if (active) setError(err.message)
        if (active) setColumns({ todo: [], doing: [], done: [] })
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const handleDragStart = (e, taskId) => {
    const fromCol = Object.keys(columns).find((col) => columns[col].some((t) => t.id === taskId))
    dragTask.current = { id: taskId, fromCol }
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e, toCol) => {
    e.preventDefault()
    if (!dragTask.current) return
    const { id, fromCol } = dragTask.current
    if (fromCol === toCol) return

    const task = columns[fromCol].find((t) => t.id === id)
    if (!task) return
    
    // Update UI immediately
    setColumns((prev) => ({
      ...prev,
      [fromCol]: prev[fromCol].filter((t) => t.id !== id),
      [toCol]: [...prev[toCol], { ...task, status: toCol, active: toCol === 'doing' }],
    }))

    // Save to database
    updateTask(id, { status: toCol })
      .then((updatedTask) => {
        setColumns((prev) => ({
          ...prev,
          [toCol]: prev[toCol].map((item) => (item.id === id ? updatedTask : item)),
        }))
      })
      .catch((err) => {
        console.error('Failed to update task:', err)
        alert('Failed to update task status')
        // Revert UI change on error
        setColumns((prev) => ({
          ...prev,
          [toCol]: prev[toCol].filter((t) => t.id !== id),
          [fromCol]: [...prev[fromCol], task],
        }))
      })

    dragTask.current = null
  }

  const handleTaskFormChange = (field, value) => {
    setTaskForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleOpenCreateTask = () => {
    setTaskForm(EMPTY_TASK_FORM)
    setEditingTask(null)
    setIsCreateOpen(true)
  }

  const handleCloseCreateTask = () => {
    if (creatingTask) return
    setIsCreateOpen(false)
    setEditingTask(null)
  }

  const handleOpenEditTask = (task) => {
    if (task.status === 'done') return

    setEditingTask(task)
    setTaskForm({
      title: task.title ?? '',
      tag: task.tag ?? 'RESEARCH',
      description: task.description ?? '',
      status: task.status ?? 'todo',
      due_date: task.dueDate ?? '',
      progress: task.progress ?? 0,
      attachments_count: task.attachments ?? 0,
    })
    setIsCreateOpen(true)
  }

  const handleDeleteTask = async (task) => {
    if (task.status === 'done') return
    const confirmed = window.confirm(`Delete "${task.title}"?`)
    if (!confirmed) return

    try {
      await deleteTask(task.id)
      setColumns((prev) => ({
        ...prev,
        [task.status]: prev[task.status].filter((item) => item.id !== task.id),
      }))
    } catch (err) {
      console.error('Failed to delete task:', err)
      alert('Failed to delete task: ' + err.message)
    }
  }

  const handleCreateTask = async (e) => {
    e.preventDefault()
    if (!taskForm.title.trim()) return

    setCreatingTask(true)
    try {
      const taskPayload = {
        title: taskForm.title.trim(),
        tag: taskForm.tag,
        description: taskForm.description.trim(),
        status: taskForm.status,
        due_date: taskForm.due_date || null,
        progress: Number(taskForm.progress) || 0,
        attachments_count: Number(taskForm.attachments_count) || 0,
      }

      if (editingTask) {
        const updatedTask = await updateTask(editingTask.id, taskPayload)
        setColumns((prev) => {
          const next = {
            ...prev,
            [editingTask.status]: prev[editingTask.status].filter((item) => item.id !== editingTask.id),
          }

          return {
            ...next,
            [updatedTask.status]: [...next[updatedTask.status], updatedTask],
          }
        })
      } else {
        const newTaskData = await createTask(taskPayload)
        setColumns((prev) => ({
          ...prev,
          [newTaskData.status]: [...prev[newTaskData.status], newTaskData],
        }))
      }

      setIsCreateOpen(false)
      setEditingTask(null)
      setTaskForm(EMPTY_TASK_FORM)
    } catch (err) {
      console.error('Failed to save task:', err)
      alert('Failed to save task: ' + err.message)
    } finally {
      setCreatingTask(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <p className="text-gray-600">Loading tasks...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <p className="text-red-500">Error: {error}</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <TasksTopbar />

      <main className="pt-16 px-6 flex-1 h-screen overflow-y-auto relative flex flex-col">
        <ViewToggle activeView={activeView} onViewChange={setActiveView} />

        <div className="mt-6 flex-1">
          {activeView === 'kanban' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {COLUMNS.map(({ id, title }) => (
                <KanbanColumn
                  key={id}
                  id={id}
                  title={title}
                  tasks={columns[id]}
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onEditTask={handleOpenEditTask}
                  onDeleteTask={handleDeleteTask}
                />
              ))}
            </div>
          ) : (
            <CalendarView events={flattenTasks(columns)} />
          )}
        </div>
      </main>

      <DashboardFooter />

      <button
        onClick={handleOpenCreateTask}
        disabled={creatingTask}
        className="fixed bottom-8 right-8 bg-blue-600 text-white px-6 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3 z-50 font-semibold text-sm disabled:opacity-50"
      >
        <Plus size={18} />
        {creatingTask ? 'Creating...' : 'Create New Task'}
      </button>

      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 px-4 py-6">
          <form
            onSubmit={handleCreateTask}
            className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {editingTask ? 'Edit Task' : 'Create New Task'}
                </h2>
                <p className="text-sm text-gray-400">
                  {editingTask ? 'Update the task details shown on your board.' : 'Fill in the task fields used by your board and calendar.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCloseCreateTask}
                className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                aria-label="Close create task form"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-5 px-6 py-5 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-gray-700">Title</span>
                <input
                  type="text"
                  value={taskForm.title}
                  onChange={(e) => handleTaskFormChange('title', e.target.value)}
                  placeholder="Task title"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500"
                  required
                />
              </label>

              <label>
                <span className="mb-2 block text-sm font-semibold text-gray-700">Tag</span>
                <select
                  value={taskForm.tag}
                  onChange={(e) => handleTaskFormChange('tag', e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500"
                >
                  {TAG_OPTIONS.map((tag) => (
                    <option key={tag.value} value={tag.value}>
                      {tag.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span className="mb-2 block text-sm font-semibold text-gray-700">Status</span>
                <select
                  value={taskForm.status}
                  onChange={(e) => handleTaskFormChange('status', e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-gray-700">Description</span>
                <textarea
                  value={taskForm.description}
                  onChange={(e) => handleTaskFormChange('description', e.target.value)}
                  placeholder="Describe the task..."
                  rows={4}
                  className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500"
                />
              </label>

              <label>
                <span className="mb-2 block text-sm font-semibold text-gray-700">Due Date</span>
                <input
                  type="date"
                  value={taskForm.due_date}
                  onChange={(e) => handleTaskFormChange('due_date', e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500"
                />
              </label>

              <label>
                <span className="mb-2 block text-sm font-semibold text-gray-700">Attachments</span>
                <input
                  type="number"
                  min="0"
                  value={taskForm.attachments_count}
                  onChange={(e) => handleTaskFormChange('attachments_count', e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500"
                />
              </label>

              <label className="sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-gray-700">Progress</span>
                <div className="flex items-center gap-4 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={taskForm.progress}
                    onChange={(e) => handleTaskFormChange('progress', e.target.value)}
                    className="w-full accent-blue-600"
                  />
                  <span className="w-12 text-right text-sm font-semibold text-gray-600">{taskForm.progress}%</span>
                </div>
              </label>
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-200 px-6 py-4">
              <button
                type="button"
                onClick={handleCloseCreateTask}
                disabled={creatingTask}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={creatingTask || !taskForm.title.trim()}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
              >
                {creatingTask ? 'Saving...' : editingTask ? 'Save Changes' : 'Create Task'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
