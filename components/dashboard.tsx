'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DevZone } from './zones/dev-zone'
import { DesignZone } from './zones/design-zone'
import { ContentZone } from './zones/content-zone'
import { Workspace } from './workspace'
import type { Project } from '@/lib/supabase'
import { authedFetch } from '@/lib/api'

export function Dashboard({ user }: { user: any }) {
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [newProjectName, setNewProjectName] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await authedFetch('/api/projects')
      const data = await response.json()
      if (data.projects) {
        setProjects(data.projects)
        if (data.projects.length > 0) {
          setSelectedProject(data.projects[0])
        }
      }
    } catch (error) {
      console.error('Failed to fetch projects:', error)
    }
  }

  const handleCreateProject = async () => {
    if (!newProjectName.trim()) return

    setLoading(true)
    try {
      const response = await authedFetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newProjectName,
          description: 'New project',
        }),
      })

      const data = await response.json()
      if (data.project) {
        setProjects([data.project, ...projects])
        setSelectedProject(data.project)
        setNewProjectName('')
      }
    } catch (error) {
      console.error('Failed to create project:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Projects</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Project name"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                />
                <Button
                  onClick={handleCreateProject}
                  disabled={loading || !newProjectName.trim()}
                  size="sm"
                >
                  {loading ? '...' : '+'}
                </Button>
              </div>

              <div className="space-y-2">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className={`w-full text-left p-2 rounded text-sm transition-colors ${
                      selectedProject?.id === project.id
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-secondary'
                    }`}
                  >
                    {project.name}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">User Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>
                <span className="font-semibold">Email:</span> {user?.email}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="w-full bg-transparent"
                onClick={() => {
                  authedFetch('/api/auth', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ action: 'logout' }),
                  })
                  window.location.reload()
                }}
              >
                Logout
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="md:col-span-3">
          {selectedProject ? (
            <Tabs defaultValue="dev" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="dev">Dev</TabsTrigger>
                <TabsTrigger value="design">Design</TabsTrigger>
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="workspace">Workspace</TabsTrigger>
              </TabsList>

              <TabsContent value="dev">
                <DevZone project={selectedProject} />
              </TabsContent>

              <TabsContent value="design">
                <DesignZone project={selectedProject} />
              </TabsContent>

              <TabsContent value="content">
                <ContentZone project={selectedProject} />
              </TabsContent>

              <TabsContent value="workspace">
                <Workspace project={selectedProject} />
              </TabsContent>
            </Tabs>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground">
                  Create a project to get started
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
