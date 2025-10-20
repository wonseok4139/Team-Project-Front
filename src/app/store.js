import cartReducer from "@/features/order/cartSlice"
import userReducer from "@/features/user/userSlice"
import payReducer from "@/features/order/paySlice"
import { configureStore } from "@reduxjs/toolkit"
import { combineReducers } from "redux"
import { persistReducer, persistStore } from "redux-persist"
import storage from "redux-persist/lib/storage"
import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from 'redux-persist'

// Redux Persist 설정
const persistConfig = {
  key: "root",
  storage, // 나중에 쿠키 스토리지로 변경
  whitelist: ["user","cart","pay"],
}

// rootReducer
const rootReducer = combineReducers({
  user: userReducer, // 로그인
  cart: cartReducer, // 장바구니
  pay: payReducer // 결제
})

// rootReducer persist 추가
const persistedReducer = persistReducer(persistConfig, rootReducer)

// Redux store 생성
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store)