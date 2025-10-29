'use client'

import { Button } from '@/components/ui/button'
import { useGetSupabaseClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export function LogoutButton() {
  const router = useRouter()
  const getSupabaseClient = useGetSupabaseClient()

  const logout = async () => {
    const supabase = await getSupabaseClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  return <Button onClick={logout}>Logout</Button>
}
