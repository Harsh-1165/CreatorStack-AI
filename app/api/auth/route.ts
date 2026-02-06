import { supabase } from '@/lib/supabase'
import { createClient } from '@supabase/supabase-js'
import { createAuthedClient } from '@/lib/supabase-authed'
import { NextRequest, NextResponse } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

function getServiceClient() {
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error(
      'Missing server env vars: NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY'
    )
  }
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false },
  })
}

export async function POST(request: NextRequest) {
  try {
    const { action, email, password, full_name } = await request.json()

    if (action === 'signup') {
      const serviceClient = getServiceClient()

      const { data: created, error: createError } =
        await serviceClient.auth.admin.createUser({
          email,
          password,
          email_confirm: true,
          user_metadata: { full_name },
        })

      if (createError) {
        return NextResponse.json({ error: createError.message }, { status: 400 })
      }

      // Create profile record (server-only, bypass RLS)
      if (created.user) {
        const { error: profileError } = await serviceClient
          .from('profiles')
          .insert({
            id: created.user.id,
            email,
            full_name,
          })

        if (profileError) {
          return NextResponse.json(
            { error: profileError.message },
            { status: 400 }
          )
        }
      }

      // Sign in to return a session to the client
      const { data: signInData, error: signInError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        })

      if (signInError) {
        return NextResponse.json(
          { error: signInError.message },
          { status: 400 }
        )
      }

      return NextResponse.json(
        { user: signInData.user, session: signInData.session },
        { status: 201 }
      )
    }

    if (action === 'signin') {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 })
      }

      return NextResponse.json({ user: data.user, session: data.session })
    }

    if (action === 'logout') {
      const authed = createAuthedClient(request)
      const { error } = await authed.auth.signOut()
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 })
      }
      return NextResponse.json({ success: true })
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    )
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const authed = createAuthedClient(request)
  const {
    data: { user },
  } = await authed.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: profile, error } = await authed
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ user, profile })
}
