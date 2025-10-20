import { login, myPage } from "@/api/userApi"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"

// 로그인
export const loginSet = createAsyncThunk(
  "/user/loginSet",
  async (credentials, thunkAPI) => {
    try {
      const res = await login(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "로그인 중 오류가 발생했습니다."
      )
    }
  }
)

// 사용자 정보
export const myPageSet = createAsyncThunk(
  "/user/myPageSet",
  async (credentials, thunkAPI) => {
    try {
      const res = await myPage(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "내 정보를 가져오지 못했습니다."
      )
    }
  }
)

const initialState = {
  accessToken: null,
  refreshToken: null,
  expiresIn: null,
  tokenType: null,
  email: null,
  userId: null,
  name: null,
  isLoggedIn: false,
  loading: false,
  error: null,
  userInfo: {
    userId: null,
    email: null,
    name: null,
    address: null,
    subAddress: null,
    phone: null,
  }
}

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state) => {
      Object.assign(state, initialState)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginSet.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginSet.fulfilled, (state, action) => {
        const data = action.payload
        state.accessToken = data.accessToken
        state.refreshToken = data.refreshToken
        state.expiresIn = data.expiresIn
        state.tokenType = data.tokenType
        state.email = data.email
        state.userId = data.userId
        state.name = data.name
        state.isLoggedIn = true
        state.loading = false
        state.error = null
      })
      .addCase(loginSet.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || "로그인 중 오류가 발생했습니다."
        Object.assign(state, initialState)
      })
      // 내 정보조회
      .addCase(myPageSet.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(myPageSet.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.userInfo = {
          ...state.userInfo,  // 혹시 모를 누락 필드 보완
          ...action.payload   // 서버에서 받은 정보로 덮어쓰기
        }
      })
      .addCase(myPageSet.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || "결제가 취소되었습니다."
      })
  },
})

export const { logout } = userSlice.actions
export default userSlice.reducer