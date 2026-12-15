'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert(error.message)
    else router.push('/')
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Kirish</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><br/><br/>
      <input placeholder="Parol" type="password" value={password} onChange={e => setPassword(e.target.value)} /><br/><br/>
      <button onClick={handleLogin}>Kirish</button>
      <p><Link href="/register">Ro'yxatdan o'tish</Link></p>
    </div>
  )
}