import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
} from 'lucide-react'

import {
  fetchLawyerDetails,
  clearLawyerDetails,
  updateLawyerStatus,
} from '../../redux/slices/lawyersSlice'

import DetailSection from '../../components/lawyers/DetailSection'
import InfoItem from '../../components/lawyers/InfoItem'
import LawyerDocuments from '../../components/lawyers/LawyerDocuments'
import StatusBadge from '../../components/common/StatusBadge'
import MembershipBadge from '../../components/common/MembershipBadge'

const STATUS_OPTIONS = [
  {
    value: 'active',
    label: 'Active',
    style: 'bg-green-50 text-green-700 border-green-200',
  },
  {
    value: 'inactive',
    label: 'Inactive',
    style: 'bg-gray-100 text-gray-700 border-gray-200',
  },
  {
    value: 'dropped',
    label: 'Dropped',
    style: 'bg-red-50 text-red-700 border-red-200',
  },
]

export default function LawyerDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const {
    selectedLawyer,
    documents,
    detailsLoading,
    error,
    statusUpdating,
    deleting,
    actionError,
  } = useSelector((state) => state.lawyers)

  useEffect(() => {
    dispatch(fetchLawyerDetails(id))

    return () => {
      dispatch(clearLawyerDetails())
    }
  }, [dispatch, id])

  if (detailsLoading && !selectedLawyer) {
    return <div className="p-10 text-center">Loading lawyer details...</div>
  }

  if (error && !selectedLawyer) {
    return (
      <div className="rounded-xl bg-red-50 p-6 text-red-600">
        {error}
        <button
          onClick={() => navigate('/lawyers')}
          className="ml-3 underline"
        >
          Back to lawyers
        </button>
      </div>
    )
  }

  if (!selectedLawyer) {
    return <div className="p-10 text-center">Lawyer not found.</div>
  }

  const lawyer = selectedLawyer

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => navigate('/lawyers')}
          className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-ink"
        >
          <ArrowLeft size={18} />
          Back to Lawyers
        </button>

        <div className="flex items-center gap-2">
          <StatusBadge status={lawyer.status} />
          <MembershipBadge tier={lawyer.membership_tier} />
        </div>
      </div>

      {/* Profile Header */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-wrap items-center gap-5">
            {lawyer.avatar_url ? (
              <img
                src={lawyer.avatar_url}
                alt={lawyer.name}
                className="h-24 w-24 rounded-xl object-cover"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-ink text-3xl font-bold text-white">
                {lawyer.name?.charAt(0) || '?'}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-bold text-ink">
                {lawyer.name}
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                {lawyer.apl_id || 'No APL ID'}
              </p>

              <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <Mail size={15} />
                  {lawyer.email || 'No email'}
                </span>

                <span className="flex items-center gap-2">
                  <Phone size={15} />
                  {lawyer.whatsapp_number || 'No phone'}
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={15} />
                  {lawyer.city || 'No city'}
                </span>

                <span className="flex items-center gap-2">
                  <Calendar size={15} />
                  {lawyer.created_at
                    ? new Date(lawyer.created_at).toLocaleDateString()
                    : '—'}
                </span>
              </div>
            </div>
          </div>

          {/* Compact Status Controls (Right Side) */}
          <div className="flex shrink-0 flex-col items-start gap-1.5 lg:items-end">
            <div className="flex flex-wrap items-center gap-1.5">
              {STATUS_OPTIONS.map((option) => {
                const isCurrent = lawyer.status === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    disabled={statusUpdating || deleting || isCurrent}
                    onClick={() =>
                      dispatch(
                        updateLawyerStatus({
                          id: lawyer.id,
                          status: option.value,
                        })
                      )
                    }
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition
                      ${option.style}
                      ${isCurrent ? 'ring-1 ring-current' : 'hover:opacity-80'}
                      disabled:cursor-not-allowed disabled:opacity-50
                    `}
                  >
                    {statusUpdating && !isCurrent ? '...' : option.label}
                  </button>
                )
              })}
            </div>

            {actionError && (
              <p className="text-xs text-red-600">
                {actionError}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <DetailSection title="Personal Information">
        <InfoItem label="Full Name" value={lawyer.name} />
        <InfoItem label="Email" value={lawyer.email} />
        <InfoItem label="CNIC" value={lawyer.cnic_no} />
        <InfoItem label="Gender" value={lawyer.gender} />
        <InfoItem label="WhatsApp" value={lawyer.whatsapp_number} />
        <InfoItem label="APL ID" value={lawyer.apl_id} />
        <InfoItem label="City" value={lawyer.city} />
        <InfoItem label="Profile Complete" value={lawyer.is_profile_complete ? 'Yes' : 'No'} />
      </DetailSection>

      {/* Membership */}
      <DetailSection title="Membership Information">
        <InfoItem label="Membership Plan" value={lawyer.membership_tier} />
        <InfoItem label="Subscription Started" value={lawyer.subscription_started_at ? new Date(lawyer.subscription_started_at).toLocaleDateString() : null} />
        <InfoItem label="Subscription Expires" value={lawyer.subscription_expires_at ? new Date(lawyer.subscription_expires_at).toLocaleDateString() : null} />
        <InfoItem label="Gold Activated At" value={lawyer.gold_activated_at ? new Date(lawyer.gold_activated_at).toLocaleDateString() : null} />
      </DetailSection>

      {/* Professional Information */}
      <DetailSection title="Professional Information">
        <InfoItem label="Court Type" value={lawyer.court_type} />
        <InfoItem label="License Number" value={lawyer.license_number} />
        <InfoItem label="Qualifications" value={lawyer.qualifications} />
        <InfoItem label="Practicing Since" value={lawyer.practicing_since} />
        <InfoItem label="Total Experience" value={lawyer.total_experience_years ? `${lawyer.total_experience_years} Years` : null} />
        <InfoItem label="Primary Category" value={lawyer.category} />
        <InfoItem label="Languages" value={lawyer.languages} />
        <InfoItem label="Chamber Address" value={lawyer.chamber_address} />
      </DetailSection>

      {/* About */}
      <DetailSection title="About Lawyer">
        <div className="sm:col-span-2 lg:col-span-3">
          <InfoItem label="Biography" value={lawyer.bio} />
        </div>
      </DetailSection>

      {/* Education */}
      <DetailSection title="Education">
        <div className="sm:col-span-2 lg:col-span-3 space-y-2">
          {lawyer.education?.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 p-3 sm:grid-cols-3"
            >
              <InfoItem label="Degree" value={item.degree} />
              <InfoItem label="Institution" value={item.institution} />
              <InfoItem label="Year" value={item.year} />
            </div>
          ))}
        </div>
      </DetailSection>

      {/* Practice categories */}
      <DetailSection title="Practice Categories">
        <div className="sm:col-span-2 lg:col-span-3">
          <InfoItem label="Practice areas" value={lawyer.categories} />
        </div>
      </DetailSection>

      {/* Practice cities */}
      <DetailSection title="Practice Cities">
        <div className="sm:col-span-2 lg:col-span-3">
          <InfoItem label="Practice cities" value={lawyer.cities} />
        </div>
      </DetailSection>

      {/* Experience */}
      <DetailSection title="Experience History">
        <div className="sm:col-span-2 lg:col-span-3 space-y-2">
          {lawyer.experience_history?.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 p-3 sm:grid-cols-3"
            >
              <InfoItem label="Role" value={item.role} />
              <InfoItem label="Court" value={item.court} />
              <InfoItem label="Years of Experience" value={item.years} />
            </div>
          ))}
        </div>
      </DetailSection>

      {/* Documents */}
      <LawyerDocuments documents={documents} />
    </div>
  )
}