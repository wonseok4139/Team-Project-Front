import MainLayout from "@/layouts/MainLayout"
import Home from "@/pages/Home"
import BookDetail from "@/pages/book/BookDetail"
import BookSearch from "@/pages/book/BookSearch"
import Detail from "@/pages/book/Detail"
import Search from "@/pages/book/Search"
import Cart from "@/pages/order/Cart"
import MyPage from "@/pages/order/MyPage"
import PaymentComplete from "@/pages/order/PaymentComplete"
import Payment from "@/pages/order/payment"
import Delete from "@/pages/user/Delete"
import Edit from "@/pages/user/Edit"
import Login from "@/pages/user/Login"
import SignUp from "@/pages/user/SignUp"
import Terms from "@/pages/user/Terms"
import PrivateRoute from "@/router/PrivateRoute"
import { Route, Routes } from "react-router-dom"
import KakaoApprove from "@/pages/order/KakaoApprove"
import PaymentFail from "@/pages/order/PaymentFail"
import PaymentBankNotice from "@/pages/order/PaymentBankNotice"

const Router = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          {/* 비회원 */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} /> {/* 로그인 */}
          <Route path="/terms" element={<Terms />} /> {/* 이용약관 */}
          <Route path="/signup" element={<SignUp />} /> {/* 회원가입 */}
          <Route path="/search" element={<Search />} /> {/* 도서검색 */}
          <Route path="/detail/:isbn" element={<Detail />} /> {/* 도서상세 */}
          <Route path="/book/search" element={<BookSearch />} /> {/* 도서검색 */}
          <Route path="/book/detail/:isbn" element={<BookDetail />} /> {/* 도서상세 */}
          {/* 회원 */}
          <Route element={<PrivateRoute />}>
            <Route path="/delete" element={<Delete />} /> {/* 회원탈퇴 */}
            <Route path="/edit" element={<Edit />} /> {/* 회원정보수정 */}
            <Route path="/mypage" element={<MyPage />} /> {/* 마이페이지 */}
            <Route path="/cart" element={<Cart />} /> {/* 장바구니 */}
            <Route path="/payment" element={<Payment />} /> {/* 결제페이지 */}
            <Route path="/payment/approve" element={<KakaoApprove />} /> {/* 카카오페이 */}
            <Route path="/payment/complete/:userId" element={<PaymentComplete />} /> {/* 결제완료 */}
            <Route path="/payment/notice/:totalPrice" element={<PaymentBankNotice />} /> {/* 결제완료 - 무통장입금 안내 */}
            <Route path="/payment/fail/:userId" element={<PaymentFail />} /> {/* 결제실패 */}
          </Route>
        </Route>
      </Routes>
    </>
  )
}

export default Router