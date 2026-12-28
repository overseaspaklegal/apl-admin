export default function TransactionsFilters({
  tab,
  search,
  setSearch,
  type,
  setType,
  source,
  setSource,
  status,
  setStatus,
  provider,
  setProvider,
  purchaseType,
  setPurchaseType,
}) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="mb-4 flex flex-wrap gap-2 border-b border-gray-100 pb-4">
        <button
          onClick={() => tab.setTab('transactions')}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            tab.value === 'transactions'
              ? 'bg-ink text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Transactions
        </button>

        <button
          onClick={() => tab.setTab('payments')}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            tab.value === 'payments'
              ? 'bg-ink text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Payment Requests
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={
            tab.value === 'transactions'
              ? 'Search description or transaction ID...'
              : 'Search payment reference or ID...'
          }
          className="min-w-0 rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gold"
        />

        {tab.value === 'transactions' ? (
          <>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gold"
            >
              <option value="all">All Types</option>
              <option value="credit">Credit</option>
              <option value="debit">Debit</option>
            </select>

            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gold"
            >
              <option value="all">All Sources</option>
              <option value="points_purchase">Points Purchase</option>
              <option value="lead_claim">Lead Claim</option>
            </select>
          </>
        ) : (
          <>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gold"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
            </select>

            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gold"
            >
              <option value="all">All Providers</option>
              <option value="safepay">Safepay</option>
            </select>

            <select
              value={purchaseType}
              onChange={(e) => setPurchaseType(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gold"
            >
              <option value="all">All Purchases</option>
              <option value="points">Points</option>
              <option value="gold">Gold Membership</option>
            </select>
          </>
        )}
      </div>
    </div>
  )
}