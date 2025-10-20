import AutoScrollToTop from "@/components/AutoScrollToTop"
import { loginSet } from "@/features/user/userSlice"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { Link, useNavigate } from "react-router-dom"

// 로그인
const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [form, setForm] = useState({ userId: "", password: "" })
  const [passwordShow, setPasswordShow] = useState(false)
  const [errors, setErrors] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await dispatch(loginSet(form))
    if (loginSet.fulfilled.match(res)) {
      navigate("/")
    } else {
      console.error("로그인 실패: ", res.payload || res.error)
      const message =
        typeof res.payload === "string"
          ? res.payload
          : res.error?.message || "로그인 중 오류가 발생했습니다."
      setErrors(message)
    }
  }

  return (
    <>
      <AutoScrollToTop />
      <div className="contents">
        <div className="login-container">
          <h2 className="sub-tit">
            어서오세요~👋<br />
            로그인 먼저 해주세요!
          </h2>
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="userId">이메일</label>
              <input
                className="input-text"
                type="email"
                id="userId"
                name="userId"
                value={form.userId}
                onChange={handleChange}
                placeholder="이메일을 입력하세요"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">비밀번호</label>
              <div className="input-group">
                <input
                  className="input-text"
                  type={passwordShow ? "text" : "password"}
                  id="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="비밀번호를 입력하세요"
                  required
                />
                <button
                  className="btn"
                  type="button"
                  onClick={() => setPasswordShow((prev) => !prev)}
                >
                  {passwordShow ? (<img src="/src/assets/images/ico-show.png" alt="비밀번호 보기" />) : (<img src="/src/assets/images/ico-hidden.png" alt="비밀번호 숨기기" />)}
                </button>
              </div>
            </div>
            <button className="btn-primary md" type="submit">
              로그인
            </button>
            {errors && <p className="text-error">{errors}</p>}
          </form>
          <ul className="login-link">
            <li>
              <span>아직 회원이 아니신가요?</span>
              <Link to="/terms">회원가입</Link>
            </li>
            <li>
              <span>아이디/비밀번호를 잊으셨나요?</span>
              <Link to="/finduser">아이디/비밀번호 찾기</Link>
            </li>
          </ul>
          <div className="ect-line">
            <span>소셜계정으로 로그인</span>
          </div>
          <ul className="login-sns flex-center">
            <li>
              <button className="btn" type="button">
                <img src="/src/assets/images/ico-kakao.png" alt="카카오 소셜 로그인" />
              </button>
            </li>
            <li>
              <button className="btn" type="button">
                <img src="/src/assets/images/ico-naver.png" alt="네이버 소셜 로그인" />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default Login