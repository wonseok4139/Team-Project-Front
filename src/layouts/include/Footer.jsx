import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <>
      <footer>
        <div className="inner">
          <h1 className="main-logo"><Link to="/">BOOKSTORE.</Link></h1>
          <p>&copy;BOOKSTORE. All rights reserved.</p>
          <ul className="flex-center">
            <li><Link to="/terms">이용약관</Link></li>
            <li><Link to="/privacy">개인정보처리방침</Link></li>
            <li><Link to="/guide">이용안내</Link></li>
            <li><Link to="/contact">문의하기</Link></li>
          </ul>
          <ul className="flex-center">
            <li>대표자: 김책읽</li>
            <li>사업자등록번호: 123-45-67890</li>
          </ul>
          <ul className="flex-center">
            <li>주소: <address>서울특별시 독서구 책마을 123번길 45</address></li>
            <li>이메일: <Link to="mailto: help@kbook.co.kr">help@kbook.co.kr</Link></li>
            <li>고객센터: <Link to="tel: 1234-5678">1234-5678</Link></li>
          </ul>
        </div>
      </footer>
    </>
  )
}

export default Footer