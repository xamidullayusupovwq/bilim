'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [role, setRole] = useState<string>('')

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      setUser(data.user)
      if (data.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single()
        setRole(profile?.role || 'user')
      }
    })
  }, [])

  return (
    <main style={{ padding: 40 }}>
      <h1>Informatika ta'lim platformasi</h1>
      {user ? (
        <>
          <p>Salom, {user.email} ({role})</p>
          <Link href="/courses">Kurslar</Link>{' | '}
          {role === 'admin' && <><Link href="/admin">Admin panel</Link>{' | '}</>}
          <button onClick={() => supabase.auth.signOut().then(() => location.reload())}>
            Chiqish
          </button>
        </>
      ) : (
        <>
          <Link href="/login">Kirish</Link>{' | '}
          <Link href="/register">Ro'yxatdan o'tish</Link>
        </>
      )}
    </main>
  )
}