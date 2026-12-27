
export default function InfoItem({ label, value }) {
  const displayValue = Array.isArray(value)
    ? value.join(', ')
    : value && typeof value === 'object'
      ? JSON.stringify(value)
      : value

  return (
    <div className="min-w-0">
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p className="break-words text-sm font-medium text-ink">
        {displayValue || '—'}
      </p>
    </div>
  )
}
