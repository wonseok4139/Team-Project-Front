import { payReady, payApprove, payOders, payCancel, payApproveCash } from "@/api/orderApi"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"

// 결제 준비
export const payReadySet = createAsyncThunk(
  "/order/payReadySet",
  async (credentials, thunkAPI) => {
    try {
      const res = await payReady(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "결제가 취소되었습니다."
      )
    }
  }
)

// 결제 승인
export const payApproveSet = createAsyncThunk(
  "/order/payApproveSet",
  async (credentials, thunkAPI) => {
    try {
      const res = await payApprove(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "결제가 취소되었습니다."
      )
    }
  }
)

// 주문내역
export const payOderSet = createAsyncThunk(
  "/order/payOderSet",
  async (credentials, thunkAPI) => {
    try {
      const res = await payOders(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "주문목록을 가져오지 못했습니다."
      )
    }
  }
)

// 결제 취소
export const payCancelSet = createAsyncThunk(
  "/order/payCancelSet",
  async (credentials, thunkAPI) => {
    try {
      const res = await payCancel(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "결제가 취소되었습니다."
      )
    }
  }
)

// 무통장 결제
export const payApproveCashSet = createAsyncThunk(
  "/order/payApproveCashSet",
  async (credentials, thunkAPI) => {
    try {
      const res = await payApproveCash(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "결제가 취소되었습니다."
      )
    }
  }
)

const initialState = {
  loading : false,
  error : null,
  tid: null,
  orderItems: []
}

const paySlice = createSlice({
  name: "pay",
  initialState,
  extraReducers: (builder) => {
    builder
      // 결제 준비
      .addCase(payReadySet.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(payReadySet.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.tid = action.payload.tid
      })
      .addCase(payReadySet.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || "결제가 취소되었습니다."
      })
      // 주문내역
      .addCase(payOderSet.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(payOderSet.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.orderItems = [...action.payload]
      })
      .addCase(payOderSet.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || "결제가 취소되었습니다."
      })
  },
})

export default paySlice.reducer