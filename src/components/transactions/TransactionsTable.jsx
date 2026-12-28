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

export default function TransactionsTable({ transactions, loading }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[950px] text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-4">Transaction</th>
            <th className="px-5 py-4">Lawyer</th>
            <th className="px-5 py-4">Type</th>
            <th className="px-5 py-4">Points</th>
            <th className="px-5 py-4">Balance After</th>
            <th className="px-5 py-4">Source</th>
            <th className="px-5 py-4">Date</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {loading ? (
            <tr>
              <td colSpan="7" className="px-5 py-12 text-center text-gray-500">
                Loading transactions...
              </td>
            </tr>
          ) : transactions.length === 0 ? (
            <tr>
              <td colSpan="7" className="px-5 py-12 text-center text-gray-500">
                No transactions found.
              </td>
            </tr>
          ) : (
            transactions.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-5 py-4">
                  <p className="font-medium text-ink">
                    {item.id.slice(0, 8)}...
                  </p>
                  <p className="mt-1 max-w-[180px] truncate text-xs text-gray-500">
                    {item.description || '—'}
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

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      item.transaction_type === 'credit'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-red-50 text-red-600'
                    }`}
                  >
                    {humanize(item.transaction_type)}
                  </span>
                </td>

                <td className="px-5 py-4 font-semibold text-ink">
                  {item.transaction_type === 'credit' ? '+' : '-'}
                  {Number(item.points || 0).toLocaleString()}
                </td>

                <td className="px-5 py-4 text-gray-700">
                  {Number(item.balance_after || 0).toLocaleString()}
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {humanize(item.source)}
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