import AutoScrollToTop from "@/components/AutoScrollToTop"
import OrderInfo from "@/components/order/OrderInfo"
import { cartListSet } from "@/features/order/cartSlice"
import { Minus, Plus, X } from "lucide-react"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { increaseQuantity, decreaseQuantity, cartUpdateSet, selectItems, cartDeleteSet } from "@/features/order/cartSlice"
import { toInteger } from "@/utils/number"

// 장바구니
const Cart = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { userId } = useSelector((state) => state.user)
  const { items } = useSelector((state) => state.cart)
  const [checkedItems, setCheckedItems] = useState([])

  useEffect(() => {
    const selectedItems = items.filter((item) =>
      checkedItems.includes(item.bookId)
    )
    dispatch(selectItems(selectedItems))
    const fetchData = async () => {
      const data = { userId }
      if (!data) return
      const res = await dispatch(cartListSet(data))
    }
    fetchData()
  }, [dispatch, checkedItems])

  const handlePayment = () => {
    if (checkedItems.length === 0) {
      alert("결제할 도서를 선택해주세요.")
      return
    }
    navigate("/payment")
  }

  // 개별 체크박스
  const handleCheck = (bookId) => {
    setCheckedItems((prev) =>
      prev.includes(bookId)
        ? prev.filter((id) => id !== bookId)
        : [...prev, bookId]
    )
  }

  // 전체 체크박스
  const handleCheckAll = () => {
    if (checkedItems.length === items.length) {
      setCheckedItems([])
    } else {
      setCheckedItems(items.map((item) => item.bookId))
    }
  }

  // 도서 수량 증가
  const handleIncrease = async (bookId) => {
    dispatch(increaseQuantity({ userId, bookId }))
    await dispatch(cartUpdateSet({ userId, bookId, change: 1 }))
  }
  
  // 도서 수량 감소
  const handleDecrease = async (bookId) => {
    dispatch(decreaseQuantity({ userId, bookId }))
    await dispatch(cartUpdateSet({ userId, bookId, change: -1 }))
  }

  // 개별삭제
  const handelDelete = async (bookId) => {
    const data = { userId, bookIds: [bookId] }
    await dispatch(cartDeleteSet({ data }))
    // 삭제 후 checkedItems에서도 제거
    setCheckedItems((prev) => prev.filter(id => id !== bookId))
  }

  // 선택삭제
  const handleSelectDelete = async () => {
    const data = { userId, bookIds: checkedItems }
    await dispatch(cartDeleteSet({ data }))
    // 삭제 후 체크된 목록 초기화
    setCheckedItems([])
  }

	return (
    <>
      <AutoScrollToTop top={220} />
      <div className="contents">
        <div className="inner">
          <div className="cart-container">
            <h2 className="sub-tit">장바구니</h2>
            <div className="flex-between-top">
              <div className="table-primary">
                <table>
                  <thead>
                    <tr>
                      <th>
                        {items.length > 0 && (
                          <div className="flex-start input-checkbox lg">
                            <input
                              type="checkbox"
                              checked={checkedItems.length === items.length}
                              onChange={handleCheckAll}
                              name="allcheck"
                              id="allcheck" />
                            <label htmlFor="allcheck">
                              <span className="ico"></span>
                              <span className="text"></span>
                            </label>
                          </div>
                        )}
                      </th>
                      <th width={290}>도서 정보</th>
                      <th width={120}>수량</th>
                      <th width={110}>주문금액</th>
                      <th width={110}>배송비</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.isArray(items) && items.length > 0 ?
                      items.map((item, i) => (
                        <tr key={i}>
                          <td>
                            <div className="flex-start input-checkbox lg">
                              <input
                                type="checkbox"
                                checked={checkedItems.includes(item.bookId)}
                                onChange={() => handleCheck(item.bookId)}
                                name={`itemcheck${i}`}
                                id={`itemcheck${i}`} />
                              <label htmlFor={`itemcheck${i}`}>
                                <span className="ico"></span>
                              </label>
                            </div>
                          </td>
                          <td className="flex-start-top">
                            <div className="order-book-img">
                              <span className="discount-10"></span>
                              <Link to={`/book/detail/${item.bookId}`}><img src={item.coverImg} /></Link>
                            </div>
                            <div className="book-info">
                              <button type="button" className="btn btn-delete" onClick={() => handelDelete(item.bookId)}><X size={20} strokeWidth={1.2} color="#fff" /></button>
                              <p className="title">{item.title?.replace(/\(.*/, "") || "제목없음"}</p>
                              <p className="author">{item.author?.replace(/\^/g, ", ") || "저자미상"}</p>
                              <p className="price">정가 <strong>{toInteger(item.price / 0.9).toLocaleString()}</strong> 원</p>
                            </div>
                          </td>
                          <td>
                            <div className="flex-center count">
                              <button type="button" className="btn" onClick={() => handleDecrease(item.bookId, item.quantity)}><Minus size={14} /></button>
                              <span className="num">{item.quantity}</span>
                              <button type="button" className="btn" onClick={() => handleIncrease(item.bookId, item.quantity)}><Plus size={14} /></button>
                            </div>
                          </td>
                          <td>
                            {
                              item.totalPrice === 0
                              ? (
                                <>
                                  <span className="soldout-text">품절(재고없음)</span>
                                </>
                              ) : (
                                <>
                                  <span className="book-price-text">{toInteger(item.totalPrice / 0.9)?.toLocaleString() || ""} 원</span><br/>
                                  <span className="discount-book-price-text">{toInteger(item.totalPrice)?.toLocaleString() || ""} 원</span>
                                </>
                              )
                            }
                          </td>
                          {i === 0 && (
                            <td rowSpan={items.length}>
                              3,000 원
                              {items.length > 1 && (
                                <><br/><span className="text-info"> (묶음배송)</span></>
                              )}
                            </td>
                          )}
                        </tr>
                      ))
                    : (
                      <tr>
                        <td colSpan={5} className="none">
                          아직 장바구니에 상품이 없습니다.<br/>
                          원하는 상품을 추가해보세요!
                          <button type="button" className="btn btn-primary w-100" onClick={() => navigate("/")}>상품보러가기</button>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
                {items.length > 0 && (
                  <button type="button" className="btn-primary sub w-100" onClick={handleSelectDelete}>선택삭제</button>
                )}
              </div>
              <OrderInfo button={"주문하기"} handleEvent={handlePayment} />
            </div>
          </div>
        </div>
      </div>
    </>
	)
}

export default Cart