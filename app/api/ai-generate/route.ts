import { getUserAndClient } from '@/lib/supabase-authed'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { client: supabase, user } = await getUserAndClient(request)

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { project_id, prompt, type, model = 'gpt-4' } = await request.json()

    if (!project_id || !prompt || !type) {
      return NextResponse.json(
        { error: 'Project ID, prompt, and type are required' },
        { status: 400 }
      )
    }

    try {
      // Call OpenAI API (using Vercel AI Gateway by default)
      const apiKey = process.env.OPENAI_API_KEY || process.env.AI_GATEWAY_API_KEY
      
      if (!apiKey) {
        return NextResponse.json(
          { error: 'AI API key not configured' },
          { status: 500 }
        )
      }

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: 'system',
              content: getSystemPrompt(type),
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: type === 'code' ? 2000 : 1000,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error?.message || 'OpenAI API error')
      }

      const data = await response.json()
      const generatedText =
        data.choices[0]?.message?.content || 'No response generated'
      const tokensUsed = data.usage?.total_tokens || 0

      // Store generation in database
      const { data: generation, error: dbError } = await supabase
        .from('ai_generations')
        .insert({
          project_id,
          user_id: user.id,
          prompt,
          response: generatedText,
          model,
          type,
          tokens_used: tokensUsed,
        })
        .select()
        .single()

      if (dbError) {
        console.error('Database error:', dbError)
      }

      // Update usage stats
      const today = new Date()
      const monthYear = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`

      await supabase
        .from('usage_stats')
        .upsert({
          user_id: user.id,
          month_year: monthYear,
          ai_requests: 1,
          tokens_used: tokensUsed,
        })

      return NextResponse.json({
        generation: {
          ...generation,
          response: generatedText,
        },
      })
    } catch (error: any) {
      console.error('AI generation error:', error)
      return NextResponse.json(
        { error: error.message || 'Failed to generate content' },
        { status: 500 }
      )
    }
  } catch (error: any) {
    console.error('Authentication error:', error)
    return NextResponse.json({ error: 'Failed to authenticate user' }, { status: 500 })
  }
}

function getSystemPrompt(type: string): string {
  const prompts: Record<string, string> = {
    code: 'You are an expert software developer. Provide clean, well-documented code with best practices. Include comments explaining key sections.',
    design: 'You are a UX/UI design expert. Provide design guidance, layout suggestions, and best practices for creating user interfaces.',
    content: 'You are a professional content writer. Create engaging, clear, and well-structured content. Use proper grammar and formatting.',
    image: 'You are an image generation guide. Describe how to create or what image would work best for the given context.',
  }
  return (
    prompts[type] ||
    'You are a helpful assistant. Provide clear, concise, and useful responses.'
  )
}

export async function GET(request: NextRequest) {
  try {
    const { client: supabase, user } = await getUserAndClient(request)

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get('projectId')

    let query = supabase
      .from('ai_generations')
      .select('*')
      .eq('user_id', user.id)

    if (projectId) {
      query = query.eq('project_id', projectId)
    }

    const { data: generations, error } = await query.order('created_at', {
      ascending: false,
    })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ generations })
  } catch (error: any) {
    console.error('Authentication error:', error)
    return NextResponse.json({ error: 'Failed to authenticate user' }, { status: 500 })
  }
}
