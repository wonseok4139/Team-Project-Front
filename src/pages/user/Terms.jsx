import AutoScrollToTop from "@/components/AutoScrollToTop"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

// 약관동의
const Terms = () => {
  const navigate = useNavigate()
  const [serviceChecked, setServiceChecked] = useState(false)
  const [marketingChecked, setMarketingChecked] = useState(false)

  const handleNext = () => {
    if (!serviceChecked || !marketingChecked) {
      alert("이용약관과 마케팅 정보 수신 동의에 모두 동의하셔야 가입이 가능합니다.")
      return
    }

    // 회원가입 페이지로 이동하면서 동의 상태 전달
    navigate("/signup", {
      state: {
        serviceAgreement: serviceChecked,
        privacyAgreement: marketingChecked,
      }
    })
  }

  return (
    <>
      <AutoScrollToTop />
      <div className="contents">
        <div className="signup-container">
          <h2 className="sub-tit">서비스 이용을 위해<br/>약관 동의가 필요합니다.</h2>
          {/* 필수 약관 */}
          <div className="terms-box">
            <div className="input-checkbox lg">
              <input
                type="checkbox"
                checked={serviceChecked}
                onChange={(e) => setServiceChecked(e.target.checked)}
                name="agreeTerms"
                id="agreeTerms" />
              <label htmlFor="agreeTerms">
                <span className="ico"></span>
                <span className="text">[필수] 이용약관<span className="asterisk">*</span></span>
              </label>
            </div>
            <br/>
            <div className="terms-text">
              {`제1조(목적)
              이 약관은 K-Book 쇼핑몰(이하 "회사"라 함)이 운영하는 웹사이트에서 제공하는 전자상거래 서비스(이하 "서비스")를 이용함에 있어 회사와 이용자의 권리·의무 및 책임사항을 규정함을 목적으로 합니다.

              제2조(정의)
              1. "이용자"란 본 약관에 따라 회사가 제공하는 서비스를 이용하는 회원 및 비회원을 말합니다.
              2. "회원"이란 회사에 개인정보를 제공하여 회원등록을 한 자로서, 지속적으로 회사의 정보를 제공받고 서비스를 계속적으로 이용할 수 있는 자를 말합니다.
              3. "비회원"이란 회원에 가입하지 않고 회사가 제공하는 서비스를 이용하는 자를 말합니다.

              제3조(약관의 게시와 개정)
              1. 회사는 이 약관의 내용을 이용자가 쉽게 알 수 있도록 서비스 초기 화면 또는 별도의 연결화면에 게시합니다.
              2. 회사는 관련 법을 위배하지 않는 범위에서 이 약관을 개정할 수 있습니다.

              제4조(서비스의 제공 및 변경)
              1. 회사는 다음과 같은 업무를 수행합니다.
                - 재화 또는 용역에 대한 정보 제공 및 구매계약의 체결
                - 구매계약이 체결된 재화 또는 용역의 배송
                - 기타 회사가 정하는 업무

              제5조(서비스의 중단)
              1. 회사는 컴퓨터 등 정보통신설비의 보수 점검·교체 및 고장, 통신의 두절 등의 사유가 발생한 경우 서비스의 제공을 일시적으로 중단할 수 있습니다.

              제6조(회원가입)
              1. 이용자는 회사가 정한 가입 양식에 따라 회원정보를 기입한 후 본 약관에 동의함으로써 회원가입을 신청합니다.
              2. 회사는 신청자의 요청에 따라 회원가입을 승낙합니다.

              제7조(회원 탈퇴 및 자격 상실)
              1. 회원은 언제든지 회원 탈퇴를 요청할 수 있으며, 회사는 즉시 탈퇴를 처리합니다.
              2. 회사는 회원이 다음 각 호의 사유에 해당하는 경우, 회원 자격을 제한하거나 정지시킬 수 있습니다.
                - 가입 신청 시 허위 내용을 등록한 경우
                - 타인의 서비스 이용을 방해하거나 그 정보를 도용하는 경우
                - 기타 법령 및 본 약관을 위반한 경우

              제8조(개인정보 보호)
              1. 회사는 이용자의 개인정보 수집 시 서비스 제공에 필요한 최소한의 정보를 수집합니다.
              2. 회사는 개인정보 보호에 관한 법령을 준수하며, 자세한 내용은 별도의 "개인정보처리방침"에서 안내합니다.

              제9조(계약의 성립)
              1. 회사는 이용자의 구매 신청에 대하여 다음 각 호에 해당하지 않는 한 승낙합니다.
                - 신청 내용에 허위, 기재누락, 오기가 있는 경우
                - 기타 구매 신청을 승낙하는 것이 회사의 기술상 현저히 지장이 있다고 판단되는 경우

              제10조(지급 방법)
              이용자는 회사에서 구매한 상품 또는 용역에 대한 대금지급을 다음 각 호의 방법 중 가능한 방법으로 할 수 있습니다.
                - 신용카드 결제
                - 무통장 입금
                - 간편 결제(카카오페이, 네이버페이 등)
                - 기타 회사가 정하는 방법

              제11조(배송)
              회사는 이용자가 주문한 상품에 대해 배송수단, 배송비용, 배송기간 등을 명시하여 안내하며, 정해진 기일 내에 배송될 수 있도록 최선을 다합니다.

              제12조(청약 철회 및 환불)
              1. 이용자는 수령일로부터 7일 이내에는 청약을 철회할 수 있습니다.
              2. 단, 다음 각 호에 해당하는 경우는 청약철회가 제한됩니다.
                - 이용자에게 책임이 있는 사유로 상품이 멸실 또는 훼손된 경우
                - 사용 또는 일부 소비로 인해 상품 가치가 현저히 감소한 경우

              제13조(면책 조항)
              회사는 천재지변, 불가항력적 사유로 인한 서비스 제공의 장애에 대해서는 책임을 지지 않습니다.

              제14조(재판권 및 준거법)
              1. 회사와 이용자 간에 발생한 전자상거래 분쟁에 관한 소송은 민사소송법상의 관할법원에 제기합니다.
              2. 본 약관에 규정되지 않은 사항은 관련 법령 및 상관례에 따릅니다.`}
            </div>
          </div>
          {/* 선택 약관 */}
          <div className="terms-box">
            <div className="input-checkbox lg">
              <input type="checkbox" checked={marketingChecked} onChange={(e) => setMarketingChecked(e.target.checked)} name="agreeTerms2" id="agreeTerms2" />
              <label htmlFor="agreeTerms2">
                <span className="ico"></span>
                <span className="text">[필수] 마케팅 정보 수신 동의</span>
              </label>
            </div>
            <br/>
            <div className="terms-text">
              {`K-Book은 회원님께 최신 도서 소식, 할인 혜택, 이벤트 안내 등 유익한 정보를 제공하기 위해  
                이메일, 문자(SMS), 앱 푸시 알림(Push Notification) 등의 방법으로 광고성 정보를 발송할 수 있습니다.

                수신 동의 여부는 자유롭게 선택하실 수 있으며, 동의를 거부하시더라도 회원가입 및 기본 서비스 이용에는 아무런 제한이 없습니다.  
                다만, 동의하지 않으실 경우 프로모션, 쿠폰, 사은품 증정 이벤트 등 마케팅 정보 수신이 제한될 수 있습니다.

                회원님은 언제든지 마케팅 수신 동의를 철회하거나, 개별 수신 채널에 대한 설정을 변경하실 수 있습니다.`}
            </div>
          </div>
          <button className="btn-primary md" type="button" onClick={handleNext}>가입하기</button>
        </div>
      </div>
    </>
  )
}

export default Terms