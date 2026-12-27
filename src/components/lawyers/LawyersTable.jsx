
import { Eye } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import StatusBadge from '../common/StatusBadge'
import MembershipBadge from '../common/MembershipBadge'

export default function LawyersTable({ lawyers, loading }) {
  const navigate = useNavigate()
console.log(lawyers)
  if (loading) {
    return <div className="p-10 text-center text-gray-500">Loading lawyers...</div>
  }

  if (!lawyers.length) {
    return <div className="p-10 text-center text-gray-500">No lawyers found.</div>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-4">Lawyer</th>
            <th className="px-5 py-4">CNIC</th>
            <th className="px-5 py-4">APL ID</th>
            <th className="px-5 py-4">Membership</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">WhatsApp No</th>
            <th className="px-5 py-4">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {lawyers.map((lawyer) => (
            <tr key={lawyer.id} className="hover:bg-gray-50">
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  {lawyer.avatar_url ? (
                    <img
                      src={lawyer.avatar_url}
                      alt=""
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white">
                      {lawyer.name?.charAt(0) || '?'}
                    </div>
                  )}

                  <div>
                    <p className="font-semibold text-ink">{lawyer.name}</p>
                    <p className="text-xs text-gray-500">{lawyer.email}</p>
                  </div>
                </div>
              </td>

              <td className="whitespace-nowrap px-5 py-4">{lawyer.cnic_no || '—'}</td>
              <td className="whitespace-nowrap px-5 py-4">{lawyer.apl_id || '—'}</td>
              <td className="px-5 py-4"><MembershipBadge tier={lawyer.membership_tier} /></td>
              <td className="px-5 py-4"><StatusBadge status={lawyer.status} /></td>
              <td className="whitespace-nowrap px-5 py-4">
                {lawyer.whatsapp_number || '—'}
              </td>

              <td className="px-5 py-4">
                <button
                  onClick={() => navigate(`/lawyers/${lawyer.id}`)}
                  className="rounded-lg p-2 text-ink hover:bg-amber-50"
                  title="View details"
                >
                  <Eye size={19} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
