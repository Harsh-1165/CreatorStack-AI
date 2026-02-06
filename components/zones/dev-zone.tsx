'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Project, Task } from '@/lib/supabase'
import { authedFetch } from '@/lib/api'

export function DevZone({ project }: { project: Project }) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState('')
  const [newDescription, setNewDescription] = useState('')
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchTasks()
  }, [project.id])

  const fetchTasks = async () => {
    try {
      const response = await authedFetch(`/api/tasks?projectId=${project.id}`)
      const data = await response.json()
      if (data.tasks) {
        setTasks(data.tasks.filter((t: Task) => t.category === 'dev' || !t.category))
      }
    } catch (error) {
      console.error('Failed to fetch tasks:', error)
    }
  }

  const handleAddTask = async () => {
    if (!newTask.trim()) return

    setLoading(true)
    try {
      const response = await authedFetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project_id: project.id,
          title: newTask,
          description: newDescription,
          priority: newPriority,
          category: 'dev',
        }),
      })

      const data = await response.json()
      if (data.task) {
        setTasks([data.task, ...tasks])
        setNewTask('')
        setNewDescription('')
        setNewPriority('medium')
      }
    } catch (error) {
      console.error('Failed to add task:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateTask = async (
    taskId: string,
    status: string
  ) => {
    try {
      const task = tasks.find((t) => t.id === taskId)
      if (!task) return

      const response = await authedFetch('/api/tasks', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: taskId,
          status,
          title: task.title,
          description: task.description,
        }),
      })

      const data = await response.json()
      if (data.task) {
        setTasks(tasks.map((t) => (t.id === taskId ? data.task : t)))
      }
    } catch (error) {
      console.error('Failed to update task:', error)
    }
  }

  const handleDeleteTask = async (taskId: string) => {
    try {
      await authedFetch(`/api/tasks`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: taskId }),
      })
      setTasks(tasks.filter((t) => t.id !== taskId))
    } catch (error) {
      console.error('Failed to delete task:', error)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Dev Zone - Code & Development</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Input
              placeholder="Task title (e.g., Build API endpoint)"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
            />
            <Textarea
              placeholder="Description"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              rows={3}
            />
            <Button
              onClick={handleAddTask}
              disabled={loading || !newTask.trim()}
              className="w-full"
            >
              {loading ? 'Adding...' : 'Add Dev Task'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        {['todo', 'in_progress', 'done'].map((status) => (
          <div key={status} className="space-y-2">
            <h3 className="font-semibold text-sm capitalize">
              {status.replace('_', ' ')}
            </h3>
            <div className="space-y-2">
              {tasks
                .filter((t) => t.status === status)
                .map((task) => (
                  <Card
                    key={task.id}
                    className="p-3 cursor-move hover:bg-secondary transition-colors"
                  >
                    <p className="text-sm font-medium">{task.title}</p>
                    {task.description && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {task.description}
                      </p>
                    )}
                    <div className="flex gap-2 mt-2">
                      {status !== 'todo' && (
                        <button
                          onClick={() =>
                            handleUpdateTask(
                              task.id,
                              status === 'in_progress' ? 'todo' : 'in_progress'
                            )
                          }
                          className="text-xs px-2 py-1 rounded bg-primary text-primary-foreground hover:opacity-80"
                        >
                          ← Back
                        </button>
                      )}
                      {status !== 'done' && (
                        <button
                          onClick={() =>
                            handleUpdateTask(
                              task.id,
                              status === 'todo' ? 'in_progress' : 'done'
                            )
                          }
                          className="text-xs px-2 py-1 rounded bg-primary text-primary-foreground hover:opacity-80"
                        >
                          Next →
                        </button>
                      )}
                    </div>
                  </Card>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
