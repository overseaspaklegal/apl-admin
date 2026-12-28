
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Users,
  Globe,
  UserCheck,
  UserX,
  CalendarDays,
  Search,
  RefreshCw,
} from 'lucide-react'
import { fetchLeads } from '../../redux/slices/leadsSlice'

const StatCard = ({ title, value, icon: Icon }) => (
  <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h2 className="mt-2 text-2xl font-bold text-ink">
          {Number(value || 0).toLocaleString()}
        </h2>
      </div>
      <Icon size={27} className="text-gold-dark" />
    </div>
  </div>
)

const formatDate = (value) => {
  if (!value) return '—'

  return new Date(value).toLocaleString('en-PK', {
    timeZone: 'Asia/Karachi',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function Leads() {
  const dispatch = useDispatch()

  const {
    leads,
    totalCount,
    totalPages,
    stats,
    loading,
    error,
  } = useSelector((state) => state.leads)

  const [source, setSource] = useState('clients')
  const [search, setSearch] = useState('')
  const [assignment, setAssignment] = useState('all')
  const [period, setPeriod] = useState('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchLeads({
        page,
        source,
        search,
        assignment,
        period,
      }))
    }, 300)

    return () => clearTimeout(timer)
  }, [dispatch, page, source, search, assignment, period])

  const updateFilter = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  const refresh = () => {
    dispatch(fetchLeads({
      page,
      source,
      search,
      assignment,
      period,
    }))
  }

  const currentLeads = leads || []

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink">Leads</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage client and Facebook leads.
          </p>
        </div>

        <button
          onClick={refresh}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-ink hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Client Leads"
          value={stats.clientTotal}
          icon={Users}
        />
        <StatCard
          title="Facebook Leads"
          value={stats.facebookTotal}
          icon={Globe}
        />
        <StatCard
          title="Assigned Leads"
          value={stats.assignedTotal}
          icon={UserCheck}
        />
        <StatCard
          title="Unclaimed Leads"
          value={stats.unclaimedTotal}
          icon={UserX}
        />
      </div>

      {/* TIME STATISTICS */}
      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <CalendarDays size={19} className="text-gold-dark" />
          <h2 className="font-semibold text-ink">Lead Activity</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Today</p>
            <h3 className="mt-1 text-2xl font-bold text-ink">
              {Number(stats.todayTotal || 0).toLocaleString()}
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Facebook: {Number(stats.todayFacebook || 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">This Week</p>
            <h3 className="mt-1 text-2xl font-bold text-ink">
              {Number(stats.weekTotal || 0).toLocaleString()}
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Facebook: {Number(stats.weekFacebook || 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">This Month</p>
            <h3 className="mt-1 text-2xl font-bold text-ink">
              {Number(stats.monthTotal || 0).toLocaleString()}
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Facebook: {Number(stats.monthFacebook || 0).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* SOURCE TABS */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => updateFilter(setSource)('clients')}
          className={`flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${
            source === 'clients'
              ? 'bg-ink text-white'
              : 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Users size={17} />
          Client Leads
          <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs">
            {stats.clientTotal || 0}
          </span>
        </button>

        <button
          onClick={() => updateFilter(setSource)('facebook_leads')}
          className={`flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${
            source === 'facebook_leads'
              ? 'bg-ink text-white'
              : 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Globe size={17} />
          Facebook Leads
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
            {stats.facebookTotal || 0}
          </span>
        </button>
      </div>

      {/* FILTERS */}
      <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">

          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => updateFilter(setSearch)(e.target.value)}
              placeholder="Search name, phone, city..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-gold"
            />
          </div>

          <select
            value={assignment}
            onChange={(e) => updateFilter(setAssignment)(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-gold"
          >
            <option value="all">All Assignments</option>
            <option value="assigned">Assigned</option>
            <option value="unclaimed">Unclaimed</option>
          </select>

          <select
            value={period}
            onChange={(e) => updateFilter(setPeriod)(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-gold"
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>

          <div className="flex items-center rounded-lg bg-gray-50 px-3 text-sm text-gray-500">
            {totalCount.toLocaleString()} records found
          </div>

        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-ink">
              {source === 'clients' ? 'Client Leads' : 'Facebook Leads'}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Showing {currentLeads.length} of {totalCount} leads
            </p>
          </div>
        </div>

        {error && (
          <div className="m-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Lead</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">City</th>
                <th className="px-5 py-4">Category</th>
                {source === 'facebook_leads' && (
                  <th className="px-5 py-4">Facebook Lead ID</th>
                )}
                <th className="px-5 py-4">Assigned Lawyer</th>
                <th className="px-5 py-4">Assignment</th>
                <th className="px-5 py-4">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {loading && (
                <tr>
                  <td
                    colSpan={source === 'facebook_leads' ? 8 : 7}
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    Loading leads...
                  </td>
                </tr>
              )}

              {!loading && currentLeads.length === 0 && (
                <tr>
                  <td
                    colSpan={source === 'facebook_leads' ? 8 : 7}
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No leads found.
                  </td>
                </tr>
              )}

              {!loading && currentLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50">

                  <td className="px-5 py-4">
                    <p className="font-semibold text-ink">
                      {lead.name || 'Unknown'}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {lead.id?.slice(0, 8)}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {lead.phone || '—'}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {lead.city || '—'}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {lead.category || '—'}
                  </td>

                  {source === 'facebook_leads' && (
                    <td className="px-5 py-4 text-xs text-gray-500">
                      {lead.lead_id || '—'}
                    </td>
                  )}

                  <td className="px-5 py-4">
                    {lead.lawyer ? (
                      <>
                        <p className="font-medium text-ink">
                          {lead.lawyer.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {lead.lawyer.apl_id || '—'}
                        </p>
                      </>
                    ) : (
                      <span className="text-gray-400">Not assigned</span>
                    )}
                  </td>

                  <td className="px-5 py-4">
                    {lead.assigned_lawyer_id ? (
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                        Assigned
                      </span>
                    ) : (
                      <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                        Unclaimed
                      </span>
                    )}
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap text-xs text-gray-500">
                    {formatDate(lead.created_at)}
                  </td>

                </tr>
              ))}

            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-5 py-4">
            <p className="text-sm text-gray-500">
              Page {page} of {totalPages}
            </p>

            <div className="flex gap-2">
              <button
                disabled={page <= 1 || loading}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={page >= totalPages || loading}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
