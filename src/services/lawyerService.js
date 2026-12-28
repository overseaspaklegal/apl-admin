
import { supabase } from '../lib/supabase'

const PAGE_SIZE = 10

// Reusable secure Edge Function call
async function callAdminFunction(body) {
  const { data: { session }, error: sessionError } =
    await supabase.auth.getSession()

  if (sessionError) throw sessionError

  if (!session?.access_token) {
    throw new Error(
      'Admin session not found. Please login again.'
    )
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

export const lawyerService = {
  async getLawyers({
    page = 1,
    search = '',
    status = 'all',
    membership = 'all',
  } = {}) {
    const data = await callAdminFunction({
      action: 'list_lawyers',
      page,
      search,
      status,
      membership,
    })

    return {
      lawyers: data?.lawyers || [],
      totalCount: data?.totalCount || 0,
      totalPages: data?.totalPages || 0,
    }
  },

  async getLawyerById(id) {
    const data = await callAdminFunction({
      action: 'get_lawyer',
      lawyerId: id,
    })

    return data.lawyer
  },

  async getLawyerDocuments(lawyerId) {
    const data = await callAdminFunction({
      action: 'get_documents',
      lawyerId: lawyerId,
    })

    return data.documents || []
  },

  async updateLawyerStatus(id, status) {
    const data = await callAdminFunction({
      action: 'update_status',
      lawyerId: id,
      status,
    })

    return data.lawyer
  },

  async deleteLawyer(id) {
    return await callAdminFunction({
      action: 'delete',
      lawyerId: id,
    })
  },
}
