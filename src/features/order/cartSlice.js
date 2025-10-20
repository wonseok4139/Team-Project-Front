import { cartAdd, cartList, cartUpdate, cartDelete, cartDetailAdd } from "@/api/orderApi"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"

// 장바구니 조회
export const cartListSet = createAsyncThunk(
  "/order/cartListSet",
  async (credentials, thunkAPI) => {
    try {
      const res = await cartList(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "장바구니 리스트를 가져오지 못했습니다."
      )
    }
  }
)

// 장바구니 추가
export const cartAddSet = createAsyncThunk(
  "/order/cartAddSet",
  async (credentials, thunkAPI) => {
    try {
      const res = await cartAdd(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "장바구니에 상품이 담기지 않았습니다."
      )
    }
  }
)

// 상세페이지에서 장바구니 추가
export const cartDetailAddSet = createAsyncThunk(
  "/order/cartDetailAddSet",
  async (credentials, thunkAPI) => {
    try {
      const res = await cartDetailAdd(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "장바구니에 상품이 담기지 않았습니다."
      )
    }
  }
)

// 장바구니 수정
export const cartUpdateSet = createAsyncThunk(
  "/order/cartUpdate",
  async (credentials, thunkAPI) => {
    try {
      const res = await cartUpdate(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "장바구니에 상품이 바뀌지 않았습니다."
      )
    }
  }
)

// 장바구니 삭제
export const cartDeleteSet = createAsyncThunk(
  "/order/cartDeleteSet",
  async (credentials, thunkAPI) => {
    try {
      const res = await cartDelete(credentials)
      return res
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "장바구니에 상품이 삭제되지 않았습니다."
      )
    }
  }
)

const cartAddState = {
  loading: false,
  error: null,
  userId: null, // 사용자 ID
  bookId: null, // 도서 ID
  quantity: 0, // 수량
  title: null, // 도서명
  author: null, // 저자
  price: null,  // 가격
  coverImg: null, // 표지 이미지
  publisher: null, // 출판사
  pubdate: null,  // 출판일
  status: 0, // 상태 (0: 장바구니, 1: 주문)
}

const cartUpdateState = {
  userId: null, // 사용자 ID
  bookId: null, // 도서 ID
  change: 0 // 수량
}

const initialState = {
  loading : false,
  error : null,
  items: [], // 장바구니 싱픔 목록
  totalQuantity: 0, // 총 수량
  totalAmount: 0, // 총 금액
  discountAmount: 0, // 할인 금액
  shippingFee: 0, // 배송비
  finalAmount: 0, // 총 금액 + 배송비
  orderItems: [], // 결제 상품 목록
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  cartUpdateState,
  reducers: {
    increaseQuantity: (state, action) => {
      const { bookId } = action.payload
      const item = state.items.find(item => item.bookId === bookId)
      if (item) {
        item.quantity += 1
        item.totalPrice = item.price * item.quantity
      }
      // 가격, 수량 등 다시 계산
      // state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0)
      // state.totalAmount = (state.items.reduce((sum, i) => sum + i.totalPrice, 0) /0.9)
      // state.shippingFee = state.items.length > 0 ? 3000 : 0
      // state.finalAmount = state.totalAmount + state.shippingFee
      // state.discountAmount = Math.round(
      //   state.items.reduce((sum, i) => sum + (i.price * i.quantity * 0.1), 0)
      // )
      if (state.orderItems && state.orderItems.length > 0) {
        // orderItems 안에서 수정된 아이템도 업데이트 필요!
        const orderItem = state.orderItems.find(i => i.bookId === bookId)
        if (orderItem) {
          orderItem.quantity = item.quantity
          orderItem.totalPrice = item.totalPrice
        }

        state.totalQuantity = state.orderItems.reduce((sum, i) => sum + i.quantity, 0)
        state.totalAmount = Math.round(
          state.orderItems.reduce((sum, i) => sum + i.totalPrice, 0) / 0.9
        )
        state.shippingFee = 3000
        state.finalAmount = state.totalAmount + state.shippingFee
        state.discountAmount = Math.round(
          state.orderItems.reduce((sum, i) => sum + (i.price * i.quantity * 0.1), 0)
        )
      }
    },
    decreaseQuantity: (state, action) => {
      const { bookId } = action.payload
      const item = state.items.find(item => item.bookId === bookId)
      if (item && item.quantity > 1) {
        item.quantity -= 1
        item.totalPrice = item.price * item.quantity
      }
      // 다시 계산
      // state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0)
      // state.totalAmount = (state.items.reduce((sum, i) => sum + i.totalPrice, 0) / 0.9)
      // state.shippingFee = state.items.length > 0 ? 3000 : 0
      // state.finalAmount = state.totalAmount + state.shippingFee
      // state.discountAmount = Math.round(
      //   state.items.reduce((sum, i) => sum + (i.price * i.quantity * 0.1), 0)
      // )
      if (state.orderItems && state.orderItems.length > 0) {
        const orderItem = state.orderItems.find(i => i.bookId === bookId)
        if (orderItem) {
          orderItem.quantity = item.quantity
          orderItem.totalPrice = item.totalPrice
        }

        state.totalQuantity = state.orderItems.reduce((sum, i) => sum + i.quantity, 0)
        state.totalAmount = Math.round(
          state.orderItems.reduce((sum, i) => sum + i.totalPrice, 0) / 0.9
        )
        state.shippingFee = 3000
        state.finalAmount = state.totalAmount + state.shippingFee
        state.discountAmount = Math.round(
          state.orderItems.reduce((sum, i) => sum + (i.price * i.quantity * 0.1), 0)
        )
      }
    },
    selectItems: (state, action) => {
      // 선택 목록 다시 계산
      state.orderItems = action.payload
      state.totalQuantity = state.orderItems.reduce((sum, i) => sum + i.quantity, 0)
      state.totalAmount = (state.orderItems.reduce((sum, i) => sum + i.totalPrice, 0) / 0.9)
      state.shippingFee = state.orderItems.length > 0 ? 3000 : 0
      state.finalAmount = state.totalAmount + state.shippingFee
      state.discountAmount = Math.round(
        state.orderItems.reduce((sum, i) => sum + (i.price * i.quantity * 0.1), 0)
      )
    }
  },
  extraReducers: (builder) => {
    builder
      // 장바구니 조회
      .addCase(cartListSet.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(cartListSet.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        // 최근 등록순 정렬
        // state.items = action.payload.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        state.items = [...action.payload]
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      })
      .addCase(cartListSet.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || "장바구니 리스트를 가져오지 못했습니다."
      })
      // 장바구니 삭제
      .addCase(cartDeleteSet.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(cartDeleteSet.fulfilled, (state, action) => {
        state.loading = false
        const deletedBookIds = action.meta.arg.data.bookIds 
        state.items = state.items.filter(item => !deletedBookIds.includes(item.bookId))
      })
      .addCase(cartDeleteSet.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { increaseQuantity, decreaseQuantity, selectItems } = cartSlice.actions
export default cartSlice.reducer