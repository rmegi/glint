import { useState } from 'react'
const glassPanel =
  'rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]'

const softText = 'text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

type Task = { id: string; done: boolean; title: string }

const initialTasks: Task[] = [
  { id: 'spacing', done: true, title: 'Define spacing scale' },
  { id: 'button', done: false, title: 'Finalize button variants' },
  { id: 'docs', done: false, title: 'Publish block documentation' },
]

export const TaskPanelPreview = () => {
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
            <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
              <input checked={task.done} onChange={() => toggleTask(task.id)} type="checkbox" />
              <span>{task.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
