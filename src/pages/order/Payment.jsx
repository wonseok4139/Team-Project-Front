import AutoScrollToTop from "@/components/AutoScrollToTop"
import OrderInfo from "@/components/order/OrderInfo"
import { payApproveSet, payReadySet, payApproveCashSet } from "@/features/order/paySlice"
import { myPageSet } from "@/features/user/userSlice"
import { useEffect, useState } from "react"
import { useDaumPostcodePopup } from "react-daum-postcode"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { toInteger } from "@/utils/number"

// 결제
const Payment = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { userId, userInfo } = useSelector((state) => state.user)
  const { orderItems, discountAmount, finalAmount, totalQuantity } = useSelector((state) => state.cart)
  const [formData, setFormData] = useState(userInfo)
  const [items, setItems] = useState([])
  const [bookIds, setBookIds] = useState([])

  const payMethods = ["KAKAO", "COMMON"]
  const [selectedMethod, setSelectedMethod] = useState("KAKAO")

  useEffect(() => {
    if (userId) {
      dispatch(myPageSet({ userId }))
    }
  }, [dispatch, userId])

  useEffect(() => {
    if (userInfo && userInfo.name) {
      setFormData(userInfo)
    }
  }, [userInfo])

  useEffect(() => {
    setItems(orderItems)
    setBookIds(orderItems.map((item) => item.bookId))
    const handleMessage = async (event) => {
      if (event.data?.pg_token) {
        const res = await dispatch(payApproveSet(event.data))
        if (payApproveSet.fulfilled.match(res)) {
          navigate(`/payment/complete/${userId}`)
        } else {
          navigate(`/payment/fail/${userId}`)
        }
      }
    }
    window.addEventListener("message", handleMessage)
    return () => window.removeEventListener("message", handleMessage)
  }, [dispatch, navigate])

  const handlePayment = async () => {
    if (!validateForm()) return

    const data = {
      userId,
      itemName: `${items[0].title} 외 ${items.length}개`,
      bookIds,
      totalAmount: finalAmount - discountAmount,
      quantity: totalQuantity,
      receiverName: formData.name,
      phone: formData.phone,
      address: formData.address,
      subAddress: formData.subAddress,
    }
    if(selectedMethod === "KAKAO"){
      const res = await dispatch(payReadySet(data))
      if (payReadySet.fulfilled.match(res)) {
        const width = 500
        const height = 500
        const left = window.screenX + (window.outerWidth - width) / 2
        const top = window.screenY + (window.outerHeight - height) / 2
        const windowFeatures = `width=${width},height=${height},left=${left},top=${top},resizable=no,scrollbars=no,status=no`
        window.open(res.payload.next_redirect_pc_url, "_blank", windowFeatures)
      } else {
        console.error("결제 실패: ", res.payload || res.error)
      }
    }else{
      const res = await dispatch(payApproveCashSet(data))
      if (payApproveCashSet.fulfilled.match(res)) {
        navigate(`/payment/notice/${data.totalAmount}`)
      } else {
        console.error("무통장입금 실패: ", res.payload || res.error)
      }
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  // 유효성 검사
  const validateForm = () => {
    const fields = [
      { name: "name", label: "이름" },
      { name: "address", label: "주소" },
      { name: "subAddress", label: "상세주소" },
      { name: "phone", label: "연락처" },
    ]
  
    for (let field of fields) {
      const value = formData[field.name]?.trim()
      if (!value) {
        alert(`${field.label}가 올바르지 않습니다.`)
        return false
      }
  
      // 연락처 추가 검증
      if (field.name === "phone") {
        if(!/^\d+$/.test(value)) {
          alert("연락처는 숫자만 입력해주세요.")
          return false
        }
      }
    }
  
    return true
  }

  // 주소검색
  const open = useDaumPostcodePopup()
  const handleAddress = (data) => {
    let fullAddress = data.address
    let extraAddress = ""
    if (data.addressType === "R") {
      if (data.bname) extraAddress += data.bname
      if (data.buildingName) {
        extraAddress += extraAddress ? `, ${data.buildingName}` : data.buildingName
      }
      fullAddress += extraAddress ? ` (${extraAddress})` : ""
    }
  
    setFormData((prev) => ({
      ...prev,
      address: fullAddress
    }))
  }
  const handleClick = () => {
    const width = 500
    const height = 600
    const left = window.screenX + (window.outerWidth - width) / 2
    const top = window.screenY + (window.outerHeight - height) / 2
    open({
      onComplete: handleAddress,
      popupTitle: "BOOKSTORE.",
      width,
      height,
      left,
      top,
    })
  }

  return (
    <>
      <AutoScrollToTop top={220} />
      <div className="contents">
        <div className="inner">
          <div className="cart-container">
            <h2 className="sub-tit">주문목록&nbsp;<span className="text-info">*주문 전 상품과 수량을 한 번 더 확인해 주세요.</span></h2>
            <div className="flex-between-top">
              <div className="table-primary">
                <table>
                  <thead>
                    <tr>
                      <th width={280}>도서 정보</th>
                      <th width={120}>수량</th>
                      <th width={120}>주문금액</th>
                      <th width={120}>배송비</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.isArray(items) && items.length > 0 ?
                      items.map((item, i) => (
                        <tr key={i}>
                          <td className="flex-start-top">
                            <div className="order-book-img">
                              <span className="discount-10"></span>
                              <Link to={`/book/detail/${item.bookId}`}><img src={item.coverImg} /></Link>
                            </div>
                            <div className="book-info">
                              <p className="title">{item.title.replace(/\(.*/, "")}</p>
                              <p className="author">{item.author.replace(/\^/g, ", ")}</p>
                              <p className="price">정가 <strong>{toInteger(item.price).toLocaleString()}</strong> 원</p>
                            </div>
                          </td>
                          <td>
                            <div className="flex-center count">
                              <span className="num">{item.quantity? item.quantity : 1}</span>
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
                                  <span className="book-price-text">{toInteger(item.totalPrice / 0.9).toLocaleString()} 원</span><br/>
                                  <span className="discount-book-price-text">{toInteger(item.totalPrice).toLocaleString()} 원</span>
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
                          결제할 상품이 없습니다.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
                <h2 className="sub-tit">배송정보&nbsp;<span className="text-info">*받는 사람의 배송정보가 다를 경우 수정해 주세요.</span></h2>
                <table>
                  <tbody>
                    <tr>
                      <th width={140}>이름</th>
                      <td>
                        <input
                          className="input-text-info"
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name || ""}
                          onChange={handleChange}
                          placeholder="이름을 입력해주세요." />
                      </td>
                    </tr>
                    <tr>
                      <th>배송주소</th>
                      <td>
                        <div className="flex-between input-btn-box">
                          <input
                            className="input-text-info"
                            type="text"
                            id="address"
                            name="address"
                            value={formData.address || ""}
                            onChange={handleChange}
                            placeholder="배송지를 등록해주세요."
                            readOnly
                          />
                          <button className="btn btn-primary sm w-100" onClick={handleClick}>주소검색</button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <th>상세주소</th>
                      <td>
                        <input
                          className="input-text-info"
                          type="text"
                          id="subAddress"
                          name="subAddress"
                          value={formData.subAddress || ""}
                          onChange={handleChange}
                          placeholder="배송지를 등록해주세요." />
                      </td>
                    </tr>
                    <tr>
                      <th>연락처</th>
                      <td>
                        <input
                          className="input-text-info"
                          type="number"
                          id="phone"
                          name="phone"
                          value={formData.phone || ""}
                          onChange={handleChange}
                          placeholder="연락처를 입력해주세요." />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h2 className="sub-tit">결제방법</h2>
                <div className="pay-info-select">
                  <ul>
                    {payMethods.map((method) => (
                      <li
                        key={method}
                        className={selectedMethod === method ? 'on' : ''}
                        onClick={() => setSelectedMethod(method)}
                      >
                        {method === "KAKAO" ? "카카오페이" : "무통장입금"}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <OrderInfo button={"결제하기"} handleEvent={handlePayment} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Payment