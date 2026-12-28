
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { leadsService } from '../../services/leadsServices'

export const fetchLeads = createAsyncThunk(
  'leads/fetchLeads',
  async (filters, { rejectWithValue }) => {
    try {
      return await leadsService.getLeads(filters)
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch leads')
    }
  }
)

const initialState = {
  leads: [],
  totalCount: 0,
  totalPages: 0,
  stats: {},
  loading: false,
  error: null,
}

const leadsSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeads.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.loading = false
        state.leads = action.payload.leads
        state.totalCount = action.payload.totalCount
        state.totalPages = action.payload.totalPages
        state.stats = action.payload.stats
      })
      .addCase(fetchLeads.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Something went wrong'
      })
  },
})

export default leadsSlice.reducer
