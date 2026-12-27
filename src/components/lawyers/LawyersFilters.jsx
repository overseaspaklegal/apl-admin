
import { Search } from 'lucide-react'

export default function LawyersFilters({
  search,
  setSearch,
  status,
  setStatus,
  membership,
  setMembership,
}) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={18} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or APL ID..."
          className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-3 outline-none focus:border-gold"
        />
      </div>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 outline-none focus:border-gold"
      >
        <option value="all">All Statuses</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
        <option value="dropped">Dropped</option>
      </select>

      <select
        value={membership}
        onChange={(e) => setMembership(e.target.value)}
        className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 outline-none focus:border-gold"
      >
        <option value="all">All Memberships</option>
        <option value="free">Free</option>
        <option value="basic">Basic</option>
        <option value="silver">Silver</option>
        <option value="gold">Gold</option>
      </select>
    </div>
  )
}
