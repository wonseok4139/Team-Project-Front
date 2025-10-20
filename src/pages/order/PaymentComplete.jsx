import { CircleCheckBig } from "lucide-react"
import { useNavigate } from "react-router-dom"

// 결제완료
const PaymentComplete = () => {
  const navigate = useNavigate()

  return (
    <>
      <div className="contents">
        <div className="payment-container">
          <h2 className="tit">결제 완료</h2>
          <CircleCheckBig  size={64} color="#333" />
          <p className="text">고객님의 주문이 정상적으로 접수되었습니다.<br/>다시 한 번 감사드립니다.</p>
          <button className="btn btn-primary md" onClick={() => navigate("/mypage")}>주문내역 바로가기</button>
        </div>
      </div>
    </>
  )
}

export default PaymentComplete