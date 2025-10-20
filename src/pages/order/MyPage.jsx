import { payOderSet, payCancelSet } from "@/features/order/paySlice"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from "react-router-dom"
import ConfirmModal from "@/components/ConfirmModal"

// 마이페이지
const MyPage = () => {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalShow, setModalShow] = useState(false)
  const [cancelModalShow, setCancelModalShow] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const { userId, name } = useSelector((state) => state.user)
  const dispatch = useDispatch()
  const modalClose = () => {
    setModalShow(false)
    setCancelModalShow(false)
  }

  useEffect(() => {
    const fetchData = async () => {
      if (!userId) return
      const res = await dispatch(payOderSet({ userId }))
      if (payOderSet.fulfilled.match(res)) {
        setItems(res.payload)
      }
      setLoading(false)
    }
    fetchData()
  }, [dispatch, userId])

  const handleOrderInfo = (item) => {
    setSelectedOrder(item)
    setModalShow(true)
  }

  const handleOrderCancel = async (orderId) => {
    const data = { userId, orderId }
    const res = await dispatch(payCancelSet(data))

    if (payCancelSet.fulfilled.match(res)) {
      const listRes = await dispatch(payOderSet({ userId }))
      if (payOderSet.fulfilled.match(listRes)) {
        setItems(listRes.payload)
      }
      setCancelModalShow(false)
    } else {
      alert("주문 취소에 실패했습니다.")
    }
  }

  const modalConfirm = (item) => {
    setSelectedOrder(item) 
    setCancelModalShow(true)
  }

  // 주문상태
  const getOrderStatusText = (item) => {
    if (item.status === 3) return "결제취소"

    if (item.status === 2) {
      return item.paymentMethod === "KAKAOPAY" ? "상품준비중" : "입금준비중"
    }

    return "기타"
  }
  
  return (
    <div className="contents">
      <div className="inner">
        <div className="mypage-container">
          <h2 className="sub-tit">{name}님 반가워요!😀<br/>당신의 쇼핑 여정을 더욱 특별하게,<br/>맞춤형 정보를 제공합니다.</h2>
          <br/><br/>
          <div className="flex-start-top">
            <div className="side-box">
              <h3 className="box-tit"><span className="highlight-g">나의 쇼핑정보</span></h3>
              <ul>
                <li className='on'><Link to="/mypage">주문배송조회</Link></li>
                {/* <li>취소/교환/반품 내역</li> */}
                <li><Link to="/cart">장바구니</Link></li>
                <li><Link to="/edit">회원정보수정</Link></li>
                <li><Link to="/delete">회원탈퇴</Link></li>
                {/* <li>나의 상품 리뷰</li>
                <li>상품 문의하기</li>
                <li>상품 Q&A 내역</li> */}
              </ul>
              <br/><br/><br/><br/>
              {/* <h3 className="box-tit"><span className="highlight-g">나의 계정설정</span></h3>
              <ul>
                <li>1:1 문의하기</li>
                <li>나의 문의내역</li>
                <li><Link to="/edit">회원정보수정</Link></li>
                <li><Link to="/delete">회원탈퇴</Link></li>
              </ul> */}
            </div>
            <div className="con-box">
              {/* <div className="order-box">
                <ul className="flex-between">
                  <li>
                    <Link to="/"><span className="tit">주문내역</span><p className="count">7</p></Link>
                  </li>
                  <li>
                    <Link to="/"><span className="tit">장바구니</span><p className="count">0</p></Link>
                  </li>
                  <li>
                    <Link to="/"><span className="tit">상품리뷰</span><p className="count">0</p></Link>
                  </li>
                  <li>
                    <Link to="/"><span className="tit">상품문의</span><p className="count">0</p></Link>
                  </li>
                </ul>
              </div> */}
              <div className="table-primary border-bottom">
                <h2 className="sub-tit">주문배송조회</h2>
                  {loading ? (
                    ""
                  ) : items.length > 0 ? (
                    <table>
                      <thead>
                        <tr>
                          <th width={130}>주문일자/주문번호</th>
                          <th>주문정보</th>
                          <th width={120}>총 결제금액</th>
                          <th width={120}>주문상태</th>
                          <th width={120}></th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((item, i) => (
                          <tr key={i}>
                            <td>
                              <p className="order-date">
                                {new Date(item.approvedAt).toISOString().slice(0, 10).replace(/-/g, ".")}
                              </p>
                              <p className="order-number">{item.orderId}</p>
                            </td>
                            <td>
                              <div className="order-book-info">
                                <p className="title">{item.itemName}</p>
                                <p className="price">
                                  <span>3,000</span>
                                  <span>(배송비 묶음배송)</span>
                                </p>
                              </div>
                            </td>
                            <td>
                              <p className="total-price">{item.totalAmount.toLocaleString()} 원</p>
                              <p className="total-price">
                                {item.paymentMethod === "KAKAOPAY" ? "(카카오페이)" : "(무통장입금)"}
                              </p>
                            </td>
                            <td>
                              <p className="order-state">{getOrderStatusText(item)}</p>
                            </td>
                            <td>
                              {
                                item.status === 3 ? "" :
                                (
                                  <>
                                    <button type="button" className="btn btn-line xs w-100" onClick={() => handleOrderInfo(item,i)}>
                                      배송지정보
                                    </button>
                                    <button type="button" className="btn btn-primary xs w-100"  onClick={() => modalConfirm(item)}>
                                      주문취소
                                    </button>
                                  </>
                                )
                              }
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className="text-none-box flex-center">
                      <p>
                        주문 내역이 아직 없어요.<br/>
                        마음에 드는 상품을 찾아보고, 지금 바로 주문해보세요!
                      </p>
                      <button
                        type="button"
                        className="btn btn-primary w-100"
                        onClick={() => navigate("/")}
                      >
                        상품보러가기
                      </button>
                    </div>
                  )}
                {/* <table>
                  <thead>
                    <tr>
                      <th>주문일자/주문번호</th>
                      <th>주문정보</th>
                      <th>총 결제금액</th>
                      <th width={120}>주문상태</th>
                      <th width={120}></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td rowSpan={2}>
                        <p className="order-date">2025.11.12</p>
                        <p className="order-number">195248563</p>
                      </td>
                      <td width={100}>
                        <div className="order-book-img">
                          <img src="/src/assets/images/book-image2.jpeg" />
                        </div>
                      </td>
                      <td>
                        <div className="order-book-info">
                          <p className="title">언제가 우리가 같은 별을 바라본다면</p>
                          <p className="author">정대건</p>
                          <p className="price"><span>18,000</span> X <span>1</span></p>
                          <p className="price"><span>3,000</span><span>(배송비 묶음배송)</span></p>
                        </div>
                      </td>
                      <td rowSpan={2}>
                        <p className="total-price">18,000 원</p>
                        <p className="total-price">(카카오페이)</p>
                      </td>
                      <td rowSpan={2}>
                        <p className="order-state">상품준비중</p>
                        <button type="button" className="btn btn-line xs">배송지정보</button>
                        <button type="button" className="btn btn-primary xs">주문취소</button>
                      </td>
                    </tr>
                    <tr>
                      <td width={100}>
                        <div className="order-book-img">
                          <img src="/src/assets/images/book-image2.jpeg" />
                        </div>
                      </td>
                      <td>
                        <div className="order-book-info">
                          <p className="title">언제가 우리가 같은 별을 바라본다면</p>
                          <p className="author">정대건</p>
                          <p className="price"><span>18,000</span> X <span>1</span></p>
                          <p className="price"><span>3,000</span><span>(배송비 묶음배송)</span></p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table> */}
              </div>
              <ConfirmModal
                show={modalShow}
                title={"배송지 정보"}
                text={
                  selectedOrder
                    ? `${selectedOrder.address || ""}\n${selectedOrder.subAddress || ""}`
                    : ""
                }
                onClose={modalClose}
                hideButtons
              />
              <ConfirmModal
                show={cancelModalShow}
                title={"결제 취소"}
                text={"주문을 취소하시겠습니까?"}
                onClose={modalClose}
                onConfirm={() => handleOrderCancel(selectedOrder?.orderId)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyPage