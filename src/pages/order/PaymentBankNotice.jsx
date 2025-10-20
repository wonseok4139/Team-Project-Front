import { CircleCheckBig } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"
import { toInteger } from "@/utils/number"

// 무통장입금 안내
const PaymentBankNotice = () => {
  const navigate = useNavigate()
  const { totalPrice } = useParams()

  return (
    <>
      <div className="contents">
        <div className="payment-container">
          <h2 className="tit">주문완료</h2>
          <CircleCheckBig  size={64} color="#333" />
          <div className="payment-back-notice text">
            <p>
              주문이 완료되었습니다.<br />
              입금 확인 후 상품 준비가 시작됩니다.<br /><br />
            </p>
            <div>
              <ul>
                <li>입금 계좌: 국민은행 123456-78-901234 (예금주: 김책읽)</li>
                <li>입금 기한: 주문일로부터 2일 이내</li>
                <li>입금 금액: {toInteger(totalPrice).toLocaleString()}원 (정확한 금액으로 입금해주세요)</li>
                <li>입금자명: 주문 시 입력한 이름과 동일하게 입금</li>
              </ul><br />
              <p className="text-info">※ 입금자명이나 금액이 다를 경우, 자동 입금 확인이 되지 않을 수 있습니다.</p>
              <p className="text-info">※ 입금 확인은 최대 1시간 내 자동 처리되며, 마이페이지에서 확인 가능합니다.</p>
            </div>
          </div>
          <button className="btn btn-primary md" onClick={() => navigate("/mypage")}>주문내역 바로가기</button>
        </div>
      </div>
    </>
  )
}

export default PaymentBankNotice