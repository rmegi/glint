import { useState } from 'react'
const glassPanel = 'preview-panel p-3'

const softText = 'preview-copy'

const titleText = 'preview-title'

type Task = { id: string; done: boolean; title: string }

const initialTasks: Task[] = [
  { id: 'spacing', done: true, title: 'Define spacing scale' },
  { id: 'button', done: false, title: 'Finalize button variants' },
  { id: 'docs', done: false, title: 'Publish block documentation' },
]

export const TaskPanelShifters = () => {
  const [tasks, setTasks] = useState(initialTasks)

  const toggleTask = (id: string) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))
  }

  const completedCount = tasks.filter((task) => task.done).length

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Release Checklist</h3>
      <p className={softText}>
        {completedCount}/{tasks.length} tasks complete
      </p>
      <ul className="grid gap-2">
        {tasks.map((task) => (
          <li className={glassPanel} key={task.id}>
            <label className="flex items-center gap-2 text-sm preview-strong">
              <input checked={task.done} onChange={() => toggleTask(task.id)} type="checkbox" />
              <span>{task.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
