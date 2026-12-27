 
export default function MembershipBadge({ tier }) {
  const styles = {
    free: 'bg-gray-100 text-gray-700',
    basic: 'bg-blue-100 text-blue-700',
    silver: 'bg-slate-200 text-slate-700',
    gold: 'bg-amber-100 text-amber-700',
  }

  const value = (tier || 'free').toLowerCase()

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[value] || styles.free}`}>
      {value}
    </span>
  )
}
