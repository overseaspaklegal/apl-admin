function formatDate(value) {
  if (!value) return '—'

  return new Date(value).toLocaleString('en-PK', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function humanize(value) {
  return String(value || '—')
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

export default function PaymentRequestsTable({ requests, loading }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1000px] text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-4">Request</th>
            <th className="px-5 py-4">Lawyer</th>
            <th className="px-5 py-4">Purchase</th>
            <th className="px-5 py-4">Amount</th>
            <th className="px-5 py-4">Points</th>
            <th className="px-5 py-4">Provider</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Date</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {loading ? (
            <tr>
              <td colSpan="8" className="px-5 py-12 text-center text-gray-500">
                Loading payment requests...
              </td>
            </tr>
          ) : requests.length === 0 ? (
            <tr>
              <td colSpan="8" className="px-5 py-12 text-center text-gray-500">
                No payment requests found.
              </td>
            </tr>
          ) : (
            requests.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-5 py-4 font-medium text-ink">
                  {item.id.slice(0, 8)}...
                  <p className="mt-1 text-xs font-normal text-gray-500">
                    {item.provider_reference || 'No provider reference'}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="font-medium text-ink">
                    {item.lawyer?.name || 'Unknown'}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.lawyer?.apl_id || '—'}
                  </p>
                </td>

                <td className="px-5 py-4 text-gray-700">
                  {humanize(item.purchase_type)}
                </td>

                <td className="whitespace-nowrap px-5 py-4 font-semibold text-ink">
                  Rs. {Number(item.amount_pkr || 0).toLocaleString()}
                </td>

                <td className="px-5 py-4 text-gray-700">
                  {item.points_to_credit
                    ? Number(item.points_to_credit).toLocaleString()
                    : '—'}
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {humanize(item.provider)}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      item.status === 'paid'
                        ? 'bg-green-50 text-green-700'
                        : item.status === 'pending'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {humanize(item.status)}
                  </span>
                  {item.verified_at && (
                    <p className="mt-1 text-xs text-gray-500">
                      Verified: {formatDate(item.verified_at)}
                    </p>
                  )}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                  {formatDate(item.created_at)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}