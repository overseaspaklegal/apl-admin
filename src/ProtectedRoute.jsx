
import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { supabase } from './lib/supabase'

export default function ProtectedRoute() {
  const [authorized, setAuthorized] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL?.toLowerCase()

    const checkUser = async (session) => {
      const isAdmin =
        session?.user?.email?.toLowerCase() === adminEmail

      if (session && !isAdmin) {
        await supabase.auth.signOut()
      }

      setAuthorized(isAdmin)
      setLoading(false)
    }

    supabase.auth.getSession().then(({ data }) => {
      checkUser(data.session)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_, session) => {
        const isAdmin =
          session?.user?.email?.toLowerCase() === adminEmail

        setAuthorized(isAdmin)

        if (session && !isAdmin) {
          supabase.auth.signOut()
        }
      }
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>
  }

  return authorized ? <Outlet /> : <Navigate to="/login" replace />
}
