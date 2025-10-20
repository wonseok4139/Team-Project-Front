
// 결제 정보
const PaymentInfo = ({ handleEvent, button, items = [] }) => {
  const safeItems = Array.isArray(items) ? items : []

  const totalPrice = safeItems.reduce((sum, item) => sum + item.totalPrice, 0)
  const deliveryFee = safeItems.length > 0 ? 3000 : 0
  const totalQty = safeItems.reduce((sum, item) => sum + item.quantity, 0)
  const discountPrice = safeItems.reduce((sum, item) => sum + (item.price * item.quantity * 0.1), 0)

  return (
    <>
      <div className="cart-order-info">
        <p className="tit">결제금액</p>
        <ul>
          <li><span>총 상품</span><span>{totalQty} 개</span></li>
          <li><span>총 상품금액</span><span>{totalPrice.toLocaleString()} 원</span></li>
          <li><span>총 할인금액</span><span className="color-g">- {discountPrice.toLocaleString()} 원</span></li>
          <li><span>배송비</span><span>{deliveryFee.toLocaleString()} 원</span></li>
          <li className="total"><span>결제예정금액</span><span>{(totalPrice + deliveryFee - discountPrice).toLocaleString()} 원</span></li>
          <li className="text-info">*총 결제 예정 금액을 확인해주세요.</li>
        </ul>
        <button type="button" className="btn-primary md" onClick={handleEvent}>{button}</button>
      </div>
    </>
  )
}

export default PaymentInfo