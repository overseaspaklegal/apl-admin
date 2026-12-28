import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { transactionService } from '../../services/transactionService'

export const fetchTransactions = createAsyncThunk(
  'transactions/fetchTransactions',
  async (filters, { rejectWithValue }) => {
    try {
      return await transactionService.getTransactions(filters)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const fetchPaymentRequests = createAsyncThunk(
  'transactions/fetchPaymentRequests',
  async (filters, { rejectWithValue }) => {
    try {
      return await transactionService.getPaymentRequests(filters)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const transactionsSlice = createSlice({
  name: 'transactions',

  initialState: {
    transactions: [],
    paymentRequests: [],

    transactionCount: 0,
    transactionPages: 0,
    totalPointsCredited: 0,
    totalTransactions: 0,

    paymentCount: 0,
    paymentPages: 0,
    totalReceived: 0,
    pendingCount: 0,

    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false
        state.transactions = action.payload.transactions
        state.transactionCount = action.payload.totalCount
        state.transactionPages = action.payload.totalPages
        state.totalPointsCredited = action.payload.totalPointsCredited
        state.totalTransactions = action.payload.totalTransactions
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      .addCase(fetchPaymentRequests.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPaymentRequests.fulfilled, (state, action) => {
        state.loading = false
        state.paymentRequests = action.payload.paymentRequests
        state.paymentCount = action.payload.totalCount
        state.paymentPages = action.payload.totalPages
        state.totalReceived = action.payload.totalReceived
        state.pendingCount = action.payload.pendingCount
      })
      .addCase(fetchPaymentRequests.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export default transactionsSlice.reducer