import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

let _supabaseClient: any = null

function getSupabaseClient() {
  // Check if we have environment variables
  if (!supabaseUrl || !supabaseAnonKey) {
    // Return a dummy object that won't throw at build time
    // but will fail at runtime with a clear message
    return new Proxy(
      {},
      {
        get: () => {
          throw new Error(
            'Supabase client not initialized. Missing environment variables: NEXT_PUBLIC_SUPABASE_URL and/or NEXT_PUBLIC_SUPABASE_ANON_KEY'
          )
        },
      }
    )
  }

  if (!_supabaseClient) {
    _supabaseClient = createClient(supabaseUrl, supabaseAnonKey)
  }

  return _supabaseClient
}

// Lazy supabase client - only initialized when actually used
export const supabase = new Proxy(
  {},
  {
    get: (target, prop) => {
      const client = getSupabaseClient()
      return (client as any)[prop]
    },
  }
) as any

// Server-side client for admin operations
export const createServerClient = async () => {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing Supabase environment variables. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env file on the server.'
    )
  }

  return createClient(supabaseUrl, supabaseAnonKey)
}

// Database types
export interface Profile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  user_id: string
  name: string
  description: string | null
  category: string | null
  created_at: string
  updated_at: string
}

export interface Task {
  id: string
  project_id: string
  user_id: string
  title: string
  description: string | null
  priority: 'low' | 'medium' | 'high'
  status: 'todo' | 'in_progress' | 'done'
  category: string | null
  created_at: string
  updated_at: string
}

export interface Note {
  id: string
  project_id: string
  user_id: string
  title: string
  content: string | null
  tags: string[]
  created_at: string
  updated_at: string
}

export interface AIGeneration {
  id: string
  project_id: string
  user_id: string
  prompt: string
  response: string
  model: string
  type: 'code' | 'design' | 'content' | 'image'
  tokens_used: number
  created_at: string
}

export interface Template {
  id: string
  user_id: string
  name: string
  description: string | null
  content: Record<string, any>
  category: string | null
  is_public: boolean
  created_at: string
  updated_at: string
}

export interface UsageStats {
  id: string
  user_id: string
  month_year: string
  ai_requests: number
  tokens_used: number
  created_at: string
}
