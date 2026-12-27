
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { lawyerService } from '../../services/lawyerService'

export const fetchLawyers = createAsyncThunk(
  'lawyers/fetchLawyers',
  async (filters, { rejectWithValue }) => {
    try {
      return await lawyerService.getLawyers(filters)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const fetchLawyerDetails = createAsyncThunk(
  'lawyers/fetchLawyerDetails',
  async (id, { rejectWithValue }) => {
    try {
      const [lawyer, documents] = await Promise.all([
        lawyerService.getLawyerById(id),
        lawyerService.getLawyerDocuments(id),
      ])

      return { lawyer, documents }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const lawyersSlice = createSlice({
  name: 'lawyers',

  initialState: {
    lawyers: [],
    selectedLawyer: null,
    documents: [],
    totalCount: 0,
    totalPages: 0,
    loading: false,
    detailsLoading: false,
    error: null,
  },

  reducers: {
    clearLawyerDetails: (state) => {
      state.selectedLawyer = null
      state.documents = []
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchLawyers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchLawyers.fulfilled, (state, action) => {
        state.loading = false
        state.lawyers = action.payload.lawyers
        state.totalCount = action.payload.totalCount
        state.totalPages = action.payload.totalPages
      })
      .addCase(fetchLawyers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      .addCase(fetchLawyerDetails.pending, (state) => {
        state.detailsLoading = true
        state.error = null
      })
      .addCase(fetchLawyerDetails.fulfilled, (state, action) => {
        state.detailsLoading = false
        state.selectedLawyer = action.payload.lawyer
        state.documents = action.payload.documents
      })
      .addCase(fetchLawyerDetails.rejected, (state, action) => {
        state.detailsLoading = false
        state.error = action.payload
      })
  },
})

export const { clearLawyerDetails } = lawyersSlice.actions

export default lawyersSlice.reducer
