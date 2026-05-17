import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

export default async function TestPage() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  // Try to fetch something (e.g., from a table named 'todos' if it exists, 
  // or just check session to verify connection)
  const { data: todos, error } = await supabase.from('todos').select()

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Supabase Connection Test</h1>
      {error ? (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg">
          Error: {error.message} (This is normal if the 'todos' table doesn't exist yet)
        </div>
      ) : (
        <ul className="list-disc ml-5">
          {todos?.length === 0 && <p>Connection successful! (Table 'todos' is empty)</p>}
          {todos?.map((todo: any) => (
            <li key={todo.id}>{todo.name}</li>
          ))}
        </ul>
      )}
      
      <div className="mt-8 p-4 bg-brand-50 text-brand-700 rounded-lg">
        <p className="font-bold">Next Steps:</p>
        <ul className="list-disc ml-5 mt-2">
          <li>Set up Database Tables (Profiles, Lessons, etc.)</li>
          <li>Implement Auth in Login/Signup pages</li>
        </ul>
      </div>
    </div>
  )
}
