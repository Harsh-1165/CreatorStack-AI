'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { Project } from '@/lib/supabase'
import { authedFetch } from '@/lib/api'

export function ContentZone({ project }: { project: Project }) {
  const [prompt, setPrompt] = useState('')
  const [generating, setGenerating] = useState(false)
  const [output, setOutput] = useState('')
  const [history, setHistory] = useState<Array<{ prompt: string; response: string }>>([])

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setGenerating(true)
    try {
      const response = await authedFetch('/api/ai-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project_id: project.id,
          prompt,
          type: 'content',
        }),
      })

      const data = await response.json()
      if (data.generation) {
        setOutput(data.generation.response)
        setHistory([
          { prompt, response: data.generation.response },
          ...history,
        ])
        setPrompt('')
      }
    } catch (error) {
      console.error('Failed to generate:', error)
      setOutput('Error generating content')
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Content Zone - Blog, Copy & Writing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Describe the content you want (e.g., 'Write a blog post about AI in web development')"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
          />
          <Button
            onClick={handleGenerate}
            disabled={generating || !prompt.trim()}
            className="w-full"
          >
            {generating ? 'Generating Content...' : 'Generate Content'}
          </Button>
        </CardContent>
      </Card>

      {output && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Generated Content</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted p-4 rounded whitespace-pre-wrap text-sm max-h-96 overflow-y-auto">
              {output}
            </div>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="outline">
                Copy
              </Button>
              <Button size="sm" variant="outline">
                Save
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {history.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Generation History</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {history.map((item, idx) => (
              <div key={idx} className="border-b pb-4 last:border-b-0">
                <p className="font-semibold text-sm mb-2">{item.prompt}</p>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {item.response}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
