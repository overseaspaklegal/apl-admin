
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Users, Receipt, UserRoundSearch, LogOut } from 'lucide-react'
import { supabase } from './lib/supabase'

export default function AdminLayout() {
  const navigate = useNavigate()

  const logout = async () => {
    await supabase.auth.signOut()
    navigate('/login', { replace: true })
  }

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 transition ${isActive
      ? 'bg-gold text-ink font-semibold'
      : 'text-gray-300 hover:bg-white/10'
    }`

  return (
    <div className="min-h-screen bg-cream md:flex">
      <aside className="w-full bg-ink p-5 text-white md:min-h-screen md:w-64">
        <h1 className="mb-10 px-3 text-2xl font-bold">
          APL <span className="text-gold">Admin</span>
        </h1>

        <nav className="space-y-2">
          <NavLink to="/" end className={linkClass}>
            <LayoutDashboard size={19} /> Dashboard
          </NavLink>

          <NavLink to="/lawyers" className={linkClass}>
            <Users size={19} /> Lawyers
          </NavLink>

          <NavLink to="/leads" className={linkClass}>
            <UserRoundSearch size={19} /> Leads
          </NavLink>

          <NavLink to="/transactions" className={linkClass}>
            <Receipt size={19} /> Transactions
          </NavLink>

        </nav>

        <button
          onClick={logout}
          className="mt-10 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-white/10"
        >
          <LogOut size={19} /> Logout
        </button>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="border-b border-gray-200 bg-white px-6 py-5">
          <h2 className="font-semibold text-ink">Administration</h2>
        </header>

        <div className="p-5 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
