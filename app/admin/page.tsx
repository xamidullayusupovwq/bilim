'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Admin() {
  const [courses, setCourses] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const router = useRouter()

  useEffect(() => {
    checkAdmin()
    loadCourses()
  }, [])

  const checkAdmin = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return router.push('/login')
    const { data } = await supabase.from('profiles').select('role').eq('id', user.id).single()
    if (data?.role !== 'admin') router.push('/')
  }

  const loadCourses = async () => {
    const { data } = await supabase.from('courses').select('*')
    setCourses(data || [])
  }

  const addCourse = async () => {
    if (!title) return
    await supabase.from('courses').insert({ title, description })
    setTitle(''); setDescription('')
    loadCourses()
  }

  const deleteCourse = async (id: string) => {
    await supabase.from('courses').delete().eq('id', id)
    loadCourses()
  }

  return (
    <div style={{ padding: 40 }}>
      <Link href="/">← Bosh sahifa</Link>
      <h2>Admin panel</h2>
      <h3>Yangi kurs</h3>
      <input placeholder="Nomi" value={title} onChange={e => setTitle(e.target.value)} /><br/><br/>
      <textarea placeholder="Tavsif" value={description} onChange={e => setDescription(e.target.value)} /><br/><br/>
      <button onClick={addCourse}>Qo'shish</button>
      <h3>Kurslar</h3>
      {courses.map(c => (
        <div key={c.id} style={{ border: '1px solid #ccc', padding: 10, margin: '5px 0' }}>
          {c.title}
          <button onClick={() => deleteCourse(c.id)} style={{ marginLeft: 10 }}>O'chirish</button>
        </div>
      ))}
    </div>
  )
}