'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default function Courses() {
  const [courses, setCourses] = useState<any[]>([])

  useEffect(() => {
    supabase.from('courses').select('*').then(({ data }) => setCourses(data || []))
  }, [])

  return (
    <div style={{ padding: 40 }}>
      <Link href="/">← Bosh sahifa</Link>
      <h2>Kurslar</h2>
      {courses.length === 0 && <p>Hozircha kurslar yo'q</p>}
      {courses.map(c => (
        <div key={c.id} style={{ border: '1px solid #ccc', padding: 15, margin: '10px 0', borderRadius: 8 }}>
          <h3>{c.title}</h3>
          <p>{c.description}</p>
        </div>
      ))}
    </div>
  )
}