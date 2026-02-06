import { createClient } from '@supabase/supabase-js'
import type { NextRequest } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

function getTokenFromRequest(request: NextRequest) {
  const authHeader = request.headers.get('authorization') || ''
  if (authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7)
  }
  return authHeader || null
}

export function createAuthedClient(request: NextRequest) {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing Supabase environment variables. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.'
    )
  }

  const token = getTokenFromRequest(request)
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false },
    global: token
      ? {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      : {},
  })
}

export async function getUserAndClient(request: NextRequest) {
  const client = createAuthedClient(request)
  const {
    data: { user },
  } = await client.auth.getUser()
  return { client, user }
}
