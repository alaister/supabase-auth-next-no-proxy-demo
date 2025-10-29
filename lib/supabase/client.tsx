'use client'

import { createBrowserClient } from '@supabase/ssr'
import { createStorageFromOptions } from '@supabase/ssr/dist/main/cookies'
import type { Session } from '@supabase/supabase-js'
import { createContext, use, useCallback, useContext, useState } from 'react'

async function createClient(initialSessionPromise: Promise<Session | null>) {
  if (typeof window === 'undefined') {
    return null as never
  }

  const initialSession = await initialSessionPromise

  const { storage } = createStorageFromOptions(
    { cookieEncoding: 'base64url' },
    false
  )

  // Set the initial session from the server
  storage.setItem('sb-next-demo', JSON.stringify(initialSession))

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      auth: {
        storageKey: 'sb-next-demo',
        storage,
      },
    }
  )
}

const SupabaseClientContext = createContext<ReturnType<
  typeof createClient
> | null>(null)

export function SupabaseClientProvider({
  children,
  sessionPromise,
}: {
  children: React.ReactNode
  sessionPromise: Promise<Session | null>
}) {
  // useState is used to ensure createClient is only called once
  const [supabaseClientPromise] = useState(() => createClient(sessionPromise))

  return (
    <SupabaseClientContext.Provider value={supabaseClientPromise}>
      {children}
    </SupabaseClientContext.Provider>
  )
}

export function useGetSupabaseClient() {
  const context = useContext(SupabaseClientContext)
  if (!context) {
    throw new Error(
      'useSupabaseClient must be used within a SupabaseClientProvider'
    )
  }

  return useCallback(() => context, [context])
}

export function useSupabaseClient() {
  const context = useContext(SupabaseClientContext)
  if (!context) {
    throw new Error(
      'useSupabaseClient must be used within a SupabaseClientProvider'
    )
  }

  return use(context)
}
