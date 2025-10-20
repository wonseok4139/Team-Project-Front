import { MessageSquareWarning } from "lucide-react"
import { useNavigate } from "react-router-dom"

// 결제실패
const PaymentFail = () => {
  const navigate = useNavigate()

  return (
    <>
      <div className="contents">
        <div className="payment-container">
          <h2 className="tit">결제 실패</h2>
          <MessageSquareWarning size={64} color="#333" />
          <p className="text">결제가 정상적으로 처리되지 않았습니다.<br/>입력하신 결제 정보를 다시 한 번 확인해 주세요.</p>
          <button className="btn btn-primary md" onClick={() => navigate("/cart")}>장바구니 바로가기</button>
        </div>
      </div>
    </>
  )
}

export default PaymentFail