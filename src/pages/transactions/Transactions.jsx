import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchTransactions,
  fetchPaymentRequests,
} from '../../redux/slices/transactionsSlice'
import TransactionsFilters from '../../components/transactions/TransactionsFilters'
import TransactionsTable from '../../components/transactions/TransactionsTable'
import PaymentRequestsTable from '../../components/transactions/PaymentRequestsTable'
import Pagination from '../../components/common/Pagination'
import {
  Receipt,
  Wallet,
  Coins,
  Clock,
  Download,
} from 'lucide-react'

function StatCard({ title, value, icon: Icon, subtitle }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="mt-2 text-2xl font-bold text-ink">
            {value}
          </h2>
          {subtitle && (
            <p className="mt-1 text-xs text-gray-400">{subtitle}</p>
          )}
        </div>
        <Icon className="text-gold-dark" size={28} />
      </div>
    </div>
  )
}

function exportCSV(rows, filename) {
  if (!rows.length) return

  const headers = Object.keys(rows[0])
  const escapeCSV = (value) => {
    const text = String(value ?? '')
    return `"${text.replaceAll('"', '""')}"`
  }

  const content = [
    headers.map(escapeCSV).join(','),
    ...rows.map((row) =>
      headers.map((header) => escapeCSV(row[header])).join(',')
    ),
  ].join('\n')

  const blob = new Blob(['\uFEFF' + content], {
    type: 'text/csv;charset=utf-8;',
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export default function Transactions() {
  const dispatch = useDispatch()

  const {
    transactions,
    paymentRequests,
    transactionCount,
    transactionPages,
    totalPointsCredited,
    paymentCount,
    paymentPages,
    totalReceived,
    pendingCount,
    totalTransactions,
    loading,
    error,
  } = useSelector((state) => state.transactions)

  const [tab, setTab] = useState('transactions')
  const [search, setSearch] = useState('')
  const [type, setType] = useState('all')
  const [source, setSource] = useState('all')
  const [status, setStatus] = useState('all')
  const [provider, setProvider] = useState('all')
  const [purchaseType, setPurchaseType] = useState('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (tab === 'transactions') {
        dispatch(fetchTransactions({
          page,
          search,
          type,
          source,
        }))
      } else {
        dispatch(fetchPaymentRequests({
          page,
          search,
          status,
          provider,
          purchaseType,
        }))
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [
    dispatch,
    tab,
    page,
    search,
    type,
    source,
    status,
    provider,
    purchaseType,
  ])

  const updateFilter = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  const transactionCSV = transactions.map((item) => ({
    transaction_id: item.id,
    lawyer: item.lawyer?.name || '',
    apl_id: item.lawyer?.apl_id || '',
    type: item.transaction_type,
    points: item.points,
    balance_after: item.balance_after,
    source: item.source,
    description: item.description,
    date: item.created_at,
  }))

  const paymentCSV = paymentRequests.map((item) => ({
    request_id: item.id,
    lawyer: item.lawyer?.name || '',
    apl_id: item.lawyer?.apl_id || '',
    purchase_type: item.purchase_type,
    amount_pkr: item.amount_pkr,
    points_to_credit: item.points_to_credit,
    provider: item.provider,
    provider_reference: item.provider_reference,
    status: item.status,
    created_at: item.created_at,
    verified_at: item.verified_at,
  }))

  const currentRows =
    tab === 'transactions' ? transactions : paymentRequests

  const currentPageCount =
    tab === 'transactions' ? transactionPages : paymentPages

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Transactions</h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor wallet activity and lawyer payment requests.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Transactions"
          value={totalTransactions.toLocaleString()}
          icon={Receipt}
        />

        <StatCard
          title="Payments Received"
          value={`Rs. ${totalReceived.toLocaleString()}`}
          icon={Wallet}
        />

        <StatCard
          title="Points Credited"
          value={totalPointsCredited.toLocaleString()}
          icon={Coins}
        />

        <StatCard
          title="Pending Requests"
          value={pendingCount.toLocaleString()}
          icon={Clock}
          subtitle={`${paymentCount.toLocaleString()} total requests`}
        />
      </div>

      <TransactionsFilters
        tab={{
          value: tab, setTab: (value) => {
            setTab(value)
            setPage(1)
            setSearch('')
          }
        }}
        search={search}
        setSearch={updateFilter(setSearch)}
        type={type}
        setType={updateFilter(setType)}
        source={source}
        setSource={updateFilter(setSource)}
        status={status}
        setStatus={updateFilter(setStatus)}
        provider={provider}
        setProvider={updateFilter(setProvider)}
        purchaseType={purchaseType}
        setPurchaseType={updateFilter(setPurchaseType)}
      />

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-ink">
              {tab === 'transactions' ? 'Wallet Transactions' : 'Payment Requests'}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {tab === 'transactions'
                ? `${transactionCount.toLocaleString()} records`
                : `${paymentCount.toLocaleString()} records`}
            </p>
          </div>

          <button
            onClick={() => exportCSV(
              tab === 'transactions' ? transactionCSV : paymentCSV,
              tab === 'transactions'
                ? 'apl-transactions.csv'
                : 'apl-payment-requests.csv'
            )}
            disabled={!currentRows.length}
            className="flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-sm font-medium text-white transition hover:bg-navy disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download size={16} />
            Export current page
          </button>
        </div>

        {tab === 'transactions' ? (
          <TransactionsTable
            transactions={transactions}
            loading={loading}
          />
        ) : (
          <PaymentRequestsTable
            requests={paymentRequests}
            loading={loading}
          />
        )}

        {!loading && (
          <Pagination
            page={page}
            totalPages={currentPageCount}
            onPageChange={setPage}
          />
        )}
      </div>
    </div>
  )
}