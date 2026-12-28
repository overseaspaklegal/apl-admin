
import { supabase } from '../lib/supabase'

async function callAdminFunction(body) {
  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession()

  if (sessionError) throw sessionError

  if (!session?.access_token) {
    throw new Error('Admin session not found. Please login again.')
  }

  const { data, error } = await supabase.functions.invoke(
    'admin-manage-lawyer',
    {
      body,
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    }
  )

  if (error) throw error
  if (data?.error) throw new Error(data.error)

  return data
}

export const leadsService = {
  async getLeads({
    page = 1,
    source = 'clients',
    search = '',
    assignment = 'all',
    period = 'all',
  } = {}) {
    const data = await callAdminFunction({
      action: 'list_leads',
      page,
      source,
      search,
      assignment,
      period,
    })

    return {
      leads: data?.leads || [],
      totalCount: data?.totalCount || 0,
      totalPages: data?.totalPages || 0,
      stats: data?.stats || {},
    }
  },
}
