
import { supabase } from '../lib/supabase'

const PAGE_SIZE = 10

export const lawyerService = {
  async getLawyers({
    page = 1,
    search = '',
    status = 'all',
    membership = 'all',
  } = {}) {
    const from = (page - 1) * PAGE_SIZE
    const to = from + PAGE_SIZE - 1

    let query = supabase
      .from('lawyers')
      .select(`
        id,
        user_id,
        name,
        email,
        cnic_no,
        apl_id,
        membership_tier,
        status,
        whatsapp_number,
        avatar_url,
        is_profile_complete
      `, { count: 'exact' })

    if (search.trim()) {
      const term = search.trim().replace(/[,%()]/g, '')
      query = query.or(
        `name.ilike.%${term}%,apl_id.ilike.%${term}%`
      )
    }

    if (status !== 'all') {
      query = query.eq('status', status)
    }

    if (membership !== 'all') {
      query = query.eq('membership_tier', membership)
    }

    const { data, error, count } = await query
      .order('created_at', { ascending: false })
      .range(from, to)

    if (error) throw error

    return {
      lawyers: data || [],
      totalCount: count || 0,
      totalPages: Math.ceil((count || 0) / PAGE_SIZE),
    }
  },

  async getLawyerById(id) {
    const { data, error } = await supabase
      .from('lawyers')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error

    return data
  },

  async getLawyerDocuments(lawyerId) {
    const { data, error } = await supabase
      .from('lawyer_documents')
      .select('*')
      .eq('lawyer_id', lawyerId)
      .order('created_at', { ascending: false })

    if (error) throw error

    return data || []
  },
}
