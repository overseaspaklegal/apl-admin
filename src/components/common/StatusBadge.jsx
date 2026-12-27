
export default function StatusBadge({ status }) {
  const styles = {
    active: 'bg-green-100 text-green-700',
    inactive: 'bg-amber-100 text-amber-700',
    dropped: 'bg-red-100 text-red-700',
  }

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status] || 'bg-gray-100 text-gray-600'}`}>
      {status || 'Unknown'}
    </span>
  )
}
