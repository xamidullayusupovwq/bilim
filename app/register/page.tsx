'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const router = useRouter()

  const handleRegister = async () => {
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name: fullName } }
    })
    if (error) alert(error.message)
    else { alert('Tasdiqlash xati yuborildi! Emailingizni tekshiring.'); router.push('/login') }
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Ro'yxatdan o'tish</h2>
      <input placeholder="Ism" value={fullName} onChange={e => setFullName(e.target.value)} /><br/><br/>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><br/><br/>
      <input placeholder="Parol" type="password" value={password} onChange={e => setPassword(e.target.value)} /><br/><br/>
      <button onClick={handleRegister}>Ro'yxatdan o'tish</button>
    </div>
  )
}