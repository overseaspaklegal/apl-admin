import { supabase } from '../lib/supabase'

const PAGE_SIZE = 10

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

export const transactionService = {
  async getTransactions({
    page = 1,
    search = '',
    type = 'all',
    source = 'all',
  } = {}) {
    const data = await callAdminFunction({
      action: 'list_transactions',
      page,
      search,
      type,
      source,
    })

    return {
      transactions: data?.transactions || [],
      totalCount: data?.totalCount || 0,
      totalPages: data?.totalPages || 0,
      totalPointsCredited: data?.totalPointsCredited || 0,
      totalTransactions: data?.totalTransactions || 0,
    }
  },

  async getPaymentRequests({
    page = 1,
    search = '',
    status = 'all',
    provider = 'all',
    purchaseType = 'all',
  } = {}) {
    const data = await callAdminFunction({
      action: 'list_payment_requests',
      page,
      search,
      status,
      provider,
      purchaseType,
    })

    return {
      paymentRequests: data?.paymentRequests || [],
      totalCount: data?.totalCount || 0,
      totalPages: data?.totalPages || 0,
      totalReceived: data?.totalReceived || 0,
      pendingCount: data?.pendingCount || 0,
    }
  },
}