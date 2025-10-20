import { useSelector } from "react-redux"
import { toInteger } from "@/utils/number"

// 결제 정보
const OrderInfo = ({ handleEvent, button }) => {
  const { totalQuantity, totalAmount, discountAmount, shippingFee, finalAmount } = useSelector((state) => state.cart)
  return (
    <>
      <div className="cart-order-info">
        <p className="tit">결제금액</p>
        <ul>
          <li><span>총 상품</span><span>{totalQuantity} 개</span></li>
          <li><span>총 상품금액</span><span>{toInteger(totalAmount).toLocaleString()} 원</span></li>
          <li><span>총 할인금액</span><span className="color-g">- {toInteger(discountAmount).toLocaleString()} 원</span></li>
          <li><span>배송비</span><span>{shippingFee.toLocaleString()} 원</span></li>
          <li className="total"><span>결제예정금액</span><span>{toInteger(finalAmount - discountAmount).toLocaleString()} 원</span></li>
          <li className="text-info">*총 결제 예정 금액을 확인해주세요.</li>
        </ul>
        <button type="button" className="btn-primary md" onClick={handleEvent}>{button}</button>
      </div>
    </>
  )
}

export default OrderInfo