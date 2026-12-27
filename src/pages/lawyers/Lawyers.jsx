
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchLawyers } from '../../redux/slices/lawyersSlice'
import LawyersFilters from '../../components/lawyers/LawyersFilters'
import LawyersTable from '../../components/lawyers/LawyersTable'
import Pagination from '../../components/common/Pagination'
import { Users } from 'lucide-react'

export default function Lawyers() {
  const dispatch = useDispatch()

  const {
    lawyers,
    totalCount,
    totalPages,
    loading,
    error,
  } = useSelector((state) => state.lawyers)

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [membership, setMembership] = useState('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchLawyers({
        page,
        search,
        status,
        membership,
      }))
    }, 300)

    return () => clearTimeout(timer)
  }, [dispatch, page, search, status, membership])

  const updateFilter = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Lawyers</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage and verify registered lawyers.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Lawyers</p>
              <h2 className="mt-2 text-3xl font-bold text-ink">
                {totalCount}
              </h2>
            </div>
            <Users className="text-gold-dark" size={30} />
          </div>
        </div>
      </div>

      <LawyersFilters
        search={search}
        setSearch={updateFilter(setSearch)}
        status={status}
        setStatus={updateFilter(setStatus)}
        membership={membership}
        setMembership={updateFilter(setMembership)}
      />

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <LawyersTable lawyers={lawyers} loading={loading} />

        {!loading && (
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}
      </div>
    </div>
  )
}
